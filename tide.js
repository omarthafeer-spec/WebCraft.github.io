(() => {
const doc=document,root=doc.documentElement;
const stage=doc.createElement('div'),canvas=doc.createElement('canvas'),button=doc.createElement('button');
stage.id='tide';stage.setAttribute('aria-hidden','true');stage.append(canvas);
doc.body.prepend(stage);
const strip=doc.createElement('div');strip.id='tide-space';
const covers=doc.querySelector('.issue .covers,.directory .jump');
if(covers){
 covers.before(strip);
 function band(){
 const {top,height}=strip.getBoundingClientRect();
 for(const [key,f] of Object.entries({a:-.23,b:.26,c:.91,d:1.34}))stage.style.setProperty('--'+key,(top+height*f)+'px');
 }
 addEventListener('scroll',band,{passive:true});new ResizeObserver(band).observe(covers.parentElement);band();
}
const reduce=matchMedia('(prefers-reduced-motion:reduce), (forced-colors:active)');
let paused=false,gl,program,raf,last=0,time=0,interval=33,slow=0,scale=1;
try{paused=localStorage.getItem('wc-tide')==='off'}catch{}
const vertex='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
// Eye at (0,1,0), plane y=0. Ripple centres and propagation are in world units.
const fragment=`
precision highp float;
uniform vec2 size;
uniform float t,dark;
uniform vec4 drops[6];
vec2 slope;
void swell(vec2 pos,vec2 k,float speed,float amount){
 slope+=normalize(k)*cos(dot(pos,k)+t*speed)*amount;
}
void main(){
 vec2 uv=gl_FragCoord.xy/size;
 float depth=1./max(.01,1.16-uv.y);
 vec3 ray=vec3((uv.x-.5)*size.x/size.y*depth,-1.,depth);
 vec2 p=ray.xz;
 swell(p,vec2(4.,9.),1.12,.075);
 swell(p,vec2(-6.,13.),-.87,.052);
 swell(p,vec2(9.,22.),1.68,.027);
 swell(p,vec2(18.,-12.),1.31,.014);
 swell(p,vec2(31.,45.),-2.,.009);
 for(int i=0;i<6;i++){
   vec4 w=drops[i];float age=t-w.z;
   if(w.w>0. && age>=0. && age<2.8){
    vec2 delta=p-w.xy;float r=length(delta);
    float d=(r-age*w.w*.29)/w.w;
    float amp=.39*exp(-1.45*age-105.*d*d)*smoothstep(0.,.09,age);
    slope+=delta/max(.001,r)*sin(96.*d)*amp;
   }
 }
 vec3 v=normalize(ray),n=normalize(vec3(-slope.x,1.,-slope.y));
 vec3 r=reflect(v,n);
 vec2 q=r.xz/max(.12,r.y);
 float a=.22*sin(t*.32);
 q=mat2(cos(a),sin(a),-sin(a),cos(a))*q;
 vec3 ink=mix(vec3(.32,.33,.3),vec3(.028,.047,.056),dark);
 vec3 paper=mix(vec3(1.,.978,.90),vec3(.57,.69,.73),dark);
 vec3 copper=vec3(1.,.34,.115);
 float ring=abs(length(q-vec2(.26*sin(t*.4),2.45))-1.02);
 float blade=abs(fract((q.x+.3*q.y+t*.09)*.62)-.5);
 vec3 c=mix(ink,paper,.44+.31*sin(5.*r.x+7.*r.y+t*.4));
 c=mix(c,copper,.83*exp(-ring*10.)+.13*exp(-blade*11.));
 c+=vec3(1.,.84,.64)*(.88*exp(-ring*68.)+.43*exp(-blade*70.));
 c+=.22*pow(1.-max(0.,dot(-v,n)),4.);
 gl_FragColor=vec4(c,1.);
}`.replace('vec2 slope;','vec2 slope=vec2(0.);');
const waves=new Float32Array(24);
let cursor=0,prev=null,uniform={};
function hit(e){
 if(!raf||paused||!e.target.matches('body,main,section,#tide-space,.issue,.directory,.headline,.studio-services,.studio-work,.write')||reduce.matches||e.target.closest?.('a,button,input,select,textarea,video,img,dialog,[role=button],.nav,.covers,summary,label'))return;
 const x=e.clientX/innerWidth,y=e.clientY/innerHeight;
 if(y<=.16||y>1||x<0||x>1)return;
 if(e.type==='pointermove'&&(e.pointerType==='touch'||prev&&(time-prev.t<.105||Math.hypot(x-prev.x,y-prev.y)<.017)))return;
 prev={x,y,t:time};
 let d=1/(.16+y);
 waves.set([(x-.5)*innerWidth/innerHeight*d,d,time,d],cursor);cursor=(cursor+4)%24;
}
function resize(){
 const s=Math.min(1,Math.sqrt(580000/(innerWidth*innerHeight)))*scale;
 canvas.width=Math.round(innerWidth*s);canvas.height=Math.round(innerHeight*s);
 gl.viewport(0,0,canvas.width,canvas.height);waves.fill(0);
}
function draw(now){
 raf=requestAnimationFrame(draw);
 if(now-last<interval-1)return;
 const dt=now-last;
 if(dt>interval*1.7&&dt<300&&++slow>10&&scale>.54){scale*=.73;resize();interval=49;slow=0}
 time+=Math.min(dt,100)*.001;last=now;
 gl.uniform1f(uniform.t,time);gl.uniform1f(uniform.dark,root.dataset.theme==='dark'?1:0);
 gl.uniform2f(uniform.size,canvas.width,canvas.height);gl.uniform4fv(uniform.drops,waves);
 gl.drawArrays(gl.TRIANGLES,0,3);
}
function sync(){
 cancelAnimationFrame(raf);raf=0;
 button.hidden=reduce.matches||!program;strip.hidden=button.hidden;
 const ar=root.lang==='ar';
 button.textContent=paused?(ar?'▶ تشغيل الحركة':'▶ Play motion'):(ar?'Ⅱ إيقاف الحركة':'Ⅱ Pause motion');
 if(!button.hidden&&!paused&&!doc.hidden){last=performance.now();raf=requestAnimationFrame(draw)}
}
function init(){
 if(reduce.matches||program)return sync();
 gl=canvas.getContext('webgl',{antialias:false,alpha:true,depth:false,powerPreference:'low-power'});
 if(!gl)return sync();
 const pr=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]){
 const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
 if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return;
 gl.attachShader(pr,shader);
 }
 gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;
 gl.useProgram(pr);program=pr;
 const pos=gl.getAttribLocation(pr,'p');gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(pos);gl.vertexAttribPointer(pos,2,gl.FLOAT,false,0,0);
 for(const k of ['size','t','dark','drops'])uniform[k]=gl.getUniformLocation(pr,k);
 resize();sync();
}
button.id='tide-control';button.type='button';button.hidden=true;
strip.append(button);
button.onclick=()=>{paused=!paused;try{localStorage.setItem('wc-tide',paused?'off':'on')}catch{}sync()};
for(const ev of ['pointerdown','pointermove'])addEventListener(ev,hit,{passive:true});
let lang=root.lang;new MutationObserver(()=>{if(lang!==root.lang){lang=root.lang;sync()}}).observe(root,{attributes:true,attributeFilter:['lang']});
doc.addEventListener('visibilitychange',sync);
addEventListener('resize',()=>{if(program)resize()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();program=null;sync()});
canvas.addEventListener('webglcontextrestored',init);

const contact=doc.querySelector('.floating-contact');
function avoid(){
 if(!contact)return;
 const r=contact.getBoundingClientRect();
 const focus=doc.activeElement;
 const blocked=[button,focus,...doc.elementsFromPoint(r.left+r.width/2,r.top+r.height/2)].some(el=>{
 if(!el||el===contact||el===doc.body||el.contains(contact)||!el.matches('a,button,input,select,summary,textarea,[tabindex],p,h1,h2,h3'))return false;
 const b=el.getBoundingClientRect();
 return b.width&&b.bottom+6>r.top&&b.top-6<r.bottom&&b.right+6>r.left&&b.left-6<r.right;
 });
 contact.classList.toggle('tide-clear',!!blocked&&focus!==contact);
}
for(const event of ['scroll','resize','focusin','focusout','load'])addEventListener(event,avoid,{passive:true});
avoid();
reduce.addEventListener('change',init);init();
})();


