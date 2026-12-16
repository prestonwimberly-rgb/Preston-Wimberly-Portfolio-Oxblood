import { camera } from './camera.js';
import * as shaders from './shaders.js';

async function resource(name, signal) {
  const response = await fetch('/frontier-silence/media/' + name, {signal});
  if (!response.ok) throw Error('Could not read ' + name);
  return response;
}

function program(gl, vertex, fragment) {
  const program = gl.createProgram();
  for (const [key, stage] of [[vertex,gl.VERTEX_SHADER], [fragment,gl.FRAGMENT_SHADER]]) {
    const shader = gl.createShader(stage);
    gl.shaderSource(shader, shaders.header + shaders[key]);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    const errors = gl.getAttachedShaders(program).map(s => gl.getShaderInfoLog(s)).join(' ');
    throw Error(fragment + ' ' + gl.getProgramInfoLog(program) + errors);
  }
  const vectors = [], samplers = [];
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const {name,type} = gl.getActiveUniform(program,i);
    const location = gl.getUniformLocation(program,name);
    if (type === gl.SAMPLER_2D) samplers.push([name,location]);
    if (name.startsWith('u.')) vectors.push([name.slice(2),location]);
  }
  const n = gl.getUniformLocation(program,'N'), l = gl.getUniformLocation(program,'L');
  const step = gl.getUniformLocation(program,'stepUV');
  const draw = (scene, textures, points, strands, delta) => {
    gl.useProgram(program);
    for (const [key,loc] of vectors) gl.uniform4fv(loc,scene[key]);
    if (n) gl.uniform1i(n,points);
    if (l) gl.uniform1i(l,strands);
    if (step) gl.uniform2fv(step,delta);
    samplers.forEach(([name,loc], i) => {
      gl.activeTexture(gl.TEXTURE0+i);
      gl.bindTexture(gl.TEXTURE_2D,textures[name]);
      gl.uniform1i(loc,i);
    });
    if (vertex === 'quad') gl.drawArrays(gl.TRIANGLES,0,3);
  };
  draw.dispose = () => gl.deleteProgram(program);
  return draw;
}

function texture(gl, smooth=true, tile=false) {
  const handle = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,handle);
  for (const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])
    gl.texParameteri(gl.TEXTURE_2D,axis,tile ? gl.REPEAT : gl.CLAMP_TO_EDGE);
  for (const filter of [gl.TEXTURE_MAG_FILTER,gl.TEXTURE_MIN_FILTER])
    gl.texParameteri(gl.TEXTURE_2D,filter,smooth ? gl.LINEAR : gl.NEAREST);
  return handle;
}

function surface(gl, w, h, geometry=false) {
  const buffer = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER,buffer);
  const attachments = geometry ? [gl.COLOR_ATTACHMENT0,gl.COLOR_ATTACHMENT1] : [gl.COLOR_ATTACHMENT0];
  const layers = attachments.map((attachment,i) => {
    const layer = texture(gl,!geometry);
    const high = geometry && i===0 && gl.getExtension('EXT_color_buffer_float');
    gl.texStorage2D(gl.TEXTURE_2D,1,high ? gl.RGBA32F : gl.RGBA16F,w,h);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,attachment,gl.TEXTURE_2D,layer,0);
    return layer;
  });
  gl.drawBuffers(attachments);
  if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw Error('Render target unavailable');
  return {
    w,h,layer:layers[0],light:layers[1],
    bind() {
      gl.bindFramebuffer(gl.FRAMEBUFFER,buffer);
      gl.viewport(0,0,w,h);
    },
    dispose() {
      for (const layer of layers) gl.deleteTexture(layer);
      gl.deleteFramebuffer(buffer);
    }
  };
}

function expose(gl, handle, bitmap) {
  gl.bindTexture(gl.TEXTURE_2D,handle);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,bitmap);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
  gl.generateMipmap(gl.TEXTURE_2D);
  bitmap.close();
}

// Each take has a byte index followed by independently decodable, keyed frames.
// Only the current frame and a small look-ahead window enter the decoder.
function performances(gl, handle, signal, invalidate, fail) {
  const takes = new Map(), decoded = new Map();
  let pending = '', exposed = '';
  async function load(id) {
    const data = await (await resource('take-'+id+'.bin',signal)).arrayBuffer();
    const count = [145,217,97][id];
    const index = new Uint32Array(data,0,count+1);
    if (index[0] !== index.byteLength || index[count] !== data.byteLength) throw Error('Incomplete footage');
    const blob = new Blob([data]);
    return frame => blob.slice(index[frame],index[frame+1],'image/webp');
  }
  function prepare(clip,frame) {
    const key = clip + '/' + frame;
    if (decoded.has(key) || key===exposed) return;
    if (!takes.has(clip)) takes.set(clip,load(clip));
    const ticket = {};
    decoded.set(key,ticket);
    takes.get(clip).then(get => {
      if (signal.aborted || decoded.get(key)!==ticket) return;
      return createImageBitmap(get(frame),{premultiplyAlpha:'premultiply'}).then(image => {
        if (signal.aborted || decoded.get(key)!==ticket) image.close();
        else {
          ticket.image = image;
          if (key===pending) invalidate();
        }
      });
    }).catch(e => { if (!signal.aborted) fail(e); });
    while (decoded.size>7) {
      const oldest = decoded.keys().next().value;
      decoded.get(oldest).image?.close();
      decoded.delete(oldest);
    }
  }
  signal.addEventListener('abort',() => {
    for (const ticket of decoded.values()) ticket.image?.close();
    decoded.clear();
    takes.clear();
  },{once:true});
  return (state,t) => {
    const {clip,frame} = state;
    pending = clip+'/'+frame;
    if (clip>=0 && pending!==exposed) {
      prepare(clip,frame);
      const image = decoded.get(pending)?.image;
      if (image) {
        expose(gl,handle,image);
        decoded.delete(pending);
        exposed=pending;
      }
    }
    const next = camera(t+2/24,0,0,0,1,1);
    if (next.clip>=0) prepare(next.clip,next.frame);
    // Fetch each take a few seconds before its first shot.
    if (t<8.31) prepare(0,65);
    if (t>=22 && t<29.05) prepare(1,49);
    if (t>=90 && t<98.89) prepare(2,5);
    return clip<0 || pending===exposed || exposed.startsWith(clip+'/');
  };
}

export async function createScene(canvas,signal,invalidate,fail) {
  const gl = canvas.getContext('webgl2',{alpha:false,depth:false,antialias:false,failIfMajorPerformanceCaveat:true});
  if (!gl || !(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')))
    throw Error('WebGL floating point targets unavailable');
  const plate = async name => {
    const blob = await (await resource(name,signal)).blob();
    return createImageBitmap(blob,{premultiplyAlpha:'premultiply'});
  };
  const [track,valley,air,soil,type] = await Promise.all([
    resource('music.bin',signal).then(r=>r.arrayBuffer()),
    ...['Valley.jpg','Air.jpg','Dirt.png','Atlas.png'].map(plate)
  ]);
  if (signal.aborted) {
    for (const p of [valley,air,soil,type]) p.close();
    return;
  }
  const music = new Float32Array(track);
  if (music.length!==11941*8) throw Error('Missing score analysis');
  const programs={}, plates={}, targets=[];
  signal.addEventListener('abort', () => {
    for (const p of Object.values(programs)) p.dispose();
    for (const p of new Set(Object.values(plates))) gl.deleteTexture(p);
    for (const layer of targets) layer.dispose();
  },{once:true});
  for (const [key,image] of Object.entries({valley,air,soil,type})) {
    plates[key] = texture(gl);
    expose(gl,plates[key],image);
  }
  const noise = new Uint8Array(1024*1024);
  let seed=84219;
  for (let i=0;i<noise.length;i++) {
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    noise[i]=seed>>>24;
  }
  plates.n=texture(gl,true,true);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,1024,1024,0,gl.RED,gl.UNSIGNED_BYTE,noise);
  plates.bronco=plates.portrait=texture(gl);
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
  const take=performances(gl,plates.bronco,signal,invalidate,fail);
  for (const key of ['world','nodes','crossing','printpass','blur']) programs[key]=program(gl,'quad',key);
  programs.wire=program(gl,'beams','light');
  programs.dust=program(gl,'stars','motes');
  const phone=matchMedia('(pointer:coarse)').matches || Math.min(innerWidth,innerHeight)<520;
  let scale=1, w=0, h=0, points, strands, full, mirror, wire, bloom;
  function resize() {
    const cw=canvas.clientWidth||innerWidth,ch=canvas.clientHeight||innerHeight;
    const dpr=Math.min(devicePixelRatio, Math.sqrt((phone ? 810000 : 2450000)/(cw*ch)), 2880/Math.max(cw,ch))*scale;
    const width=Math.max(2,Math.round(cw*dpr)), height=Math.max(2,Math.round(ch*dpr));
    if (w===width && h===height) return;
    w=canvas.width=width;
    h=canvas.height=height;
    for (const layer of targets.splice(0)) layer.dispose();
    const layer = (q) => {
      const item=surface(gl,Math.max(1,Math.floor(w/q)),Math.max(1,Math.floor(h/q)));
      targets.push(item);
      return item;
    };
    points = Math.round((phone ? 400 : 760)*scale);
    strands = scale<.8 ? 72 : phone ? 108 : 216;
    full=layer(1);
    mirror=layer(phone ? 3 : 2);
    wire=surface(gl,points,strands,true);
    targets.push(wire);
    bloom=[3,9,27].map(step=>[layer(step),layer(step)]);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
  }
  let lastFrame=-1;
  function draw(seconds,orbit,tilt,zoom) {
    if (gl.isContextLost()) throw Error('WebGL context lost');
    resize();
    const frame=Math.floor(seconds*24+1e-8);
    const t=frame/24;
    const state=camera(t,orbit,tilt,zoom,w,h);
    const sample=t*60, i=Math.min(Math.floor(sample),11939), k=sample-i;
    const at=j=>music[i*8+j]*(1-k)+music[(i+1)*8+j]*k;
    state.a=[0,1,2,3].map(at);
    state.b=[4,5,6,7].map(at);
    if (!take(state,t)) return false;

    const visible=t<8.31 || (t>32.2 && state.lens[2]!==11 && state.lens[2]!==20);
    if (visible) {
      wire.bind();
      programs.nodes(state,{},points,strands);
    }
    const textures={positions:wire.layer,lights:wire.light};
    for (const pass of [mirror,full]) {
      const reflected=pass===mirror;
      state.color[1]=Number(reflected);
      pass.bind();
      programs.world(state,{...plates,mirror:reflected ? plates.n : mirror.layer});
      gl.enable(gl.BLEND);
      if (visible) {
        programs.wire(state,textures,points,strands);
        gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,points*2,strands);
        programs.dust(state,textures,points,strands);
        gl.drawArrays(gl.POINTS,0,Math.floor((phone?15000:44000)*scale*(reflected?.5:1)));
      }
      if (!reflected && state.horse[2]>0) programs.crossing(state,plates);
      gl.disable(gl.BLEND);
    }
    let src=full.layer;
    for (const [temp,result] of bloom) {
      temp.bind();
      programs.blur(state,{src},0,0,[1/temp.w,0]);
      result.bind();
      programs.blur(state,{src:temp.layer},0,0,[0,1/temp.h]);
      src=result.layer;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.viewport(0,0,w,h);
    programs.printpass(state,{src:full.layer,l0:bloom[0][1].layer,l1:bloom[1][1].layer,l2:bloom[2][1].layer,type:plates.type});
    if (lastFrame<0 && gl.getError()!==gl.NO_ERROR) throw Error('First frame failed');
    lastFrame=frame;
    return true;
  }
  return { draw, reduce() { if (scale<.8) return false; scale=.7; return true; } };
}
