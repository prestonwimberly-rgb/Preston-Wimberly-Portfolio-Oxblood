import { createScene } from './scene.js';

const byId = id => document.getElementById(id);
const stage=byId('stage'), movie=byId('film'), track=byId('track'), view=byId('view'), opening=byId('opening');
const controls=byId('controls'), enter=byId('enter'), play=byId('play'), time=byId('time');
const full=byId('full'), message=byId('message'), sound=byId('sound');
const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const clamp=(n,min=-1,max=1)=>Math.min(max,Math.max(min,n));
const format=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
const duration=198.8;
let film=track, mode='opening', scene, session, hideTimer, fadeTimer, noteTimer, loadTimer, takeTimer;
let raf=0, frame=-1, lastTick=0, lastPaint=0, samples=0, slow=0;
let x=0,y=0,z=0, tx=0,ty=0,tz=0, pinch=0, drag=false, keyboard=false;
const pointers=new Map();
const videoPreferred = reduced.matches || navigator.connection?.saveData || (navigator.deviceMemory && navigator.deviceMemory<=2);
if (matchMedia('(pointer:coarse)').matches) byId('gesture').textContent='Pinch to zoom';
full.hidden=!(document.fullscreenEnabled || document.webkitFullscreenEnabled);

function note(text,ms=0) {
  clearTimeout(noteTimer);
  message.textContent=text;
  if (ms) noteTimer=setTimeout(()=>note(''),ms);
}

function reveal() {
  clearTimeout(hideTimer);
  stage.classList.remove('quiet');
  if (mode==='opening' || film.paused || pointers.size || (keyboard && controls.contains(document.activeElement))) return;
  hideTimer=setTimeout(()=>stage.classList.add('quiet'),2500);
}

function showPlayer() {
  if (mode==='opening' || opening.classList.contains('leave')) return;
  opening.classList.add('leave');
  opening.inert=true;
  fadeTimer=setTimeout(()=>opening.hidden=true,500);
  controls.hidden=false;
  if (keyboard) play.focus({preventScroll:true});
  clearTimeout(loadTimer);
  note('');
  reveal();
}

function clock() {
  const position=clamp(film.currentTime,0,duration);
  time.value=position;
  time.style.setProperty('--progress',(position*100/duration)+'%');
  const stamp=format(position);
  if (stamp!==byId('clock').textContent || !time.hasAttribute('aria-valuetext')) {
    byId('clock').textContent=stamp;
    time.setAttribute('aria-valuetext',stamp+' of 3:19');
  }
}

function update() {
  stage.classList.toggle('playing',!film.paused);
  play.setAttribute('aria-label',film.paused?'Play':'Pause');
  stage.classList.toggle('muted',film.muted);
  sound.setAttribute('aria-label',film.muted?'Unmute':'Mute');
}

function resume() {
  const source=film;
  source.play().catch(error=>{
    if (source!==film) return;
    if (error.name==='AbortError' || mode==='opening') return;
    if (error.name==='NotAllowedError') {
      showPlayer();
      note('Press play to continue.',3000);
      update();
    } else if (mode==='scene') video(error);
    else if (mode==='video') playbackError();
  });
}
function playbackError() {
  home();
  note('The film could not load. Try Enter again.',5000);
}

function stopScene() {
  clearTimeout(loadTimer);
  clearTimeout(takeTimer);
  takeTimer=0;
  session?.abort();
  scene=null;
  cancelAnimationFrame(raf);
  raf=0;
  pointers.clear();
  x=y=z=tx=ty=tz=pinch=0;
  drag=false;
  frame=-1;
  samples=slow=lastPaint=lastTick=0;
}

function home() {
  mode='opening';
  stopScene();
  clearTimeout(fadeTimer);
  clearTimeout(hideTimer);
  note('');
  film.pause();
  film.removeAttribute('src');
  film.load();
  track.muted=film.muted;
  film=track;
  clock();
  stage.classList.remove('video','quiet','playing');
  controls.hidden=true;
  opening.hidden=opening.inert=false;
  opening.classList.remove('leave');
  if (keyboard) enter.focus();
}

function video(error,initial=false) {
  if (!initial && mode!=='scene') return;
  const position=initial ? 0 : film.currentTime;
  const paused=!initial && film.paused && !film.error && !controls.hidden;
  movie.muted=film.muted;
  track.pause();
  film=movie;
  track.removeAttribute('src');
  track.load();
  mode='video';
  stopScene();
  stage.classList.add('video');
  if (controls.contains(document.activeElement)) play.focus({preventScroll:true});
  film.preload='auto';
  film.src='/frontier-silence/media/film.mp4';
  if (position>0) {
    movie.currentTime=position;
    movie.onloadedmetadata=()=>{
      if (Math.abs(movie.currentTime-position)>.5) movie.currentTime=position;
      movie.onloadedmetadata=null;
    };
  } else movie.onloadedmetadata=null;
  if (!paused && !document.hidden) resume();
  update();
  showPlayer();
  if (error) {
    console.info('Frontier Silence video fallback',error.message);
    note('Playing the video edition',2600);
  }
  reveal();
}

async function start(event) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (mode!=='opening') return;
  if (videoPreferred || !window.WebGL2RenderingContext || !window.createImageBitmap) {
    video(null,true);
    return;
  }
  mode='scene';
  const own=session=new AbortController();
  note('Opening film…');
  // Grant playback on the initial gesture. Hold frame zero until the GPU is ready.
  film.preload='auto';
  film.src='/frontier-silence/media/recording.mp3';
  film.play().catch(()=>{});
  film.pause();
  loadTimer=setTimeout(()=>video(Error('Setup timed out')),7000);
  try {
    const ready=await createScene(view,own.signal,dirty,video);
    if (own.signal.aborted) return;
    scene=ready;
    scene.draw(0,0,0,0);
    showPlayer();
    if (!document.hidden) resume();
    dirty();
  } catch(error) {
    if (!own.signal.aborted) video(error);
  }
}

function request() {
  if (!raf && scene) raf=requestAnimationFrame(tick);
}
function dirty() {
  frame=-1;
  request();
}
function tick(now) {
  raf=0;
  if (!scene || document.hidden) return;
  const dt=Math.min(.08,(now-lastTick)/1000);
  lastTick=now;
  const ease=(a,b,rate)=>reduced.matches || Math.abs(b-a)<.0005 ? b : a+(b-a)*(1-Math.exp(-dt*rate));
  const moving=x!==tx || y!==ty || z!==tz;
  const next=Math.floor(film.currentTime*24);
  if (moving || next!==frame) {
    x=ease(x,tx,drag?11.5:4);
    y=ease(y,ty,drag?11.5:4);
    z=ease(z,tz,7);
    try {
      if (scene.draw(film.currentTime,x,y,z)) {
        clearTimeout(takeTimer);
        takeTimer=0;
        frame=next;
        showPlayer();
        if (!film.paused && !film.seeking && !moving && lastPaint) {
          if (now-lastPaint>85) slow++;
          if (++samples>=24) {
            if (slow>=16 && !scene.reduce()) return video(Error('Sustained low frame rate'));
            samples=slow=0;
          }
        }
        lastPaint=now;
      } else if (!takeTimer) {
        // A paused seek can request an entire new take. During playback keep the audio in sync.
        takeTimer=setTimeout(()=>video(Error('Waiting for a performance frame')),film.paused ? 8000 : 950);
      }
    } catch(error) { video(error); return; }
  }
  if (!film.paused || moving) request();
}

function toggle() {
  if (film.paused) resume();
  else film.pause();
  reveal();
}
function reset() {
  tx=ty=tz=0;
  request();
  reveal();
}
function seek(seconds) {
  if (mode==='opening' || !film.readyState) return;
  film.currentTime=clamp(seconds,0,duration);
  clock();
  dirty();
  reveal();
}
function mute() {
  film.muted=!film.muted;
  update();
  reveal();
}
function fullscreenChanged() {
  const expanded=!!(document.fullscreenElement || document.webkitFullscreenElement);
  stage.classList.toggle('expanded',expanded);
  full.setAttribute('aria-label',expanded?'Exit full screen':'Enter full screen');
  dirty();
}
async function fullscreen() {
  if (full.hidden) return;
  try {
    if (document.fullscreenElement || document.webkitFullscreenElement)
      await (document.exitFullscreen || document.webkitExitFullscreen).call(document);
    else await (stage.requestFullscreen || stage.webkitRequestFullscreen).call(stage);
  } catch { note('Full screen is unavailable in this browser.',2500); }
  reveal();
}
function zoom(delta) {
  tz=clamp(tz+delta);
  request();
  reveal();
}
function span() {
  const [a,b]=pointers.values();
  return Math.hypot(a.x-b.x,a.y-b.y);
}
view.addEventListener('pointerdown',event=>{
  if (event.button!==0 || pointers.size>=2 || !scene) return;
  view.setPointerCapture(event.pointerId);
  pointers.set(event.pointerId,{x:event.clientX,y:event.clientY,tx,ty});
  if (pointers.size===2) {
    pinch=Math.max(1,span());
    drag=true;
  }
  reveal();
});
view.addEventListener('pointermove',event=>{
  const point=pointers.get(event.pointerId);
  if (!point) return;
  const dx=event.clientX-point.x, dy=event.clientY-point.y;
  if (pointers.size===2) {
    point.x=event.clientX; point.y=event.clientY;
    const next=Math.max(1,span());
    zoom(Math.log(next/pinch)/.42);
    pinch=next;
  } else {
    if (!drag && Math.hypot(dx,dy)<3) return;
    drag=true;
    tx=clamp(point.tx+3.8*dx/view.clientWidth);
    ty=clamp(point.ty-3.8*dy/view.clientHeight);
    request();
  }
});
function release(event) {
  if (!pointers.delete(event.pointerId)) return;
  if (pointers.size) {
    const [other]=pointers.keys();
    if (view.hasPointerCapture(other)) view.releasePointerCapture(other);
    pointers.clear();
  }
  if (!drag && event.type==='pointerup' && event.pointerType==='mouse') toggle();
  tx=ty=0;
  drag=false;
  request();
  reveal();
}
for (const name of ['pointerup','pointercancel','lostpointercapture']) view.addEventListener(name,release);
view.addEventListener('wheel',event=>{
  event.preventDefault();
  zoom(-event.deltaY*(event.ctrlKey ? .022 : event.deltaMode ? .08 : .0045));
},{passive:false});
for (const name of ['pointerdown','pointermove']) stage.addEventListener(name,()=>{
  keyboard=false;
  if (!pointers.size) reveal();
},{capture:true});
controls.addEventListener('focusin',()=>{ if (keyboard) reveal(); });
controls.addEventListener('focusout',()=>queueMicrotask(reveal));
enter.addEventListener('click',start);
byId('switch').onclick=()=>video();
byId('exit').onclick=home;
play.onclick=toggle;
sound.onclick=mute;
full.onclick=fullscreen;
byId('reset').onclick=reset;
time.oninput=()=>seek(Number(time.value));
movie.addEventListener('pointerup',event=>{
  if (mode==='video' && event.pointerType==='mouse') toggle();
});
for (const source of [track,movie]) {
  const on=(event,handler)=>source.addEventListener(event,()=>{
    if (film===source && mode!=='opening') handler();
  });
  for (const event of ['play','pause','seeking']) on(event,()=>{
    clearTimeout(takeTimer);
    takeTimer=0;
    update();
    reveal();
    dirty();
  });
  on('ended',()=>{
    home();
    enter.querySelector('span').textContent='Replay';
    enter.setAttribute('aria-label','Replay Frontier Silence');
  });
  on('timeupdate',clock);
  on('seeked',dirty);
  on('volumechange',update);
  on('error',()=>mode==='scene' ? video(film.error) : playbackError());
}
view.addEventListener('webglcontextlost',()=>video(Error('Context lost')));
window.addEventListener('resize',dirty);
document.addEventListener('fullscreenchange',fullscreenChanged);
document.addEventListener('webkitfullscreenchange',fullscreenChanged);
document.addEventListener('visibilitychange',()=>{
  if (document.hidden && mode!=='opening') film.pause();
  else dirty();
});
document.addEventListener('keydown',event=>{
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  keyboard=true;
  if (event.key==='Tab') { reveal(); return; }
  if (mode==='opening') {
    if (event.target===byId('portfolio')) return;
    if (['Enter',' '].includes(event.key)) {event.preventDefault();enter.click();}
    return;
  }
  if (event.target===time && ['ArrowLeft','ArrowRight','ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
  if (event.target.closest('button') && ['Enter',' '].includes(event.key)) return;
  const actions={
    ' ':toggle,k:toggle, m:mute, f:fullscreen, r:reset, '0':()=>seek(0),
    arrowleft:()=>seek(film.currentTime-5),arrowright:()=>seek(film.currentTime+5),
    '+':()=>zoom(.2),'=':()=>zoom(.2),'-':()=>zoom(-.2),
    a:()=>{tx=clamp(tx-.22);request();},d:()=>{tx=clamp(tx+.22);request();},
    w:()=>{ty=clamp(ty+.2);request();},s:()=>{ty=clamp(ty-.2);request();},
    escape:()=>{ if (!stage.classList.contains('expanded')) home(); }
  };
  const action=actions[event.key.toLowerCase()];
  if (action) {event.preventDefault();action();reveal();}
});
