// WebGL 2 edition of Sea.metal.
export const header = `#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
const float tau=6.28318530718;
struct U {vec4 size, a, b, eye, aim, lens, cue, sun, color, horse, pan, giant;};
uniform U u;
uniform int N,L;
float saturate(float v){return clamp(v,0.,1.);}
vec3 saturate(vec3 v){return clamp(v,0.,1.);}
vec2 flipY(vec2 v){return vec2(v.x,1.-v.y);}
float sq(float x){return x*x;}
float g(float x){return exp(-x*x);}
float h1(float x){return fract(52.982*fract(x*.1031)*fract(x*.36619)+fract(x*.8193));}
float hash(vec2 p){
    vec3 q=fract(p.xyx * vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
}
vec2 turn(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(v.x*c-v.y*s,v.y*c+v.x*s);}
float noise(sampler2D n,vec2 p){
    vec2 a=fract(p);return textureLod(n,(floor(p)+a*a*(3.-2.*a)+.5)/1024.,0.).r;
}
float fb(sampler2D n,vec2 p){
    float v=0.,a=.5;
    for(int i=0;i<5;i++){ v+=noise(n,p)*a;p=vec2(p.x*1.68+p.y*1.24,p.x*-1.24+p.y*1.68)+37.;a*=.5; }
    return v;
}
mat3 basis(U u) {
    vec3 f=normalize(u.aim.xyz-u.eye.xyz),r=normalize(cross(f,vec3(0,1,0))),v=cross(r,f);
    vec2 cs=turn(vec2(1,0),u.lens.y);
    return mat3(cs.x*r+cs.y*v,cs.x*v-cs.y*r,f);
}
vec3 sight(vec2 uv,U u){
    return normalize(basis(u)*vec3((2.*uv-1.)*vec2(1,-u.size.y/u.size.x),u.lens.x));
}
vec4 project(vec3 p,U u) {
    if(u.color.y>.5)p.y=-p.y;
    vec3 v=(p-u.eye.xyz)*basis(u);
    return vec4(v.xy*u.lens.x*vec2(1.,u.size.x/u.size.y),v.z-.08,v.z);
}
`;

export const quad = `out vec2 tc;
void main(){
    vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
    tc=flipY(p);
    gl_Position=vec4(2.*p-1.,0.,1.);
}
`;

export const world = `in vec2 tc;
out vec4 pixel;
uniform sampler2D n,valley,air,mirror;
// Distant ridges and a sky of fixed stars share the camera's true bearing.
float stars(vec2 p,float size, float t){
    vec2 cell=floor(p);float k=hash(cell);
    vec2 d=fract(p)-.2-.6*vec2(hash(cell+30.),hash(cell+73.));
    return smoothstep(.83,1.,k)*(.6+.4*sin(k*145.6+t*.48))*exp(-dot(d,d)*size);
}
// Finite angular sphere and inclined ring plane. The planet eclipses the inner
// rings on one side and casts a shadow across the outer margin on the other.
vec3 orrery(vec3 c,vec3 d,vec3 sun,U u,sampler2D n){
    float t=u.size.z,day=u.color.x;
    vec3 center=normalize(vec3(u.giant.xy,-1.));
    vec3 east=normalize(cross(center,vec3(0.,1.,0.))),up=cross(east,center);
    vec2 P=turn(vec2(dot(d,east),dot(d,up))/u.giant.z,-.287);
    float rho=length(P);
    float aa=max(.0008,1.17/u.size.x/u.giant.z);
    vec3 atmosphere=mix(vec3(.016,.055,.09),vec3(.169,.063,.042),day);
    vec3 Ls=normalize(vec3(-.9,-.45,-.120));
    if(dot(d,center)>.77 && rho<2.9){
        float z=sqrt(saturate(1.-dot(P,P)));
        vec3 nor=vec3(P,z);
        float lam=dot(Ls,nor);
        float tilt=.243+.042*sin(.019*t);
        float surfY=P.y*.963+z*tilt;
        vec3 cold=vec3(.035,.068,.087);
        vec3 warm=vec3(.53,.34,.215);
        if(rho<1.+aa){
            float lon=atan(P.x,z+.01)+t*.024;
            vec2 cloud=vec2(lon*.72,surfY*9.);
            float storm=fb(n,cloud*1.2+23.);
            float y=surfY+.068*(storm-.5)+.011*sin(lon*4.+t*.02+surfY*25.);
            float bands=fb(n,vec2(lon*.86+14.,y*20.6));
            float fine=fb(n,vec2(lon*6.+57.,y*98.+4.*bands));
            float striation=.33*storm+.44*bands+.23*fine;
            float tone=smoothstep(.20,.73,striation+.08*sin(y*33.));
            vec3 surface=mix(cold,mix(cold*4.6,warm,.38+.36*day),tone);
            surface=mix(surface,vec3(.06,.135,.153),smoothstep(.39,.67,abs(y))*.76);
            surface*=.18+1.35*striation;
            float dusk=smoothstep(-.25,.48,lam);
            vec3 lit=(.14+.86*dusk)*surface*(.24+.76*max(.0,lam));
            lit+=mix(vec3(.002,.007,.014),vec3(.02,.012,.015),day)*(1.-dusk);
            lit+=mix(vec3(.005,.019,.023),vec3(.031,.013,.006),day)*(1.-z);
            // The rings also interrupt the light falling on the gas layers.
            float ringY=P.y+tilt*z;
            float shadow=1.-.44*g((ringY-.115)*26.)-.13*g((ringY-.154)*96.);
            lit*=shadow;
            float rim=pow(saturate(1.-z),2.3);
            lit+=mix(vec3(.045,.098,.147),vec3(1.15,.493,.205),smoothstep(-.7,.98,lam))*rim;
            lit=mix(lit,atmosphere,.67*exp(-max(0.,d.y)*6.));
            c=mix(c,lit,1.-smoothstep(1.-aa,1.+aa,rho));
        }
        float diffuse=.17+.83*saturate(-.72*P.x-.32*P.y+.23);
        c+=mix(vec3(.03,.112,.23),vec3(.45,.185,.092),day)*diffuse*(.38*exp(-abs(rho-1.)*19.)+.65*exp(-abs(rho-1.)*103.));
        vec2 rad=vec2(P.x,P.y/tilt);
        float rr=length(rad);
        if(rr>1.13 && rr<2.54){
            float halfWing=1.-smoothstep(.0,.055,z+rad.y*.969);
            float visible=mix(halfWing,1.,smoothstep(.998,1.003,rho));
            float shadow=smoothstep(.85,1.12,length(cross(vec3(P.x,P.y,-rad.y*.969),Ls)));
            shadow=mix(1.,.13+.87*shadow,smoothstep(.0,.15,dot(vec3(P,-rad.y*.969),-Ls)));
            float freq=rr*239.;
            float lines=noise(n,vec2(freq,51.8));
            float mass=.109*smoothstep(1.14,1.40,rr)*(1.-smoothstep(1.4,1.52,rr));
            mass+=.77*smoothstep(1.47,1.59,rr)*(1.-smoothstep(1.887,1.90,rr));
            mass+=.45*smoothstep(1.914,1.932,rr)*(1.-smoothstep(2.17,2.184,rr));
            mass+=.36*g((rr-2.23)*145.)+.16*g((rr-2.255)*234.)+.06*g((rr-2.33)*138.);
            mass*=.42+.41*lines+.27*noise(n,vec2(freq*.164,25.4));
            vec3 mineral=mix(vec3(.119,.208,.263),vec3(.69,.38,.173),.27+.53*day+.20*lines);
            vec3 gravel=mineral*(shadow*(.38+.45*lines)+.021);
            float infront=(1.-smoothstep(.79,1.14,rho))*halfWing;
            gravel=mix(gravel,gravel*.25,infront);
            c=mix(c,gravel,mass*visible*(1.+infront*.28));
        }
    }
    // A smaller airless satellite, visible on the reverse angles.
    vec3 little=normalize(vec3(-.453+.074*sin(.015*t),.225+.045*sin(.02*t),-1.));
    vec3 relative=(d-little)/.031;
    float l=length(relative);
    if(l<1.018){
        float h=sqrt(saturate(1.-l*l));
        vec3 normal=relative-little*h;
        vec3 sc=normalize(vec3(.97,-.17,-.1));
        float crater=fb(n,vec2(normal.x*8.,normal.y*8.)+normal.z*2.);
        float albedo=.38+.9*crater;
        vec3 basalt=mix(vec3(.005,.011,.021),vec3(.042,.019,.018),day);
        basalt+=vec3(.52,.28,.145)*pow(saturate(.068+dot(normal,sc)),.86)*albedo;
        basalt+=vec3(.086,.065,.042)*g(12.*(l-.99));
        c=mix(c,basalt,1.-smoothstep(.984,1.014,l));
    }
    return c;
}

float lum(vec3 c){return dot(c,vec3(.262,.651,.087));}
float filmFrame(float t){return floor(t*24.+.0005);}
vec3 tint(vec3 c, float day){
    vec3 dusk=lum(c)*vec3(.162,.283,.382)+c*vec3(.093,.129,.144);
    vec3 sunset=mix(vec3(lum(c)),c,.878)*vec3(1.04,.927,.807);
    return mix(dusk,sunset,day);
}
vec3 monument(vec3 c,vec3 d,float az,float day,float glow,float aa,U u,sampler2D n, sampler2D valley){
    float t=u.size.z,alt=asin(clamp(d.y,-.999,.999));
    if(alt>.339)return c;
    vec2 dir=vec2(cos(az),sin(az));
    float offset=dot(dir,u.eye.xz)*.0014;
    float x=az+offset;
    float faceCamera=(u.lens.z==8.||u.lens.z==17.||u.lens.z==1.)?1.:0.;
    vec2 uv=vec2(.5+x/(1.414+.262*faceCamera),.854-alt/(.393-.041*faceCamera));
    uv.x=1.-abs(1.-2.*fract(.5*uv.x));
    // The distant formations sit on a cylinder, with a separate drift for the low dust.
    float focus=(u.lens.z==11.)?mix(3.8,1.7,smoothstep(.36,.91,u.lens.w)):.0;
    if(u.horse.z>1.12 && (u.lens.z==2. || u.lens.z==13. || u.lens.z==19.))focus=u.lens.z==2.?2.86:3.9;
    vec3 rock=textureLod(valley,uv,focus).rgb;
    float coverage=1.-smoothstep(.474,.906,rock.b);
    if(focus>.1)coverage=1.-smoothstep(.202,.94,rock.b);
    // Remove white backing from fractional edge samples before relighting.
    vec3 under=textureLod(valley,uv+vec2(0.,.0038+.002*focus),focus).rgb;
    float spill=smoothstep(.22,.79,rock.b)*smoothstep(.62,.99,rock.r);
    rock=mix(rock,min(under,rock),spill);
    float cobalt=smoothstep(.06,.75,rock.b);
    rock=mix(rock,rock/(1.+.52*cobalt),smoothstep(.186,.721,rock.b));
    if(coverage<.001)return c;
    vec3 stone=tint(pow(rock,vec3(2.28)),day);
    float facing=abs(x-atan(u.sun.x));
    float strata=fb(n,vec2(az*136.,alt*285.));
    float dust=fb(n,vec2(az*4.12+t*.027,alt*52.+t*.014));
    float parallel=fb(n,vec2(az*7.19+t*.059,alt*97.+dust*.72));
    vec3 overcast=mix(vec3(.044,.072,.091),vec3(.73,.303,.095),day);
    float plume=exp(-max(0.,alt)*19.)*pow(.62*dust+.57*parallel,2.);
    float illuminated=exp(-facing*5.9);
    float density=plume*(.36+glow+.53*illuminated);
    float saddle=g((x+.342)*5.2)*faceCamera;
    vec3 base=stone*(.22+.38*day+.24*glow)*(.81+strata*.41);
    float haze=(.019+.13*illuminated+.066*glow)*smoothstep(-.025,.038,alt);
    base+=overcast*(density*.408+haze)+saddle*vec3(.054,.051,.043)*dust;
    base+=vec3(.035,.047,.054)*(.154+.32*glow)*exp(-alt*7.);
    return mix(c,base,coverage);
}
vec3 firmament(vec3 d,U u,sampler2D n,sampler2D valley,sampler2D air) {
    float t=u.size.z,day=u.color.x,night=1.-day,oc=u.sun.w;
    float az=atan(d.x,-d.z),alt=max(0.,d.y);
    vec2 a=vec2(az,asin(clamp(d.y,-.99999,.99999)));
    vec3 sun=normalize(vec3(u.sun.x,u.sun.y,-1));
    float dist=length(sun-d),r=u.sun.z;
    float nearSun=exp(-dist*3.5);
    float deep=smoothstep(.01,.6,alt);
    // Equirectangular backlight and drifting cloud banks, held behind a separate planetary limb.
    vec2 uv=vec2(.5+(az-atan(u.sun.x))*.635+.018*sin(.055*t),.998-a.y*1.63);
    uv.x=1.-abs(1.-2.*fract(.5*uv.x));
    vec3 vapor=textureLod(air,uv,0.).rgb;
    // Tall compositions and free camera tilts can look past the cloud panorama.
    if(u.size.x<=u.size.y || any(greaterThan(abs(u.pan.xyz),vec3(.00001)))) {
        vapor=mix(vapor,vec3(.055,.112,.172),smoothstep(.434,.609,a.y));
    }
    vec3 light=pow(vapor,vec3(2.31));
    float veil=max(0.,light.r-light.b*.69);
    vec3 dayPlate=light*vec3(1.04,.89,.79);
    vec3 bluePlate=vec3(.003,.009,.016)+vec3(.058,.117,.176)*lum(light)*1.48;
    vec3 vault=mix(bluePlate,dayPlate,day);
    float lim=1.-smoothstep(.43,.64,a.y);
    vec3 c=lim*vault+mix(vec3(.001,.0024,.0065),vec3(.004,.017,.027),day)*(1.-lim);
    c+=vec3(1.,.435,.146)*nearSun*(.079+.198*veil)*day;
    vec2 cp=vec2(az*6.+t*.016,alt*25.);
    float cloud=fb(n,cp+1.8*fb(n,cp*.44+39.8));
    float clouds=saturate(smoothstep(.39,.80,cloud)*.34+veil*.6);
    // An oblique dust lane. The pole fades before the azimuth singularity.
    vec2 celestial=turn(a+vec2(.31,-.27),-.56);
    float band=g(celestial.y*7.1)*smoothstep(.01,.18,alt)*(1.-deep*.85);
    float gas=fb(n,celestial*vec2(5.,14.));
    float st=stars(a*57.,195.,t)+stars(a*123.+5.,80.,t)*.51+stars(a*262.+9.,29.,t)*.13;
    c+=(.038+.54*night)*(band*gas*gas*vec3(.069,.123,.149)+st*(.21+band*1.67)*smoothstep(.026,.19,alt)*vec3(.8,.95,1.2));
    vec3 cosmos=orrery(c,d,sun,u,n);
    c=mix(c,cosmos,saturate(.96-.216*day-.257*clouds));
    c+=max(vec3(0.),vault-c)*(.11*day+.45*clouds);

    vec3 solar=mix(vec3(1.,.218,.044),vec3(.5,.83,1.),oc*.94);
    float edge=dist-r,aa=max(.00022,1.3/u.size.x);
    float ang=atan(a.y-asin(sun.y),a.x-atan(u.sun.x));
    float rays=.43+.57*fb(n,vec2(cos(ang),sin(ang))*21.+vec2(.07*t,dist*8.));
    float phase=.44+.37*u.b.w+.10*u.b.z;
    c+=solar*(.0055/(abs(edge)*9.+.011)+.064*exp(-abs(edge)*22.)+nearSun*rays*.067)*phase;
    vec3 disc=mix(vec3(2.46,.63,.093),vec3(6.5,3.67,1.48),smoothstep(-1.,.8,(d.y-sun.y)/r));
    disc*=1.-.39*clouds;
    c=mix(c,disc,1.-smoothstep(-aa,aa,edge));
    vec2 moonDelta=vec2(dot(d,normalize(cross(sun,vec3(0,1,0)))),dot(d,normalize(cross(normalize(cross(sun,vec3(0,1,0))),sun))))/r-vec2(2.52,-.11)*(1.-oc);
    float moon=length(moonDelta);
    vec3 shadow=vec3(.0012,.0028,.0055)+vec3(.005,.009,.012)*pow(saturate(moon),10.);
    c=mix(c,shadow,smoothstep(.04,.48,oc)*step(0.,dot(d,sun))*(1.-smoothstep(.988-aa/r,.988+aa/r,moon)));
    float total=smoothstep(.946,1.,oc);
    c+=solar*total*rays*(.102*g(edge*51.)+1.73*g(edge*650.));
    c+=solar*total*max(0.,rays-.51)*exp(-max(0.,edge)*14.)*smoothstep(-.002,.003,edge)*.45;
    c+=vec3(1.,.372,.099)*exp(-alt*29.)*(.014+.36*day)*(1.-total);
    c+=vec3(1.,.405,.143)*day*pow(nearSun,3.5)*(.35+.25*clouds)*(1.-smoothstep(.04,.92,oc));
    c=monument(c,d,az,day,nearSun,aa,u,n,valley);
    float backlight=1.-.50*smoothstep(35.,54.,t)+.38*smoothstep(65.,91.,t)-.36*smoothstep(114.,128.,t)+.38*smoothstep(135.,141.,t)-.4*smoothstep(160.,175.,t);
    c*=backlight*(.041+.959*smoothstep(5.,10.5,t));
    c*=1.-.997*smoothstep(182.6,193.3,t);
    return c;
}

vec4 ocean(){
    if(u.color.y>.5){
        vec3 ray=sight(tc,u);
        ray.y=-ray.y;
        return vec4(firmament(ray,u,n,valley,air),1.);
    }
    vec3 d=sight(tc,u);
    if(d.y>=0.)return vec4(vec3(firmament(d,u,n,valley,air)),1);
    float t=u.size.z;float distance=-u.eye.y/d.y;
    vec2 p=(u.eye.xz+distance*d.xz);
    vec2 q=p*vec2(.67,3.7);
    float a=noise(n,q+vec2(.24,-.63)*t);
    float b=noise(n,q*2.24+vec2(-.18,.77)*t+2.1*a);
    float fine=noise(n,q*vec2(5.,8.2)-t*.88+b*.34);
    float far=1.-smoothstep(35.,130.,distance);
    float f=.5*a+.33*b+.17*mix(.5,fine,far)-.5;
    float wake=0.;
    if((t>=98.89&&t<120.78)||(t>=159.51&&t<171.93)||(t>=182.44&&t<198.8)){
        float since=t<120.78?t-98.89:t<171.93?t-159.51:t-182.44;
        float radial=length(p);
        for(int j=0;j<3;j++){
            float age=since-float(j)*1.17;
            float offset=radial-4.1*age;
            wake+=smoothstep(0.,.34,age)*sin(6.7*offset)*g(offset*.73)*exp(-age*.48);
        }
        f+=.384*wake;
    }
    vec2 rip=vec2((a-b)*.012,f*.115)*(.13+.87*far)*smoothstep(0.,.05,-d.y);
    vec2 uv=tc+rip;
    vec2 sep=vec2(.0008,.003+.006*far);
    vec3 ref=texture(mirror,flipY(uv)).rgb*.48+
            .22*(texture(mirror,flipY(uv+sep)).rgb+texture(mirror,flipY(uv-sep)).rgb)+
            .04*(texture(mirror,flipY(uv+sep*3.)).rgb+texture(mirror,flipY(uv-sep*3.)).rgb);
    float fres=.138+.59*pow(1.+d.y,4.);
    vec3 lake=vec3(.0025,.007,.0098)*(.24+u.color.x+.77*far)*(1.-.90*smoothstep(183.,193.,t));
    lake+=vec3(.37,.249,.145)*sq(wake);
    lake+=ref*(.94+.48*f)*fres*vec3(.79,.91,1.);
    // Sun-baked salt and a narrow reflective channel wind between the buttes.
    vec2 a2=p*vec2(.116,.122);
    float flats=fb(n,a2*.6);
    float bed=fb(n,a2*vec2(1.3,2.6)+flats*.79);
    float red=fb(n,p*vec2(.848,2.91)+flats);
    float cracks=fb(n,p*vec2(3.11,8.71)+red*.6);
    float fineRock=noise(n,p*23.);
    float light=saturate(.50+.38*u.color.x);
    vec3 sand=mix(vec3(.016,.011,.014),vec3(.093,.023,.008),u.color.x);
    sand*=.22+1.29*bed+.22*flats;
    sand*=.73+.98*(red-.34)+.63*(cracks-.55)+.29*(fineRock-.55);
    vec3 distant=mix(vec3(.006,.012,.018),vec3(.105,.024,.007),u.color.x);
    vec3 ground=mix(sand,distant*(.49+.65*flats+.32*red),smoothstep(32.,135.,distance));
    ground+=vec3(.019,.008,.002)*g((red-.61)*23.)*far;
    float border=abs(sin(p.y*.054+p.x*.027)+.32*sin(p.x*.207)-.31+flats*.23)-.26*red;
    float channel=(1.-smoothstep(.13,.24,border))*far;
    if(t>84.43&&t<120.78)channel=max(channel,.62);
    vec3 groundColor=mix(ground+.09*lake,lake,.23+.77*channel);
    groundColor=mix(groundColor,tint(groundColor+.03*ref,u.color.x),.34);
    vec2 slopeUV=vec2(atan(d.x,-d.z),d.y);
    float streak=fb(n,vec2(slopeUV.x*4.+u.size.z*.037,slopeUV.y*77.));
    float plume=pow(saturate(streak*1.13),2.)*exp(-abs(d.y)*21.);
    groundColor+=mix(vec3(.030,.052,.070),vec3(.30,.119,.033),u.color.x)*plume;
    if(-d.y<.068){
        vec3 foot=firmament(d,u,n,valley,air);
        float dissolve=smoothstep(.003,.062,-d.y+.016*(streak-.47));
        groundColor=mix(foot,groundColor,dissolve);
    }
    groundColor*=.023+.977*smoothstep(5.,10.5,t);
    groundColor*=1.-.996*smoothstep(182.6,193.3,t);
    return vec4(vec3(groundColor),1);
}

void main(){pixel=ocean();}
`;

export const nodes = `layout(location=0) out vec4 positionOut;
layout(location=1) out vec4 lightOut;
void main(){
    ivec2 gid=ivec2(gl_FragCoord.xy);
    // Phone LOD retains the center string of every voice.
    gid.y=gid.y*(216/L);
    int j=gid.y; float s=float(gid.x)/float(N-1),t=u.size.z;
    float v=float(j/36),strand=float(j%36),w=(strand-17.5)/17.5,h=(v-2.5)/2.5;
    float root=(j%36==18)?1.:0.;
    float seed=h1(float(j)*1.713+81.51),other=h1(float(j)*3.11+742.731);
    float kick=u.a.x,bow=u.b.x,pitch=u.b.y,air=u.a.w,hit=u.a.y;
    float spread=smoothstep(16.9,33.,t)*.14+.32*smoothstep(33.,45.,t)+.54*smoothstep(45.,54.1,t);
    float velvet=smoothstep(35.86,53.8,t);
    float drift=t*.64;
    if(t>=159.51){spread=.08+.92*smoothstep(169.4,174.3,t);velvet=.9*smoothstep(171.,174.5,t);}
    float shut=smoothstep(181.3,186.7,t);
    spread*=1.-shut;velvet*=1.-shut;
    float x=(s-.5)*78.;
    float node=cos((s-.5)*3.14159);
    float pluck=.58*sin(x*.62-drift*1.64+v*.81)+.16*sin(x*1.16+drift*2.6+v*1.23)+.26*sin(x*.23-drift+v);
    float strength=(.048+.36*kick+.16*u.a.z+.085*hit);
    float phase=v*.67+w*.22;
    vec3 p=vec3(x,4.5+h*(.55-.48*shut)+node*pluck*strength*(1.-shut*.91),h*.86);
    if(t<8.31){
        p.y-=.11;
        p.z-=.17;
    }
    p.yz+=w*spread*vec2(.89*cos(x*.24+drift+v),.94*sin(x*.26+drift));
    float wave=smoothstep(19.,41.,t)*(1.-smoothstep(181.8,184.,t));
    if(t>=159.51&&t<171.93)wave=.22;
    float a=x*.256-drift*.79+phase;
    p.y+=wave*(1.1*sin(a)+.388*sin(x*.396+drift*.7-v*.7+w*.4));
    p.z+=wave*(2.*sin(a*.7+v)+w*.5);
    float lift=3.32+1.18*bow+.78*pitch;
    float swell=sin(x*.195-drift*.52+v*.654+w*.42);
    float sub=sin(.31*x+drift+v*.35+w*.36);
    float y=5.55+lift*(swell*.79+.26*sub)+w*1.13*cos(x*.38+phase+t*.47)+h*.54;
    float z=(3.07+.95*u.b.z)*cos(.165*x+phase+drift*.58)+h*2.65+w*1.02*cos(.3*x-drift);
    p=mix(p,vec3(x,y,z),velvet);
    float ring=0.;
    if(t>=71.04&&t<102.16) {
        ring=1.;
        float theta=tau*s+.18*t+v*.37;
        float punch=smoothstep(90.,99.,t);
        float rad=5.83+h*.84+w*.47+(.8+.57*bow)*sin(3.*theta-drift*.8+phase*1.18)+.31*sin(5.*theta+t*.58+h*1.8+w*.78);
        rad+=.18*sin(2.*theta+v*1.39-drift)+.21*pitch;
        vec3 ringP=vec3(rad*cos(theta),rad*sin(theta),1.47*sin(2.*theta-t*.51+phase*1.21)+h*1.83+w*.58);
        ringP.xy*=vec2(1.09+sin(t*.246)*.055,1.);
        ringP.xz=turn(ringP.xz,.20*sin(t*.41)+.32*h);
        ringP.yz=turn(ringP.yz,.15*sin(t*.44+v*.46));
        ringP.y+=7.56;
        ringP.xy+=punch*vec2(0.,.17);
        p=ringP;
        if(t>=98.89){p.yz=turn(p.yz,1.35);p.y+=.66;p.xz*=1.9;}
    }
    if(t>=102.16&&t<120.78) {
        float f=t-102.16;
        float ang=(s-.5)*tau*2.1+f*.253+h*1.7+w*.29;
        float radius=1.2+16.4*s+1.4*sin(ang*3.+t*.63+phase)+w*.38;
        p=vec3(radius*cos(ang),1.3+.85*sin(ang*2.-drift+h*1.27+w*.81)+1.74*smoothstep(4.,14.,f)+h*.44,radius*sin(ang));
        p.y+=smoothstep(7.,15.,f)*(.84+bow)*sin(1.13*ang+v*.52+drift+w*.41);
    }
    if(t>=120.78&&t<140.47) {
        float ang=1.248*tau*s+t*.47+v*1.0472+w*.55;
        float radius=1.24+5.51*pow(abs(2.*s-1.),1.3)+.96*sin(s*tau*2.-t*.41+phase);
        radius+=.53*bow+.84*w+.34*sin(3.*ang+t*.31);
        float r=smoothstep(128.,140.47,t);
        p=vec3(radius*cos(ang),s*15.5+.62*sin(3.*ang+w+drift)+.48*h,radius*sin(ang));
        p.x+=(1.15+r)*sin(tau*s+t*.35)+1.06*(pitch-.31);
        p.y+=1.35*s*bow;
    }
    if(t>=140.47&&t<159.51) {
        ring=1.;
        float ang=tau*s+.19*t+phase*1.357;
        float unfold=smoothstep(140.47,143.,t);
        float rad=6.18+.56*w+.5*h+sin(3.*ang+v-t*.73+w*.75)*1.15+bow*.77;
        vec3 op=vec3(cos(ang)*rad*1.84,sin(ang)*rad*.86,sin(ang*2.+phase)*1.32+w*.43);
        op.yz=turn(op.yz,.72*h+.14*sin(t*.54)+w*.24);
        op.xy=turn(op.xy,.70*h+.21*sin(t*.35+phase)+w*.17);
        op.xz=turn(op.xz,.21*w+sin(t*.31+phase)*.55);
        op*=.74+.26*unfold;op.y+=7.27;
        p=op;
    }
    if(t>=159.51&&t<163.44){
        float age=t-159.51;
        p=vec3(x*.59,.11+.06*w+.055*v+sin(x*.64+t)*.06,5.1*h+3.*sin(x*.73+t*.81)+w*2.);
        p.y+=exp(-age*1.6)*sq(sin(s*11.+phase))*2.;
    }
    // Small changes in the helical wire winding catch and release the sun.
    float visibility=mix(.0,1.,root)+ (1.-root)*smoothstep(0.,.15,spread)*(.48+.52*seed);
    if(t<8.31)visibility*=v==3.?1.:.11*smoothstep(3.2,7.5,t);
    if(t>182.44)visibility*=mix(1.,v==3.?1.:0.,shut);
    int shot=int(u.lens.z+.5);
    if(shot==1||shot==2||shot==3){
        float lift=smoothstep(26.7,35.86,t);
        float sag=.58*sq(sin(x*.147+.216));
        p.y=mix(3.51-sag+.173*h+.039*pluck,p.y,lift);
        visibility*=.85*smoothstep(32.2,35.86,t);
    }
    if(shot==11)visibility*=.0;
    if(shot==13)visibility*=.095;
    if(shot==20)visibility*=.0;
    if(t>=182.44&&t<193.12)visibility*=.26+.74*smoothstep(188.,193.12,t);
    float taper=ring>0.?.94:smoothstep(.0,.11,min(s,1.-s));
    if(t>=120.78&&t<140.47)taper=.21+.79*smoothstep(0.,.14,min(s,1.-s));
    float crest=.5+.5*sin(s*tau*3.-t*.96+v*.67+w*.61);
    float spark=pow(.5+.5*sin(t*(-1.74)+s*tau*6.+other*7.),14.);
    float glint=pow(crest,6.)*(.9+.55*air)+.47*spark;
    float dense=.088+.363*pow(seed,3.)+.44*glint;
    float level=mix(dense,1.13+.86*glint,root)*(.77+.58*u.b.w+.35*hit);
    if(t<17.82)level*=1.33;
    if(t<8.31){
        float bend=t-.19;
        float echo=t-4.67;
        float gleam=g((x+3.4-bend*3.2)/.48)+g((x+2.2-echo*3.6)/.46);
        level*=.9+1.93*gleam;
    }
    if(t>=98.89&&t<102.16)level*=.24;
    if(t>=159.51&&t<163.44)level*=.029;
    float silk=smoothstep(41.,63.,t)*(1.-smoothstep(87.,104.,t)) + smoothstep(119.,133.,t)*(1.-smoothstep(154.,159.51,t));
    level*=.82+.48*smoothstep(42.,54.,t)-.42*smoothstep(69.,71.,t);
    vec3 gold=mix(vec3(1.,.195,.046),vec3(1.,.727,.394),.16+.54*seed+.3*crest);
    vec3 ice=mix(vec3(.038,.203,.304),vec3(.283,.725,1.05),seed);
    vec3 shade=mix(gold,ice,silk*smoothstep(.27,.52,h+.11*w));
    shade=mix(shade,vec3(1.,.88,.68),.5*root*glint);

    if(t>=193.12){
        float e=t-193.12;
        float hitWave=exp(-sq((abs(x)-e*10.)/1.45));
        p.y+=sin(x*3.-t*12.)*hitWave*.27;
        level*=.82*exp(-1.6*e)+hitWave*4.;
    }
    level*=.82;
    float thick=mix(.006+.006*other,.018,root);
    if(t<8.31)thick=.043;

    positionOut=vec4(p,thick);
    lightOut=vec4(shade*level,visibility*taper);
}
`;

export const beams = `struct Node {vec4 p, light;};
uniform sampler2D positions, lights;
Node loadNode(int i, int j){
    return Node(texelFetch(positions,ivec2(i,j),0),texelFetch(lights,ivec2(i,j),0));
}
out vec4 vColor,vEdge;
out float vAlong;
void main(){
    int i=gl_VertexID,j=gl_InstanceID,k=i/2;
    Node node=loadNode(k,j);
    vec4 pos=project(node.p.xyz,u);
    vec4 lo=project(loadNode(max(k-1,0),j).p.xyz,u),hi=project(loadNode(min(k+1,N-1),j).p.xyz,u);
    vec2 tan=(hi.xy*lo.w-lo.xy*hi.w)*u.size.xy;
    vec2 norm=vec2(-tan.y,tan.x)*inversesqrt(dot(tan,tan)+1.e-14);
    float flip=i%2==0?-1.:1.;
    float pixels=.5*u.size.x*(u.color.y>.5?.5:1.);
    float radius=node.p.w*u.lens.x*pixels/max(.4,pos.w);
    float blur=0.;
    if(u.size.z<8.31)blur=min(13.,abs(pos.w-4.55)*1.34)*pixels/990.;
    else blur=1.1*max(0.,4.-pos.w);
    float width=max(.92,radius+.76)+blur;
    pos.xy+=norm*flip*width*pos.w*vec2(1.,u.size.x/u.size.y)/pixels;
    float alpha=node.light.a*smoothstep(.36,1.6,pos.w)*smoothstep(-.035,.05,node.p.y);
    vec4 col=vec4(node.light.rgb,alpha);

    gl_Position=pos;
    vColor=col;
    vEdge=vec4(flip,width,radius,blur);
    vAlong=node.p.x;
}
`;

export const light = `in vec4 vColor,vEdge;
in float vAlong;
out vec4 pixel;
void main(){
    float d=abs(vEdge.x)*vEdge.y,r=vEdge.z+vEdge.w;
    float aa=1.-smoothstep(max(0.,r-.62),r+.72,d);
    float lum=vColor.a*aa*min(1.,vEdge.z/max(.55,r));
    float shine=.44+.69*g((vEdge.x-.16)*3.1);
    if(u.size.z<8.31){
        // Wound wire, lit across the windings. Remove frequencies above Nyquist.
        float wrap=vAlong*23.8+.265*vEdge.x;
        float resolved=1.-smoothstep(.13,.47,fwidth(wrap));
        float winding=cos(tau*wrap);
        float spec=pow(saturate(.5+.5*winding),6.);
        float metal=.37+.32*winding+spec*1.17;
        float ridge=.106+.85*g((vEdge.x+.47)*4.6)+.73*g((vEdge.x-.68)*7.3);
        float core=.16+.72*g((vEdge.x+.04)*5.);
        shine=(ridge*mix(.79,metal,resolved)+core*.62)*(.83+.23*cos(1.4*vAlong+.35*u.size.z));
    }
    pixel=vec4(vec3(vColor.rgb*(lum*shine)),float(lum*.73));
}
`;

export const stars = `struct Node {vec4 p, light;};
uniform sampler2D positions, lights;
Node loadNode(int i, int j){
    return Node(texelFetch(positions,ivec2(i,j),0),texelFetch(lights,ivec2(i,j),0));
}
out vec3 fleck;
void main(){
    int i=gl_VertexID;
    float t=u.size.z;
    float a=hash(vec2(i%373,i/373)), b=hash(vec2(i%171,i/171+392)),c=hash(vec2(i%257,i/257+67));
    float v=hash(vec2(i%301,i/301+421));
    float clock=fract(t*(.037+.059*a)+c);
    int idx=min(int(a*float(L)),L-1)*N+min(int(b*float(N)),N-1);
    Node point=loadNode(idx%N,idx/N);
    vec3 p=point.p.xyz;
    float life=sin(clock*3.14159);
    float cloud=(.08+2.34*v*v)*clock;
    p+=cloud*vec3(cos(v*137.+t*.38),2.5*clock-.34+sin(46.*b+t*.38),sin(v*52.+t*.39));
    float awake=smoothstep(9.,43.,t)*(1.-smoothstep(181.,188.,t));
    float level=(.060+v*v*v*.73)*sq(life)*(.42+u.a.w*.74+.78*u.a.y)*(.22+.78*awake);
    if(i%5==0) {
        p=vec3(a*70.-35.,clock*15.,b*41.-20.);
        p.x+=sin(t*.34+c*13.);
        level*=.64;
    }else{
        level*=point.light.a;
        if(t>=159.51&&t<163.44){
            float f=t-159.51;
            float moteTime=f*.93+.12;
            float launch=4.5+5.1*v;
            p.y=max(0.,sin(3.14159265*min(1.,moteTime/3.91))*(launch-3.7)*clock)+.08;
            p.x*=.45+.14*f;
            p.z+=4.3*(a-.5)*f;
            level*=7.8*(1.-smoothstep(2.6,3.93,f));
        }
    }
    vec4 pos=project(p,u);
    float px=u.size.x/1920.*(u.color.y>.5?.5:1.);
    float size=clamp((.6+v*v*.94)*px*27./max(1.,pos.w),1.08,9.*px);
    level*=smoothstep(.1,3.,pos.w)*smoothstep(0.,.5,p.y)*min(1.,px*px*730./max(1.,pos.w*pos.w));

    gl_Position=pos;
    gl_PointSize=size;
    fleck=mix(vec3(1.,.36,.093),vec3(1.,.86,.52),a)*level;
}
`;

export const motes = `in vec3 fleck;
out vec4 pixel;
void main(){
    vec2 p=2.*gl_PointCoord-1.;
    pixel=vec4(fleck*exp(-dot(p,p)*3.2),0.);
}
`;

export const crossing = `in vec2 tc;
out vec4 pixel;
uniform sampler2D n,soil,bronco,portrait;
float lum(vec3 c){return dot(c,vec3(.262,.651,.087));}
float filmFrame(float t){return floor(t*24.+.0005);}
vec3 tint(vec3 c, float day){
    vec3 dusk=lum(c)*vec3(.162,.283,.382)+c*vec3(.093,.129,.144);
    vec3 sunset=mix(vec3(lum(c)),c,.878)*vec3(1.04,.927,.807);
    return mix(dusk,sunset,day);
}
float staff(vec2 p,vec2 start,vec2 endPt,float thick,float aa){
    vec2 edge=endPt-start;
    vec2 dir=p-start;
    return 1.-smoothstep(thick-aa,thick+aa,length(dir-edge*saturate(dot(dir,edge)/(dot(edge,edge)+1.e-8))));
}
float telegraph(vec2 q,float top,float height,float aa){
    vec2 p=vec2(q.x,q.y-top)/height;
    aa/=height;
    p.x+=p.y*.015;
    if(abs(p.x)>.26||p.y<-.055||p.y>1.1)return 0.;
    float line=staff(p,vec2(0,-.013),vec2(.001,1.04),.011+max(0.,p.y)*.006,aa);
    for(int j=0;j<2;j++){
        float h=.044+.094*float(j);
        line=max(line,staff(p,vec2(-.157,h),vec2(.157,h+.001),.0079,aa));
        line=max(line,staff(p,vec2(-.071,h+.006),vec2(.071,h+.006),.006,aa));
        for(int k=0;k<6;k++){
            float a=(float(k)-2.5)*.051;
            line=max(line,staff(p,vec2(a,h),vec2(a,h-.029),.0046,aa));
            line=max(line,staff(p,vec2(a,h-.016),vec2(a,h-.022),.010,aa));
        }
        for(int side=-1;side<=1;side+=2){
            line=max(line,staff(p,vec2(.005*float(side),h+.09),vec2(.092*float(side),h+.004),.0036,aa));
        }
    }
    return line;
}
float lineside(vec2 p,float x0,float y0,float h,float dir,float aa,float fade){
    vec2 uv=vec2((p.x-x0)*dir,p.y);
    float d=0.;
    float prev=-h*1.75;
    float prevh=h*1.65;
    for(int j=0;j<8;j++){
        float scale=1./(1.+.77*float(j));
        float x=h*1.72*(1.-scale);
        float height=h*scale;
        d=max(d,telegraph(vec2(uv.x-x,p.y),y0-height,height,aa));
        if(uv.x>=prev && uv.x<x){
            float k=saturate((uv.x-prev)/(x-prev));
            float lift=(1.-.23*k*(1.-k))*mix(prevh,height,k);
            for(int w=0;w<4;w++){
                float offset=(k-.5)*.011*lift;
                float row=lift*(.987-.093*float(w/2)-.014*float(w%2))+offset;
                float weight=.0015*height+.00038;
                float a=1.-smoothstep(max(.0,weight-aa),weight+aa,abs(uv.y-(y0-row)));
                d=max(d,a*fade*min(1.,weight/aa+.3));
            }
        }
        prev=x;prevh=height;
    }
    return d;
}
float bluff(sampler2D n,float x,float seed){
    float h=fb(n,vec2(1.53*x,seed))-.5;
    float a=fb(n,vec2(7.6*x,seed+12.))-.5;
    return .087*h+.031*a+.006*(noise(n,vec2(95.*x,seed))-.5);
}
vec4 crossing(){
    float t=u.size.z;int shot=int(u.lens.z+.5);
    float zoom=exp(u.pan.z*.42);
    float W=u.size.x/u.size.y;
    vec2 p=(tc-.5)*vec2(2.4,2.4/W)/zoom+vec2(1.2,.5);
    p+=vec2(-u.pan.x*.89,u.pan.y*.54);
    float aa=1.25*1.2/(u.size.x*zoom);
    float h=u.horse.z/.82;
    vec2 rider=vec2(u.horse.x*2.4,u.horse.y);
    // Hold her eye in focus until the last part of the shot.
    if(shot==11){
        float k=u.lens.w;
        float zoomIn=1.21+.066*k;
        float portraitMix=1.-smoothstep(.55,2.15,W);
        vec2 anchor=mix(vec2(.214+.038*k,.47),vec2(-.055+.075*smoothstep(0.,1.,k),.762),portraitMix);
        anchor+=vec2(.212*u.pan.x,-.12*u.pan.y);
        vec2 rel=(tc-anchor)*vec2(W/1.4,1.)/(mix(zoomIn,.714,portraitMix)*max(1.,zoom))+.5;
        if(u.color.w>2.5)rel.x=.5+(rel.x-.5)*1.05;
        float sharpToSoft=1.9*smoothstep(.73,.99,k);
        vec4 layer=textureLod(portrait,rel,sharpToSoft);
        if(rel.x<=0.||rel.x>=1.||rel.y<=0.||rel.y>=1.)return vec4(0);
        vec3 cloth=layer.rgb/max(.01,layer.a);
        vec3 tone=pow(cloth,vec3(2.38));
        vec3 fill=tint(tone,.15)*vec3(.32,.38,.46)+tone*vec3(.11,.081,.057);
        vec3 glow=smoothstep(.632,1.,cloth.r)*vec3(.37,.222,.109);
        vec3 result=fill+glow+vec3(.0016,.0022,.003);
        return vec4(vec3(result*layer.a),float(layer.a));
    }
    float filmtime=shot==23?t-182.44:u.cue.x;
    float seed=shot==23?38.:float(shot)+16.;
    float stride=filmtime/1.125;
    float travel=h*.38671875*stride*u.horse.w;
    if(u.color.w==1.){
        float duration=(shot==2&&t>=23.98)?filmtime-6.16:filmtime;
        float scale=u.horse.z;
        if(shot==15)scale=.588-.018*saturate(duration/9.02);
        if(shot==22||shot==23)scale=.164-.016*saturate(duration/16.36);
        if(shot==13&&u.horse.z>1.)duration-=4.08;
        if(shot==20)duration-=5.04;
        if(shot==17)duration=t-154.30;
        travel=scale*.269*duration;
    }
    bool tracking=shot==2&&u.horse.z>1.;
    bool boots=shot==13&&u.horse.z>1.;
    float world=p.x-rider.x+travel;
    float ground=rider.y-.005+bluff(n,world,seed);
    rider.y+=bluff(n,travel,seed)*(tracking?.24:1.);
    float settled=1.-u.horse.w;
    float wing=smoothstep(.32,1.05,abs(p.x-rider.x));
    ground+=settled*(wing*(.174+.106*sin((p.x-.3)*2.))+smoothstep(.89,1.38,abs(p.x-rider.x))*.134);
    if(u.horse.w>.5){
        float ledge=world-.72;
        float k=travel-.72;
        ground+=(boots||shot==20||shot==17)?0.:.105*smoothstep(.115,.88,ledge);
        rider.y+=(boots||tracking||shot==20||shot==17)?0.:.105*smoothstep(.115,.88,k);
    }
    if(shot==4)ground=.808+bluff(n,p.x+.34*u.lens.w,8.)+.09*p.x;
    if(shot!=4){
        float contact=1.-smoothstep(.354,.616,abs(p.x-rider.x)/h);
        ground=mix(ground,rider.y-.006+.002*noise(n,vec2(213.*world,seed)),contact);
    }
    float local=ground-p.y;
    vec3 dusk=mix(vec3(.0008,.0014,.0021),vec3(.003,.0012,.00084),u.color.x);
    float warm=.48+.52*u.color.x;
    vec3 light=vec3(1.,.34,.07)*warm;
    float alpha=0.;
    vec3 base=dusk;
    float pole=0.;float scalePole=clamp(sqrt(2.4/W),.94,1.86);
    if(u.pan.w==1.)pole=lineside(p,.142-u.lens.w*.068,u.horse.y+.008,.481*scalePole,1.,aa,1.);
    if(u.pan.w==2.)pole=lineside(p,2.43-.237*u.lens.w,u.horse.y+.066,.543*scalePole,-1.,aa,1.);
    if(u.pan.w==3.)pole=lineside(p,.25-.39*u.lens.w,.93,.73,1.,aa,1.-smoothstep(36.9,41.,t));
    if(u.pan.w==4.)pole=lineside(p,.348+.081*filmtime/16.,u.horse.y+.137,.545*scalePole,1.,aa,.92);
    if(pole>.0){
        alpha=.975*pole;
        float charge=g((p.x-(t-8.31)*.69)*9.)+g((p.x-(t-9.44)*.69)*9.)+.66*g((p.x-2.4+(t-26.81)*.94)*10.);
        float discharge=smoothstep(35.86,37.1,t)-smoothstep(37.13,39.7,t);
        base+=light*(.003+(.86*charge+.51*discharge)*smoothstep(.0,.6,1.-p.y));
    }
    // Keep the hooves on the moving ground and drift a little backlit dust downwind.
    if(shot!=4){
        vec2 hoof=(p-rider)/h;
        float haze=.045*exp(-sq((hoof.x-.06)*1.23)-sq((hoof.y+.31)*1.9));
        float wisps=fb(n,p*vec2(4.3,11.6)+vec2(t*.068,seed));
        vec3 glow=mix(vec3(.32,.35,.39),vec3(.62,.204,.055),u.color.x);
        haze*=.27+1.1*wisps;
        base=(base*alpha+glow*haze)/(alpha+haze+.00001);
        alpha=mix(alpha,1.,haze);
        vec2 q=hoof+vec2(.48,.890625);
        float cycle=fract(stride)*32.;
        float stand=3.49+3.48*sin(.97*t);
        float frame=u.horse.w>.5?cycle:32.+stand;
        float j=floor(frame);
        float next=j>=31.&&j<32.?0.:min(39.,j+1.);
        if(u.horse.w<.5||u.color.w>.5) {
            // Match contact marks separately for each take and the standalone artwork.
            float height=u.horse.z/.958;
            vec2 rq=(p-rider)/height+vec2(.442,.961);
            if(u.color.w>.5){
                height=u.horse.z/.751;
                rq=(p-rider)/height+vec2(.4545,.866);
                if(u.color.w==1.){
                    height=u.horse.z/.777;
                    rq=(p-rider)/height+vec2(.437,.893);
                }
            }
            float lod=max(0.,log2(float(textureSize(bronco,0).x)*2.4/(height*zoom*u.size.x))-.31);
            if(all(greaterThan(rq,vec2(0)))&&all(lessThan(rq,vec2(1)))){
                vec4 layer=textureLod(bronco,rq,lod);
                vec3 detail=layer.rgb/max(.01,layer.a);
                vec3 albedo=pow(detail,vec3(2.31));
                float halfLight=.22+.78*u.color.x;
                vec3 coat=tint(albedo,u.color.x)*(.263+.146*halfLight)*(.85+.27*fb(n,rq*1.2+t*.18));
                float glint=smoothstep(.604,.987,detail.r);
                vec3 rim=mix(vec3(.16,.194,.217),vec3(.79,.334,.097),u.color.x);
                float edge=1.-textureLod(bronco,rq+vec2(.00161,-.0017),lod).a;
                coat+=rim*(.17*glint+.074*edge)*(.74+.26*halfLight);
                coat+=vec3(.0011,.0017,.002);
                float cov=layer.a;
                float weight=alpha*(1.-cov);
                alpha=weight+cov;
                base=(weight*base+coat*cov)/max(.000001,alpha);
            }
        }
        float wake=g((hoof.x+.47)*2.14)*g((hoof.y+.069)*9.3)*u.horse.w;
        if(wake>.005){
            float drift=fb(n,hoof*vec2(4.,19.)+vec2(1.56*t,-.2*t));
            float veil=warm*wake*drift*.63;
            base=(base*alpha+vec3(.247,.073,.022)*veil)/(alpha+veil+.00001);
            alpha=mix(alpha,1.,veil);
        }
    }
    float stoneWidth=clamp(u.horse.z*3.89,.954,2.24);
    float gx=world/stoneWidth;
    vec2 vergeUV=vec2(.5+gx,.566-local*3./stoneWidth);
    vergeUV.x=1.-abs(1.-2.*fract(.5*vergeUV.x));
    float groundLod=clamp(log2(2.4*2172./(stoneWidth*zoom*u.size.x))-.39,0.,4.);
    vec4 ledge=textureLod(soil,vergeUV,groundLod);
    if(vergeUV.y<=.035||vergeUV.y>=.974)ledge.a=0.;
    float after=saturate(1.-smoothstep(.72,.952,vergeUV.y));
    vec3 raw=ledge.rgb/max(.01,ledge.a);
    float opaque=smoothstep(.365,.94,ledge.a);
    float cover=opaque*after;
    // Contact occlusion and parallax between the far bank and the near ridge.
    float contact=1.-.87*g((p.x-rider.x)/max(.007,.48*h))*g((local+.022)*31.);
    vec3 soilBase=tint(pow(raw,vec3(2.25)),u.color.x);
    soilBase*=.114+.062*warm;
    soilBase+=light*.003;
    soilBase+=light*.032*smoothstep(.76,1.,raw.r);
    soilBase*=contact;
    vec3 earth=mix(vec3(.0014,.0024,.0029),vec3(.007,.003,.0014),u.color.x);
    float grit=fb(n,vec2(world*35.,p.y*79.));
    earth*=.41+grit*1.03;
    float realGround=max(smoothstep(.005,.006,-local),cover);
    vec3 rock=mix(earth,soilBase,cover)*(.62+.38*contact);
    if(realGround>0.){
        float weight=alpha*(1.-realGround);
        alpha=weight+realGround;
        base=(weight*base+rock*realGround)/max(.000001,alpha);
    }
    // A layer of finely suspended sediment skims the ground independently of the camera.
    float wind=smoothstep(-.107,.036,local)*exp(-max(0.,local)*9.6);
    if(wind>.008){
        vec2 airP=vec2(p.x*2.42-t*.265,local*19.7+t*.17);
        float mist=fb(n,airP+.83*fb(n,airP*.41));
        float sheet=smoothstep(.36,.81,mist)*wind*(.07+.097*warm);
        vec3 back=mix(vec3(.074,.129,.179),vec3(.619,.292,.117),u.color.x);
        base=(alpha*base*(1.-sheet)+sheet*back)/max(.000001,mix(alpha,1.,sheet));
        alpha=mix(alpha,1.,sheet);
    }
    // Hoof strikes at the four measured contacts in each stride. Every plume
    // stays on the ground as the camera tracks right, broadens, then falls away.
    if(u.color.w==1. && local>-.06 && local<.3*h && u.horse.z>.13){
        float phase=mod(round(t*24.)+29.,97.)+31.;
        if(shot==20)phase=round((t-168.50)*24.)+36.;
        float heel=0.;
        for(int j=0;j<4;j++){
            bool front=(j%2)==1;
            float clock=front?(j==1?10.:22.):(j==0?3.:15.);
            float age=fract((phase-clock)/24.1);
            float landing=front?.315:-.055;
            float x=(p.x-rider.x)/h-landing+age*.26;
            float y=local/h-.008-.059*age;
            float swirl=fb(n,vec2(9.*x+age,31.*y-2.*age)+vec2(1.2*float(j),7.*float(j)));
            float px=g(x/(.034+.126*age));
            float py=g((y+.087*(swirl-.5)*age)/(.016+.062*age));
            heel+=px*py*smoothstep(0.,.074,age)*(1.-smoothstep(.14,.87,age))*smoothstep(.23,.79,swirl);
        }
        float cov=min(.38,heel*(boots?.61:.4))*smoothstep(-.024,.004,local/h);
        vec3 dust=mix(vec3(.047,.065,.078),vec3(.49,.191,.051),u.color.x);
        float a=alpha*(1.-cov);
        base=(base*a+cov*dust)/max(.00001,a+cov);
        alpha=a+cov;
    }
    if(t>185.)base*=1.-smoothstep(187.5,193.13,t);
    return vec4(vec3(base*alpha),float(alpha));
}


void main(){pixel=crossing();}
`;

export const blur = `in vec2 tc;
out vec4 pixel;
uniform sampler2D src;
uniform vec2 stepUV;
void main(){
    vec2 p=flipY(tc);
    vec2 d=stepUV;
    vec4 a=texture(src,p)*.22703;
    a+=(texture(src,p+1.38462*d)+texture(src,p-1.38462*d))*.316216;
    a+=(texture(src,p+3.23077*d)+texture(src,p-3.23077*d))*.07027;
    pixel=a;
}
`;

export const printpass = `in vec2 tc;
out vec4 pixel;
uniform sampler2D src,l0,l1,l2,type;
float lum(vec3 c){return dot(c,vec3(.262,.651,.087));}
float filmFrame(float t){return floor(t*24.+.0005);}
vec3 printCurve(vec3 c){
    // Low toe, gently compressed highlights and restrained dye crossover.
    c=max(vec3(0.),c);
    vec3 value=(c*(2.18*c+.068))/(c*(2.128*c+.516)+.124);
    vec3 filmColor=pow(saturate(value),vec3(.474,.468,.474));
    float density=lum(filmColor);
    filmColor=mix(vec3(density),filmColor,.885-.093*smoothstep(.54,.95,density));
    filmColor=mix(filmColor,vec3(.944,.949,.913),smoothstep(.86,1.,density)*.39);
    filmColor*=vec3(.998,.984,.943);
    return filmColor*vec3(.985,.982,.949)+vec3(.021,.029,.037);
}
void main(){
    float frame=filmFrame(u.size.z);
    vec2 id=tc*u.size.xy-.5;
    vec2 uv=tc,xy=uv-.5;
    float r=dot(xy,xy);
    vec2 weave=(vec2(hash(vec2(frame,128.)),hash(vec2(42.,frame)))-.5)*vec2(.000224,.00048);
    vec2 lens=xy*(.995+.009*r)+.5+weave;
    vec3 raw=vec3(textureLod(src,flipY(lens),0.).rgb);

    vec3 first=vec3(textureLod(l0,flipY(lens),0.).rgb);
    vec3 halation=vec3(textureLod(l1,flipY(lens),0.).rgb);
    vec3 veil=vec3(textureLod(l2,flipY(lens),0.).rgb);
    vec3 softened=mix(raw,first,.11+.19*r);
    vec3 c=softened+.157*first+.085*halation+.067*veil;
    float returnLight=pow(saturate(lum(halation)*.814),1.21);
    c+=vec3(.217,.042,.007)*returnLight;
    float light=dot(veil,vec3(.41,.44,.15));
    c+=vec3(.101,.035,.009)*max(0.,light-.275);
    float lamp=.994+.012*hash(vec2(77.,frame));
    c*=lamp*(1.015-.974*r-.58*r*r)*.965;
    c=printCurve(c);
    float title=max(u.cue.y,u.cue.z);
    if(title>.0){
        bool end=u.cue.z>0.;
        float tall=1.-smoothstep(.62,2.25,u.size.x/u.size.y);float w=mix(.417,.815,tall);
        vec2 p=(uv+weave-mix(vec2(.441,.205),vec2(.5,.147),tall))*vec2(1.,u.size.y/u.size.x*8.)/w+.5;
        if(all(greaterThanEqual(p,vec2(0)))&&all(lessThan(p,vec2(1)))){
            vec2 q=vec2(p.x,p.y*.5+(end?.5:0.));
            vec2 d=.335*vec2(1./u.size.x,4./u.size.x)/w;
            float a=0.;
            for(int i=-1;i<=1;i+=2)for(int j=-1;j<=1;j+=2)a+=.25*textureLod(type,q+d*vec2(i,j),0.).a;
            float b=textureLod(type,q-vec2(.0014,.005),0.).a;
            c=mix(c,vec3(.066,.027,.014),b*title*.53);
            c=mix(c,vec3(.967,.85,.673),a*title);
        }
    }
    // Grain is fixed to the negative and renewed at every frame, including in the shadows.
    vec2 filmPos=vec2(id)+vec2(mod(frame,231.),mod(frame,173.))*vec2(.863,.383);
    vec2 seed=floor(uv*vec2(2544.,2544.*u.size.y/u.size.x)+filmPos*.0149)+frame*.269;
    float fleck=hash(filmPos)-.5;
    float field=hash(seed)-.5;
    float speck=hash(filmPos+31.16)-.5;
    float exposure=lum(c);
    float grain=.032+.055*sqrt(max(0.,exposure*(1.-exposure)));
    c+=grain*(fleck*.62+field*.36+speck*.23)+.009*vec3(field,-speck,fleck);

    pixel=vec4(saturate(c)*u.size.w,1.);
}
`;
