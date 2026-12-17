(()=>{
"use strict";
// The viewpoint looks down the track. Position the light gates and the two engine cones
// on the original paint coordinates, then project dust outwards from the bend in the river.
function paintCanyon(f){
 const {ctx:c,t,low,rect:r}=f;
 const {sin,cos,pow,PI}=Math, tau=PI*2;
 c.save();c.translate(r.x,r.y);c.scale(r.w/1672,r.h/941);
 const key=1.65*t+0.23*sin(t*2),boost=Math.pow(Math.max(0,sin(key-1.42)),4);
 const jet=.5+.26*sin(8*t)+.13*cos(19*t)+.1*sin(27*t);
 c.globalCompositeOperation='lighter';
 const disc=(x,y,r,color,a=1)=>{const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,color+'fc');g.addColorStop(.23,color+'83');g.addColorStop(.55,color+'20');g.addColorStop(1,color+'00');c.globalAlpha=a;c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
 function flash(x,y,r,a,color){
   c.save();c.translate(x,y);c.rotate(.15);disc(0,0,r*.32,color,a);
   c.scale(1,.02);disc(0,0,r,color,a*.66);c.restore()
 }
 function arc(x,y,rad,a,b,width,color,opacity){
   c.globalAlpha=opacity;c.beginPath();c.arc(x,y,rad,a,b);c.lineWidth=width;c.strokeStyle=color;c.stroke();
 }
 // Sunlight washes the saddle. The reflected glints follow the water down the channel.
 disc(854,114,258+31*sin(t*1.2),'#ff9529',.21+.12*sin(t*1.2));
 flash(854,114,358,.58+.14*sin(t*1.4),'#ffd78a');
 c.save();c.translate(854,114);c.rotate(.12*sin(t*.85));
 for(let i=0;i<9;i++){
   const b=1.25+i*.132+.04*sin(t*.4+i),l=330+70*cos(i*4);
   const x=cos(b)*l,y=sin(b)*l;
   const grad=c.createLinearGradient(0,0,x,y);grad.addColorStop(0,'#ffe5af');grad.addColorStop(1,'#ffd88c00');
   c.fillStyle=grad;c.globalAlpha=.064+.034*sin(i*9+t*1.5);
   c.beginPath();c.moveTo(0,0);c.lineTo(x-9,y-4);c.lineTo(x+8,y+4);c.fill()
 }
 c.restore();
 c.save();c.beginPath();c.moveTo(820,385);c.lineTo(999,444);c.lineTo(995,482);c.lineTo(943,521);c.lineTo(690,688);c.lineTo(720,525);c.lineTo(792,499);c.lineTo(803,459);c.lineTo(762,427);c.closePath();c.clip();
 for(let i=0;i<(low?88:178);i++){
   const z=(i*.61803399+t*(.23+.03*sin(i*2)))%1,d=z*z;
   const y=413+d*287, spread=42+z*158,x=840-d*83+cos(50*i)*spread*.82;
   c.globalAlpha=pow(.5+.5*sin(i*9.76+t*6+z*11),3)*.8;
   c.fillStyle=x>871?'#7ffaff':'#ffe0a2';c.fillRect(x,y,2+d*(9+9*cos(i*12)),.65+z*1.55)
 }
 c.restore();
 // Checkpoint rims, rotating marks and an expanding wake that slips past the camera.
 function checkpoint(x,y,rad,phase){
  c.save();c.translate(x,y);c.rotate(.15);c.beginPath();c.rect(-rad*2,-rad*2,rad*4,rad*2.7);c.clip();
  const wave=(t*.85+phase)%1;
  arc(0,0,rad,0,tau,19,'#11e6ff',.075+.12*jet);
  arc(0,0,rad,0,tau,4,'#bfffff',.47+.4*jet);
  arc(0,0,rad*(1+.21*wave),0,tau,1.4,'#9bfaff',.69*(1-wave));
  for(let j=0;j<12;j++){
    const p=j*tau/12+phase+t*.83;
    arc(0,0,rad*1.085,p,p+.22,2.1,'#66faff',.65);
    if(j%3===0){const xx=cos(p)*rad,yy=sin(p)*rad;disc(xx,yy,24,'#13f4ff',.78);disc(xx,yy,9,'#aeffff',.87)}
  }
  c.restore();
 }
 checkpoint(870,369,24,.5);checkpoint(901,363,99,0);
 // A passing gate accelerates toward the viewer, behind the hull until it reaches the camera.
 const g=(key/tau+.18)%1, z=1/(1-.946*g);
 if(g<.995){
  const x=901+(z-1)*35,y=363+(z-1)*17,R=99*z,A=.72*Math.min(1,g*6,(1-g)*10);
  c.save();c.beginPath();c.rect(-100,-200,1900,1600);
  if(z<4.55){c.moveTo(628,779);c.lineTo(978,500);c.lineTo(1020,406);c.quadraticCurveTo(1130,347,1205,390);c.lineTo(1418,383);c.lineTo(1541,286);c.lineTo(1567,290);c.lineTo(1524,376);c.lineTo(1695,352);c.lineTo(1694,778);c.closePath()}
  c.clip('evenodd');c.translate(x,y);c.rotate(.15);
  if(z<4.55){c.beginPath();c.rect(-R*2,-R*2,R*4,R*2.72);c.clip()}
  for(const [b,a] of [[.102,.07],[.045,.16],[.012,.52],[.004,.97]])arc(0,0,R,0,tau,b*R+1,'#29f3ff',A*a);
  for(let i=0;i<16;i++){let angle=i*tau/16+.57*t;arc(0,0,R*.965,angle,angle+.135,Math.max(1,R*.004),'#baffff',A*.76)}
  c.restore();
 }
 // Droplets and rock dust accelerated in perspective around the edges of the viewport.
 c.lineCap='round';
 for(let i=0;i<(low?74:144);i++){
  const a=i*2.39996+.12,prop=(t*(.69+.23*sin(i*23.5))+i*.576)%1;
  const depth=1/(1.15-prop),rad=(73+56*(.5+.5*cos(i*9.6)))*depth;
  const dx=cos(a)*1.22,dy=sin(a)*.86;
  const x=870+dx*rad,y=377+dy*rad;
  if((x>955&&y>350&&x<1600&&y<723)||(x<600&&y>200&&y<605)||x<0||x>1700||y<0||y>970)continue;
  const l=rad*.045*depth*(1+.4*boost);
  c.globalAlpha=(.18+.24*boost+.22*(i%5===0))*prop;c.lineWidth=Math.min(2.5,.2+.37*depth);
  c.strokeStyle=i%4?'#ffe0a6':'#a4e9ff';c.beginPath();c.moveTo(x,y);c.lineTo(x+l*dx,y+l*dy);c.stroke()
 }
 function nozzle(x,y,a,p,size){
  c.save();c.translate(x,y);c.rotate(a);c.scale(size,size);
  const heat=.55+.28*jet+.18*sin(p+t*10)+.32*boost;
  const taper=c.createLinearGradient(0,0,500,0);taper.addColorStop(0,'#5bffff');taper.addColorStop(.27,'#04caffbb');taper.addColorStop(1,'#0e83ff00');
  for(let k=0;k<4;k++){
   const b=37-8*k+3*jet,l=540-52*k;
   c.globalAlpha=heat*(.16+.03*k);c.fillStyle=taper;c.beginPath();c.moveTo(0,-b*.54);c.quadraticCurveTo(l*.45,-b*.94,l,-b*1.52);c.lineTo(l,b*1.52);c.quadraticCurveTo(l*.45,b*.96,0,b*.54);c.fill()
  }
  for(let k=0;k<15;k++){
   const s=(t*(1.1+.2*sin(k))+k*.618+p)%1,d=s*532,offset=cos(k*12.34+p)*(32+s*33);
   c.globalAlpha=.9*heat*(1-s);c.lineWidth=1.6+2*sin(k)*sin(k);
   c.strokeStyle=k%2?'#2eeaff':'#bcffff';c.beginPath();c.moveTo(d,offset);c.lineTo(d+21+s*53,offset+2*sin(k*2));c.stroke()
  }
  for(let k=0;k<8;k++){
   const b=k*tau/8+t*3;arc(0,0,54,b,b+.5,2,'#16f6ff',.45+.24*sin(k+t*5));
  }
  disc(0,0,125,'#008bff',.39*heat);disc(0,0,65,'#2ceaff',.69*heat);
  c.scale(1,.29);disc(69,0,123,'#59eaff',.39*heat);
  c.restore();
 }
 nozzle(1279,643,.652,0,1);nozzle(1481,588,.515,1.23,.92);
 flash(915,549,148,.35+.27*sin(t*3.6),'#ffb356');
 flash(1081,383,76,.24+.16*cos(t*4),'#ffe7ad');
 c.restore();
}

const solarArt=(()=>{
 const {sin,cos,min,max,PI,abs,pow}=Math,T=PI*2;
 const inks=['#ffb74e','#ff5922','#73beff'];
 let disks=[];
 function prepare(texture){
   if(!texture.naturalWidth||disks.length)return;
   const N=330;
   for(let k=0;k<3;k++){
    let sheet=document.createElement('canvas');sheet.width=sheet.height=N;
    const p=sheet.getContext('2d');p.drawImage(texture,7,10,1224,1224,0,0,N,N);
    try{
     const im=p.getImageData(0,0,N,N),d=im.data;
     for(let i=0;i<d.length;i+=4){
      let r=d[i],g=d[i+1],b=d[i+2],v=.39*r+.61*g;
      if(k===0){d[i]=r*1.19+g*.29;d[i+1]=g*1.16+r*.19;d[i+2]=b*.86+g*.48}
      if(k===1){d[i]=r*1.44;d[i+1]=g*.77;d[i+2]=g*.2}
      if(k===2){d[i]=v*1.02;d[i+1]=v*1.36;d[i+2]=r*1.2+g*.4}
     }
     p.putImageData(im,0,0)
    }catch{}
    disks.push(sheet)
   }
 }
 const fract=x=>x-Math.floor(x);
 function paint({ctx:c,w,h,t,rect,low,mx,my,sun}){
   prepare(sun);const port=w/h<1.05,s=min(w/1280,h/720);
   function bloom(x,y,rx,ry,col,alpha){
    c.save();c.translate(x,y);c.scale(rx,ry);
    const grad=c.createRadialGradient(0,0,0,0,0,1);grad.addColorStop(0,col);grad.addColorStop(.19,col+'84');grad.addColorStop(.48,col+'2e');grad.addColorStop(1,col+'00');
    c.fillStyle=grad;c.globalAlpha=alpha;c.fillRect(-1,-1,2,2);c.restore()
   }
   c.save();c.globalCompositeOperation='lighter';
   for(let i=0;i<(low?105:238);i++){
     let x=fract(i*.4438973+.04*sin(i*31)+.0014*t)*w,y=.53*h*fract(.5698403*i);
     if(x>w*.73&&y>h*.16||y>h*(.72-.45*x/w))continue;
     let n=.45+.43*cos(i*283+1.8*t),r=(.55+.63*sin(i)*sin(i))*s;
     c.globalAlpha=n;c.fillStyle=i%4?'#b8deff':'#ffddb3';c.beginPath();c.arc(x,y,max(.55,r),0,T);c.fill();
     if(i%17===1)bloom(x,y,7,7,'#a8caff',n*.72);
   }
   for(let i=0;i<3;i++){
     let p=fract((t+3.75*i)/9.4);
     if(p>.132)continue;
     p/=.132;let x=w*(.77-.365*p-.087*i),y=h*(.006+.334*p+.029*i);
     let g=c.createLinearGradient(x,y,x+w*.128,y-h*.12);g.addColorStop(0,'#fffbe7');g.addColorStop(1,'#a3dbff00');c.strokeStyle=g;c.lineWidth=max(1,s*1.56);c.globalAlpha=sin(p*PI);c.beginPath();c.moveTo(x,y);c.lineTo(x+w*.128,y-h*.12);c.stroke();bloom(x,y,12,12,'#b5dfff',sin(p*PI));
   }
   const skyH=port?min(h*.78,w*1.22):h;
   const cx=w*((port?.42:.587)+.017*sin(t*.54)+.008*mx);
   const cy=skyH*((port?.375:.302)+.008*sin(t*.97)+.008*my);
   const R=port?w*.303:min(w*.155,h*.281);
   // Project three lights at different orbital inclinations. Depth sets apparent size
   // and the painter's order during conjunctions.
   let suns=[0,1,2].map(i=>{
     const a=t*[.34,.42,-.385][i]+[1.31,-.73,3.45][i]+.13*sin(t*.67+2*i);
     const orbit=R*[.62,1,.946][i];
     let z=sin(a)*[.9,.81,.76][i],f=1/(1-z*.145);
     return {i,x:cx+orbit*(cos(a)*f+.12*sin(.51*t+i)),y:cy+orbit*(sin(a)*[.54,.53,.42][i]+.115*sin(a*.9+1.75*i))+(i===2?-R*.155:0),
       z,r:R*[.235,.166,.119][i]*f}
   }).sort((a,b)=>a.z-b.z);
   for(const {i,x,y,r} of suns){
     const k=inks[i],phase=1+.096*sin(t*2.3+i);
     bloom(x,y,r*6.5*phase,r*5*phase,k,.41);
     bloom(x,y,r*2.45,r*2.45,k,.61);
     bloom(x,y,r*5.6,1.5*s+.75,k,.47);
     c.save();c.translate(x,y);c.rotate(t*.09+i*1.93);
     c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle=disks[i]?'#110c0b':k;c.beginPath();c.arc(0,0,r*.995,0,T);c.fill();
     c.globalCompositeOperation='lighter';
     if(disks[i]){const width=r*660/490;c.save();c.beginPath();c.arc(0,0,r*1.002,0,T);c.clip();c.drawImage(disks[i],-width,-width,width*2,width*2);c.restore()}
     bloom(0,0,r*1.8,r*1.8,k,.28+.16*sin(i+t*2.4));
     bloom(0,0,r*.94,r*.94,['#ffdc9a','#ff9431','#94caff'][i],.75+.09*sin(t*3.1+i));
     c.globalAlpha=.7;c.beginPath();c.arc(0,0,r,0,T);c.lineWidth=1.4;c.strokeStyle=k;c.stroke();
     for(let a=0;a<(low?36:74);a++){
       c.rotate(2.4);
       const u=fract(0.24*t+a*.618),l=.4+fract(a*.244),y=sin(t+a*11)*r*.1;
       c.globalAlpha=.31*sin(u*PI);c.strokeStyle=k;c.lineWidth=r*(.004+.022*fract(a*.329));
       c.beginPath();c.moveTo(r*.996,0);c.quadraticCurveTo(r*1.1,y*.7,r*(1+.39*u*l),y);c.stroke()
     }
     for(let j=0;j<(low?8:17);j++){
        c.rotate(2.3999);
        const a=fract(j*.618+t*.28+i),d=sin(a*PI),v=(1+(.07+.27*fract(j*.31))*d)*r;
        c.lineWidth=.55+d*r*.023;c.globalAlpha=.34*d;c.strokeStyle=k;
        c.beginPath();c.moveTo(r*.963,-r*.19);c.bezierCurveTo(v,-.15*r,v,.09*r,.98*r,.16*r);c.stroke()
     }
     c.restore();
   }
   const town=(u,v)=>[rect.x+rect.w*u,rect.y+rect.h*v],horizon=town(.723,.57);
   bloom(horizon[0],horizon[1],.42*w,.27*h,'#f97b23',.14+.105*sin(t*1.42));
   for(const [i,j] of [[.7516,.135],[.5487,.439],[.911,.42]]){
    const [x,y]=town(i,j),a=pow(.5+.5*sin(t*4+j*10),5);bloom(x,y,24,24,'#ff7c32',a);bloom(x,y,46,2,'#ffdcb9',a*.7)
   }
   // A passenger shuttle climbs past the illuminated citadel.
   for(let k=0;k<2;k++){
    let u=fract(.087*t+k*.44+.18),x=rect.x+rect.w*(.447+.51*u),y=rect.y+rect.h*(.794-.224*u-.043*sin(PI*u)-.026*k);
    c.globalAlpha=.78*sin(PI*u);c.strokeStyle='#ffdb97';c.lineWidth=1.2*s;
    c.beginPath();c.moveTo(x,y);c.lineTo(x-24*s,y+5*s);c.stroke();
    bloom(x,y,14*s,8*s,'#ffc26e',sin(PI*u));
   }
   c.restore()
 }
 return paint
})();

// Coordinates correspond to the original panoramas. UI and cover cropping are handled by the host.
const mountainArt=(()=>{
  const {sin,cos,PI,floor,pow,abs,min,max}=Math,T=PI*2;
  const fract=n=>n-floor(n), hash=n=>fract(sin(n*317.627+.439)*43758.5453);
  const limit=x=>max(0,min(1,x)),fade=x=>{x=limit(x);return x*x*(3-2*x)};
  function sprite(w,h,make){
    const a=document.createElement('canvas');a.width=w;a.height=h;make(a.getContext('2d'),w,h);return a;
  }
  let mist,shine;
  function init(){
    if(mist)return;
    // Painted with coherent noise just once. Two transparent banks drift at different depths.
    mist=sprite(304,98,(c,w,h)=>{
      const noise=(x,y)=>{
        const u=floor(x),v=floor(y),a=fade(x-u),b=fade(y-v),n=u+v*241;
        return (hash(n)*(1-a)+hash(n+1)*a)*(1-b)+(hash(n+241)*(1-a)+hash(n+242)*a)*b;
      };
      const px=c.createImageData(w,h);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        let n=0;
        for(let s=1;s<64;s*=2)n+=noise(13+x*s/68,18+y*s/47)/pow(s,.84);
        const i=(y*w+x)*4,r=(x/w*2-1)**2+(y/h*2-1)**2;
        px.data[i]=201+n*27;px.data[i+1]=225+n*16;px.data[i+2]=255;
        px.data[i+3]=230*fade((n-.6-.45*r)*1.3)*fade((1-r)*1.4);
      }
      c.putImageData(px,0,0)
    });
    shine=sprite(128,128,c=>{
      const g=c.createRadialGradient(64,64,0,64,64,64);
      for(const [p,a] of [[0,1],[.07,.81],[.21,.46],[.47,.16],[1,0]])g.addColorStop(p,'rgba(255,203,110,'+a+')');
      c.fillStyle=g;c.fillRect(0,0,128,128);
    });
  }
  function bloom(c,x,y,r,b,a){
    c.globalAlpha=a;c.drawImage(shine,x-r,y-b,r*2,b*2);
  }
  function haze(c,t,x,y,w,h,s,a){
    for(let i=0;i<3;i++){
      const k=fract(t*s+.33333*i+hash(x)),b=i%2?-1:1;
      c.globalAlpha=a*sin(PI*k)**2;
      const width=w*(.73+.12*i);
      c.save();c.translate(x+w*(k-.5)*1.28,y+sin(x+i*3+t*.52)*h*.089);
      c.scale(b,1);c.drawImage(mist,-width/2,-h/2,width,h);c.restore();
    }
  }
  function falls(c,t,spans,low){
    c.save();c.globalCompositeOperation='screen';c.strokeStyle='#d8f8ff';c.lineCap='round';
    for(const [x,y,w,h,d] of spans){
      const count=low?10:18;
      for(let j=0;j<count;j++){
        const u=hash(j+1),v=fract(t*(.87+u*.41)+hash(j+x)),p=hash(j*7.2+2);
        const l=v*(.57+.43*v),k=min(1,l+(.085+v*.17)*(.6+.65*u));
        const x0=x+w*p+sin(t*3+j)*1.2;
        c.globalAlpha=.64*sin(v*PI)**.65*(.42+.58*hash(j*17+4));
        c.lineWidth=1.05+u*2.7;
        c.beginPath();c.moveTo(x0+d*Math.sqrt(l),y+h*l);
        c.lineTo(x0+d*Math.sqrt(k)+.85*sin(t*6+j),y+h*k);c.stroke();
      }
      c.globalAlpha=.42+.15*sin(t*3+x);c.drawImage(mist,x-w*1.8+d,y+h*.75,w*4.6,h*.55);
    }
    c.restore();
  }
  const greenFalls=[[982,275,25,100,9],[831,387,35,140,13],[1079,522,28,80,-9],[1038,538,15,77,-8],[809,678,37,80,8]];
  const nightFalls=[[831,337,38,69,10],[1630,355,26,75,-13],[1573,648,70,105,-21],[1454,576,34,63,-15]];
  function crane(c,x,y,r,angle,phase,glide,distant){
    const beat=sin(phase)*glide+(1-glide)*.44;
    const ink=distant?'#253a44':'#20313b',plume=distant?'#344750':'#fff4d9';
    c.save();c.translate(x,y);c.rotate(angle);c.scale(r,r);c.lineCap='round';
    c.strokeStyle=ink;c.lineWidth=1.45;
    c.beginPath();c.moveTo(-8,1);c.lineTo(-36,6);c.moveTo(-8,2);c.lineTo(-34,8);c.stroke();
    const wing=(far)=>{
      const d=far?.68:1,b=-beat*31*d+(far?5:-4),e=-((sin(phase-.72)*glide+(1-glide)*.19)*22)*d+b;
      const j=far?18:-5;
      c.beginPath();c.moveTo(6,0);c.quadraticCurveTo(4+j,b*.74,-8+j,b);
      c.quadraticCurveTo(-18+j,b+(e-b)*.18,-37+j,e);c.quadraticCurveTo(-26+j,e*.76,-25+j,b*.69);
      c.quadraticCurveTo(-21+j,b*.65,-8,3);c.closePath();
      c.fillStyle=far?(distant?ink:'#adbbc2'):plume;c.fill();
      c.strokeStyle=far?ink:plume;c.lineWidth=1.65;
      for(let k=0;k<5;k++){
        c.beginPath();c.moveTo(-20+j,b*.82);c.lineTo(-40+j+k*1.1,e+(b-e)*k*.17+2*k);c.stroke();
      }
      if(!far){c.fillStyle=ink;c.beginPath();c.moveTo(-6,2);c.quadraticCurveTo(-20,b*.66,-25,b*.7);c.lineTo(-16,b*.27);c.lineTo(-12,4);c.fill()}
    };
    wing(true);
    c.fillStyle=plume;c.beginPath();c.ellipse(-2,0,14,4.8,-.08,0,T);c.fill();
    c.strokeStyle=plume;c.lineWidth=4;c.beginPath();c.moveTo(6,-1);c.bezierCurveTo(21,0,18,-12,29,-11);c.stroke();
    c.strokeStyle=ink;c.lineWidth=2.2;c.stroke();
    c.fillStyle=ink;c.beginPath();c.moveTo(28,-12);c.lineTo(42,-9);c.lineTo(28,-9);c.fill();
    if(!distant){c.fillStyle='#da4f2a';c.beginPath();c.ellipse(28,-12,3.4,1.6,0,0,T);c.fill()}
    wing(false);c.restore();
  }
  function flock(c,t,low){
    // Birds recede into the pass, folding their wings into long glides between beats.
    for(let i=0;i<(low?6:9);i++){
      const distant=i>=4,k=i%4,side=k%2===0?1:-1;
      const u=fract(t*(distant?.065:.087)+(distant?.83:.61)-k*.071-(i===8?.3:0));
      const z=i*1.78,sw=sin(t*1.56+z);
      const x=distant?710+565*u:468+720*u;
      const y=distant?181-37*sin(PI*u)+side*10*k+sw*3:473-225*u-34*sin(PI*u)+side*(k*20+7)+sw*6;
      const r=distant?.25+.05*side:(1.23-.77*u)*(1-.085*k);
      c.globalAlpha=fade(u*5)*fade((1-u)*5)*(distant?.76:.98);
      crane(c,x,y,r,(distant?-.04:-.25)+.08*cos(t+z),t*(distant?5.4:4.55)+z,.18+.82*fade(.65+sin(t*1.35+i*.41)),distant);
    }
    c.globalAlpha=1;
  }
  function petals(c,t,mx,my,low){
    for(let i=1;i<=(low?14:26);i++){
      const z=hash(i),v=fract(hash(7.6*i)+t*(.08+.054*z)),q=sin(t*2.4+i);
      const x=hash(3*i)*1390+630-705*v+q*34+mx*z*20,y=v*905+12*cos(i+t*1.9)+my*z*17;
      if(x<440||x>1710||(x>1245&&x<1395&&y<209))continue;
      c.save();c.translate(x,y);c.rotate(i+t*1.9+q*.8);
      c.globalAlpha=fade(v*8)*fade((1-v)*5)*(.58+.39*z);
      c.scale(3.1+8*z,(1.1+z*5)*(.16+.84*abs(cos(3*t+i))));
      c.fillStyle=i%3===0?'#ffecbc':'#ffd0b7';
      c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(.38,-1.1,1,.08);c.quadraticCurveTo(.04,1.25,-1,0);c.fill();
      c.fillStyle='#c97458';c.globalAlpha*=.54;c.beginPath();c.moveTo(-1,0);c.quadraticCurveTo(.04,1.25,1,0);c.fill();c.restore();
    }
  }
  function begin(c,r){
    init();c.save();c.translate(r.x,r.y);c.scale(r.w/1672,r.h/941);
    c.beginPath();c.rect(0,0,1672,941);c.clip()
  }
  function valley({ctx:c,t,rect:r,low,mx=0,my=0}){
    begin(c,r);falls(c,t,greenFalls,low);
    c.globalCompositeOperation='screen';
    bloom(c,1139,171,215+24*sin(t*1.45),126,.53+.2*sin(t*1.45));
    bloom(c,1139,174,290,9,.72+.12*cos(t*2));
    c.globalCompositeOperation='source-over';
    haze(c,t,790,287,409,115,.053,.53);haze(c,t,890,410,505,132,-.043,.52);
    haze(c,t,948,633,410,155,.061,.79);haze(c,t,633,706,633,196,-.064,.72);
    flock(c,t,low);petals(c,t,mx,my,low);c.restore()
  }
  // Two curved runs meet behind the figure; perspective shrinks blades at the middle of the pass.
  function track(u,lane,sky){
    const v=1-u;
    if(sky){
      const a=u*3.95-1.12;
      return [1271+(337+lane*36)*cos(a),188-(125+lane*26)*sin(a)+74*v*v];
    }
    return [1060-1160*v*v*(1+.18*lane),463+430*v+lane*(25+v*95)-68*(1+lane*.3)*sin(PI*u)];
  }
  function blade(c,u,lane,sky,scale,alpha,low){
    const [x,y]=track(u,lane,sky),[px,py]=track(u-.002,lane,sky);
    const angle=Math.atan2(y-py,x-px),span=sky?.122:.115;
    c.beginPath();c.moveTo(x,y);
    const steps=low?5:10;
    for(let j=1;j<=steps;j++){
      const p=track(u-span*j/steps,lane,sky);
      c.lineTo(p[0],p[1]);
    }
    const tail=track(u-span,lane,sky);
    const trail=c.createLinearGradient(x,y,tail[0],tail[1]);
    trail.addColorStop(0,'#fff6c7');trail.addColorStop(.48,'rgba(255,184,67,.82)');trail.addColorStop(1,'rgba(228,133,40,0)');
    c.strokeStyle=trail;c.lineWidth=10*scale;c.globalAlpha=.25*alpha;c.stroke();
    c.lineWidth=max(.8,scale*2.3);c.globalAlpha=.96*alpha;c.stroke();
    c.save();c.translate(x,y);c.rotate(angle);c.scale(scale,scale);
    bloom(c,39,0,92,16,.78*alpha);bloom(c,3,0,26,26,.78*alpha);
    c.globalAlpha=alpha;c.fillStyle='#ffd987';
    c.beginPath();c.moveTo(-17,-1.45);c.lineTo(-3,-1.45);c.lineTo(-5,-7);c.lineTo(2,-9);c.lineTo(0,-4);c.lineTo(5,-3);
    c.lineTo(74,0);c.lineTo(5,3);c.lineTo(0,4);c.lineTo(2,9);c.lineTo(-5,7);c.lineTo(-3,1.45);c.lineTo(-17,1.45);c.closePath();c.fill();
    c.fillStyle='#fffeef';c.beginPath();c.moveTo(4,-2);c.lineTo(64,0);c.lineTo(4,1.1);c.closePath();c.fill();
    c.beginPath();c.arc(-18,0,2.3,0,T);c.fill();c.restore();
  }
  function wave(c,t,sky,low){
    const count=low?10:16;
    for(let i=0;i<count;i++){
      const k=i%4,lane=(k-1.5)*.8+hash(21+i)*.36-.18;
      const u=fract(.27+hash(9*floor(i/4))*.92-k*.043+t*(sky?.25:.31));
      const a=fade(u*7)*fade((1-u)*5)*(.72+.28*hash(i+1));
      if(a<.03)continue;
      const scale=(sky?.6+.2*sin(PI*u):1.65-1.18*u)*(.74+hash(i+18)*.46);
      blade(c,u,lane,sky,scale,a,low);
    }
  }
  function halo(c,t){
    c.save();c.translate(1204,306);
    bloom(c,0,0,352,341,.28+.1*cos(t*1.6));
    c.strokeStyle='#ffe0a6';c.fillStyle='#fff6d9';
    for(let j=0;j<3;j++){
      const u=fract(t*.24+j/3),r=176+65*u;
      c.globalAlpha=.55*sin(PI*u)**2;c.lineWidth=1.5;
      c.beginPath();c.arc(0,0,r,PI*.98,PI*2.07);c.stroke();
    }
    for(let i=0;i<68;i++){
      const a=(PI*1.16*fract(i/68+t*.028))+.91*PI;
      const r=202+2*sin(t*1.6+i*.24),x=cos(a)*r,y=sin(a)*r;
      c.globalAlpha=.92*limit((-y+37)*.028);
      if(i%8===0){
        bloom(c,x,y,23,23,c.globalAlpha*.89);c.fillRect(x-1.2,y-5,2.4,10);c.fillRect(x-5,y-1.2,10,2.4);
      }else{
        c.beginPath();c.arc(x,y,i%3===0?1.7:.9,0,T);c.fill();
      }
    }
    c.restore();
  }
  function moon({ctx:c,t,rect:r,low,mx=0,my=0}){
    begin(c,r);falls(c,t,nightFalls,low);
    haze(c,t,1430,511,210,92,-.062,.52);haze(c,t,838,387,297,80,.055,.44);
    c.globalCompositeOperation='screen';halo(c,t);
    wave(c,t,true,low);wave(c,t,false,low);
    const edge=fract(t*.56),spark=sin(PI*edge)**2;
    const ex=1312+edge*144,ey=507+edge*199;
    bloom(c,ex,ey,29,31,spark);bloom(c,ex,ey,69,3,spark);
    c.fillStyle='#ffefa3';
    for(let j=0;j<(low?35:77);j++){
      const z=hash(94+j),k=fract(t*(.08+z*.12)+hash(j+170));
      const x=470+hash(j+765)*1230-126*k+32*sin(j+t*.95)+mx*z*17,y=810-677*k+my*z*12;
      if(x>=1148&&x<1280&&y<463)continue;
      const a=sin(PI*k)*(.67+.32*sin(t*3+j));
      bloom(c,x,y,5+10*z,5+10*z,.84*a);c.globalAlpha=a;
      c.beginPath();c.ellipse(x,y,1.3+z*2,.83+z*.64,-.85,0,T);c.fill();
    }
    c.restore();
  }
  return {valley,moon};
})();
function paintQinglan(f){mountainArt.valley(f)}
function paintWanjian(f){mountainArt.moon(f)}

// Genesis. All distances are in logical pixels, independent of the output DPR.
function paintGenesis({ctx:c,w,h,t,low,mx=0,my=0,species}){
  const {sin,cos,min,max,PI}=Math, TAU=2*PI, port=w/h<=1.1, scale=min(w/1280,h/720),
    s=max(.6,min(1.8,scale)),base=c.globalAlpha, frac=x=>x-Math.floor(x);
  const alpha=a=>{c.globalAlpha=base*min(1,max(0,a))};
  const spot=(x,y,rx,ry,angle,color,power)=>{
    c.save();c.translate(x,y);c.rotate(angle);c.scale(rx,ry);
    const g=c.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,color);g.addColorStop(.39,color+'80');g.addColorStop(1,color+'00');
    alpha(power);c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()
  };
  c.save();
  // A wavering surface casts a fan of light around the upper reef.
  const surface=w*(.43+.055*sin(.32*t)+mx*.02);
  spot(surface,-.08*h,.56*w,.73*h,-.23,'#1679a8',.26);
  for(let i=0;i<(low?6:12);i++){
    const phase=i*2.93+t*(.31+.02*i), a=-.64+i*.089+.066*cos(phase);
    const len=h*(.44+.12*sin(phase+2)), thick=w*(i%3===1?.014:.042)*(.85+.24*sin(phase));
    spot(surface+.032*w*i-len*sin(a)*.34,-.045*h+len*.34*cos(a),thick,len,a,
      i%2?'#64dff9':'#357dde',.052+.04*sin(phase+1.24))
  }
  // Shoal on a banked elliptical path. Each animal follows the previous one's turn.
  for(let i=0;i<(low?17:32);i++){
    const q=.41*t-.92-i*.029-.24*sin(i*19),depth=(1+cos(q))*.5;
    const x=w*((port?.5:.659)+(port?.46:.26)*sin(q)+.034*sin(11*i));
    const y=h*((port?.26:.35)-(port?.1:.182)*cos(q)+.04*sin(i*22.8)+.013*sin(t*2.9+4*i));
    const len=s*(6+9*frac(i*.618)+6*depth),flick=sin(8*t+2.6*i);
    c.save();c.translate(x,y);c.rotate(Math.atan2(h*(port?.10:.182)*sin(q),w*(port?.46:.26)*cos(q))+.12*flick);
    c.scale(len,len);alpha(.23+.38*depth);
    c.fillStyle=i%4?'#489bb1':'#95e8ff';c.beginPath();c.moveTo(.51,0);
    c.quadraticCurveTo(.22,-.22,-.32,-.018);
    c.lineTo(-.53,-.14+.086*flick);c.lineTo(-.47,.075*flick);c.lineTo(-.53,.14+.086*flick);
    c.lineTo(-.32,.018);c.quadraticCurveTo(.15,.17,.51,0);c.fill();
    c.restore()
  }
  // Blue snow and ascending bubbles. Larger, closer bubbles rise faster.
  for(let i=0;i<(low?54:113);i++){
    const a=frac(i*.68321+.234),r=frac(i*.41421+.12),v=frac(i*.7128-t*(.015+.073*r));
    const x=w*(a+.011*sin(t*(.68+r)+21*i)+.009*mx*r),y=h*v;
    const big=i%5===1,rad=s*(big?2+3.6*r:.45+1.13*r);
    const shine=(.46+.23*sin(t*2.2+i*.74))*(.3+.68*r);
    alpha(shine);c.fillStyle='#abf7ff';c.beginPath();c.arc(x,y,rad,0,TAU);
    if(big){
      c.lineWidth=.65*s;c.strokeStyle='#78deff';c.stroke();
      c.beginPath();c.arc(x-.32*rad,y-.52*rad,rad*.186,0,TAU);c.fill();
      c.beginPath();c.arc(x,y,.8*rad,.36,1.36);c.stroke()
    }else c.fill()
  }
  if(!species?.naturalWidth||species.complete===false){c.restore();return}
  alpha(1);
  // Source atlas, in its native 2172 x 724 coordinate system.
  const k=species.naturalWidth/2172;
  const part=(x,y,a,b,X,Y,A,B)=>c.drawImage(species,x*k,y*k,a*k,b*k,X,Y,A,B);
  function animal(x,y,L,angle,color,gain){
    c.save();c.translate(x+mx*.018*L,y+my*.022*L);c.rotate(angle);c.scale(L/724,L/724);
    spot(60,0,428,255,0,color,gain);alpha(1);
  }
  // Integrate flexion along a spine from the fixed base toward the free end.
  function tail(x,y,a,b,X,Y,bend,stretch=1){
    const count=low?14:28,dx=a/count,dd=dx*stretch;
    let u=X,z=Y;
    for(let i=0;i<count;i++){
      const theta=bend((i+.5)/count),ax=cos(theta)*dd,ay=sin(theta)*dd;
      c.save();c.transform(ax/dx,ay/dx,0,1,u,z);
      part(x+a-(i+1)*dx,y,dx,b,-dx-.55,-b/2,dx+1.1,b);
      c.restore();u-=ax;z-=ay
    }
  }
  // Manta. Wing segments hinge around the central ridge and carry a travelling
  // downstroke to each tip. The near wing and far wing project differently.
  const beat=2.68*t+.4, manta=port?min(.52*w,.349*h):min(.307*w,.554*h);
  animal(w*((port?.324:.601)+.022*sin(t*.71)+.009*sin(beat)),
         h*((port?.239:.378)+.027*sin(.94*t)+.008*cos(beat)),manta,
         -.28+.083*cos(.94*t)-.031*sin(beat),'#10ffd1',.21+.035*cos(beat));
  tail(0,263,199,182,-163,0,p=>p*.54*sin(beat-3.3*p));
  part(199,302,525,104,-163,-52,525,104);
  const pieces=low?11:23;
  for(const side of [-1,1]){
    let z=side*52,x=0;
    const dy=(side===-1?302:318)/pieces;
    for(let i=0;i<pieces;i++){
      const r=(i+.5)/pieces,phi=beat-2.05*r;
      const flex=(.28+.81*r)*sin(phi)+.16*side*cos(.7*t);
      const nextZ=z+side*dy*cos(flex),nextX=x+dy*(.28*r*cos(phi)+.045*sin(flex));
      c.save();
      c.transform(1,0,(nextX-x)/(side*dy),(nextZ-z)/(side*dy),x,z);
      const orig=354+side*(52+i*dy);
      part(199,side===1?orig:orig-dy,525,dy,-163,(side===1?0:-dy)-.56,525,dy+1.12);
      c.restore();z=nextZ;x=nextX
    }
  }
  c.restore();
  // Jellyfish. A contracting bell propels a pair of pulses through trailing filaments.
  const pulse=3.34*t,jet=Math.pow(.5+.5*cos(pulse),2);
  const jelly=port?min(.406*w,.32*h):min(.237*w,.435*h);
  animal(w*((port?.762:.858)+.013*sin(.65*t+.2)+.009*sin(pulse)),
         h*((port?.247:.352)+.038*cos(.79*t)),jelly,
         .15+.16*sin(.79*t)+.048*cos(pulse),'#bd4bff',.22+.12*jet);
  for(let i=0;i<(low?4:8);i++){
    const off=(i-3.5)*30;
    c.beginPath();
    for(let j=0;j<=25;j++){
      const p=j/25;
      c.lineTo(82-(455+68*sin(i*2.4))*p,off*(1-.19*p)+p*(43*sin(pulse-6*p+i*.19)+18*sin(12*p-3*t+i)))
    }
    c.strokeStyle=i%3?'#ca90ff':'#ffe3ff';alpha(.44-.18*sin(i));c.lineWidth=1.95;c.stroke()
  }
  alpha(1);
  const amp=1.04-.154*jet;
  c.save();c.scale(1,amp);
  tail(725,160,462,380,92,0,p=>.48*p*sin(pulse-p*6.4),1+.044*sin(pulse-1.3));
  c.restore();
  const bell=235*(.96+.115*jet);
  part(1187,160,235,380,91,-190*amp,bell,380*amp);
  spot(165,-14,207,154,0,'#ffbdff',.08+.21*jet);
  c.restore();
  // Shark. A fast caudal beat runs behind a stable head and broad pectoral fins.
  const flick=t*6.5+.62*sin(t*1.56),fish=port?min(.34*w,.25*h):min(.187*w,.335*h);
  animal(w*((port?.62:.782)+(port?.11:.06)*sin(.73*t+.51)),
         h*((port?.37:.622)+(port?.024:.045)*cos(1.42*t+.7)),fish,
         -.31-.161*sin(1.42*t+.7)+.046*sin(flick),'#ff631d',.24);
  tail(1422,96,369,520,-6,0,p=>.57*p*sin(flick-3.35*p));
  part(1791,96,381,520,-7,-260,381,520);
  c.restore();
  c.restore()
}

// One renderer for the selected world. Hidden menus and background tabs release their
// animation loop, including after a browser back/forward restore.
const painter={canyon:paintCanyon,qinglan:paintQinglan,trisolar:solarArt,genesis:paintGenesis,wanjian:paintWanjian};
const fixed=document.currentScript.dataset.world, isGallery=!fixed;
const $id=s=>document.getElementById(s),stageRoot=isGallery?$id('backdrop'):$id(fixed==='wanjian'?'cover':'home');
if(!stageRoot||!window.requestAnimationFrame)return;
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
if(!ctx)return;
canvas.setAttribute('aria-hidden','true');
canvas.className='scene-art';
canvas.style.cssText='display:block;position:absolute;pointer-events:none;inset:0;width:100%;height:100%;'+(fixed==='qinglan'?'z-index:-2;':'');
const sun=new Image(),species=new Image();
let key=null,scene=null,width=0,height=0,dpr=1,raf=0,last=0,dirty=true,showing=true,
    seconds=.126,mx=0,my=0,tx=0,ty=0,rect,low,active=true;
const preference='world-arcade-motion-v1',reduce=matchMedia('(prefers-reduced-motion: reduce)');
let opt=null;
function preferenceRead(){
 try{opt=localStorage.getItem(preference)}catch{}
 active=opt?opt==='on':!reduce.matches;
}
preferenceRead();
function measure(){
 if(!scene||!scene.clientWidth)return;
 width=scene.clientWidth;height=scene.clientHeight;
 low=width<720||navigator.hardwareConcurrency<=4||width*height>2800000;
 dpr=Math.max(.55,Math.min(devicePixelRatio||1,low?1.18:1.6,Math.sqrt(2030000/(width*height))));
 const cw=Math.round(width*dpr),ch=Math.round(height*dpr);
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch}
 const ratio=key==='trisolar'?3:key==='genesis'?4/3:1672/941;
 let h=height,w=width,px=.5,py=.5,stretch=false;
 if(isGallery){
   const im=scene.querySelector('img');
   const p=getComputedStyle(im).objectPosition.split(' ');px=parseFloat(p[0])/100;py=parseFloat(p[1])/100;
   w=im.clientWidth;h=im.clientHeight;
 }else if(key==='qinglan'){
   px=width/height<=.8?.73:.63;py=width/height<=.8?.5:.25;
 }else if(key==='canyon'){
   px=width<=height?.79:width/height<=1.2?.64:.61;
   if(width<=height){h*=.63;py=0;stretch=true}
 }else{
   px=width<=height?.77:width/height<=1.25?.62:width/height>=2.1?.50:.64;py=width/height>=2.1?.47:.5;
   if(width<=height){h*=.72;py=0;stretch=true}
 }
 const dw=stretch?h*ratio:Math.max(w,h*ratio),dh=dw/ratio;
 rect={x:(w-dw)*px,y:(h-dh)*py,w:dw,h:dh};
 const fade=h<height&&key!=='genesis'?'linear-gradient(#000 '+Math.round(h/height*65)+'%,transparent '+Math.round(h/height*100)+'%)':'none';
 canvas.style.webkitMaskImage=fade;canvas.style.maskImage=fade;
 dirty=false;
}
const toggle=$id('motionSwitch');
function display(){
 if(toggle){
   const msg=active?'暂停背景动效':'开启背景动效';
   toggle.setAttribute('aria-label',msg);toggle.title=msg;toggle.setAttribute('aria-pressed',String(active));
 }
 if(isGallery)stageRoot.parentElement.classList.toggle('still',!active);
}
function ready(){return showing&&!document.hidden&&scene&&!stageRoot.hidden&&(!isGallery||!$id('help')?.open)}
function paint(now){
 raf=0;
 if(!ready()){last=0;return}
 if(dirty)measure();
 if(!width||!rect)return;
 const interval=low?1000/31:key==='canyon'?1000/61:1000/48;
 if(active&&last&&now-last<interval-.45){raf=requestAnimationFrame(paint);return}
 const step=last?Math.min(.08,Math.max(0,(now-last)*.001)):0;
 if(active){seconds+=step;mx+=(tx-mx)*(1-Math.exp(-step*4.1));my+=(ty-my)*(1-Math.exp(-step*4.1))}
 last=now;
 ctx.setTransform(canvas.width/width,0,0,canvas.height/height,0,0);
 ctx.clearRect(0,0,width,height);
 ctx.save();
 try{
  if(key==='genesis'&&!species.naturalWidth){
    scene.classList.remove('has-art')
  }else{
    painter[key]({ctx,w:width,h:height,t:seconds,rect,low,mx,my,sun,species});
    if(!scene.classList.contains('has-art'))scene.classList.add('has-art');
  }
 }catch(error){
  console.warn('Scene background unavailable',key,error);
  scene.classList.remove('has-art');ctx.restore();ctx.clearRect(0,0,width,height);return
 }
 ctx.restore();
 if(isGallery){
  // The camera moves with the light sources, keeps the UI fixed, and tracks the pointer.
  const motion=key==='canyon'?1:.52;
  const x=motion*(mx*-.008+.005*Math.sin(seconds*1.31)),y=motion*(-my*.008+.006*Math.sin(seconds*1.53));
  const tilt=key==='canyon'?.48*Math.sin(1.42*seconds)+mx*.32:0;
  const zoom=1.028+motion*.006*Math.sin(seconds*.65);
  scene.style.transform='translate3d('+x*width+'px,'+y*height+'px,0) scale('+zoom+') rotate('+tilt+'deg)';
 }
 if(active)raf=requestAnimationFrame(paint);
}
function wake(){
 if(raf)cancelAnimationFrame(raf);raf=last=0;
 if(ready())raf=requestAnimationFrame(paint)
}
function resize(){dirty=true;wake()}
function bindScene(){
 let next=isGallery?stageRoot.querySelector('.scene.show'):stageRoot;if(!next)return;
 if(next!==scene){
   if(scene){scene.classList.remove('has-art');scene.style.transform=''}
   scene=next;key=isGallery?scene.dataset.id:fixed;
   if(key==='trisolar'&&!sun.getAttribute('src'))sun.src='./trisolar-sun.jpg';
   if(key==='genesis'&&!species.getAttribute('src'))species.src='./species.png';
   canvas.style.mixBlendMode=key==='canyon'||key==='trisolar'?'screen':'normal';
   if(isGallery)scene.append(canvas);else scene.prepend(canvas);
   ctx.clearRect(0,0,width,height);
   seconds=.126;mx=my=tx=ty=0;
 }
 resize()
}
if(toggle)toggle.onclick=()=>{
 active=!active;opt=active?'on':'off';
 try{localStorage.setItem(preference,opt)}catch{}
 display();wake()
};
sun.onload=species.onload=()=>{if(!active)wake()};
reduce.addEventListener?.('change',()=>{if(!opt){active=!reduce.matches;display();wake()}});
addEventListener('storage',e=>{if(e.key===preference){preferenceRead();display();wake()}});
addEventListener('pointermove',e=>{
 if(!active||!e.isPrimary||!ready())return;tx=2*e.clientX/innerWidth-1;ty=2*e.clientY/innerHeight-1
},{passive:true});
document.addEventListener('pointerleave',()=>{tx=ty=0},{passive:true});
addEventListener('resize',resize,{passive:true});
addEventListener('pagehide',()=>{showing=false;wake()});
addEventListener('pageshow',()=>{showing=true;preferenceRead();display();bindScene()});
document.addEventListener('visibilitychange',wake);
if(isGallery){
 document.addEventListener('arcade-world',bindScene);
 const helpEl=$id('help');if(helpEl)new MutationObserver(wake).observe(helpEl,{attributes:true,attributeFilter:['open']});
}else new MutationObserver(resize).observe(stageRoot,{attributes:true,attributeFilter:['hidden']});
if('ResizeObserver' in window)new ResizeObserver(resize).observe(stageRoot);
display();bindScene();

})();
