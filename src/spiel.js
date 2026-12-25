import * as T from 'three';
import {net,PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,finish,stats,$,setText,axes,held,tap,flash,impact,moment,view,sound,ambience,load,store,meter} from './engine.js';
import {group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb,torus,tube,noiseMap,span,loftGeo} from './art.js';
import {sandstone,grainMap} from './rock.js';

import {pair} from './waffentreu.js';
import {knight,sparks} from './knight.js';
const polar=(a,d,y=0)=>vec(sin(a)*d,y,cos(a)*d);
const r=random(319),range=11.6,palace=group(),monarch=group(),torso=group(monarch),helm=group(torso,0,5.94,0);
const hero=knight(scene,0xffd88f,0x552d6d,false),fx=sparks(0xffedb5);
const dark=mat(0x161926,{roughness:.71}),bronze=mat(0x98652d,{metalness:.61,roughness:.33}),gold=mat(0xe9a947,{metalness:.548,roughness:.497,emissive:0x532500,emissiveIntensity:.51});
const green=unlit(0x7affac,{toneMapped:false}),bell=group(monarch),wings=[],arms=[],portal=[],candles=[],signals=[];
const dust=motes(scene,576,0xffe6c1,.113,{opacity:.78,add:true}),seeds=Float32Array.from({length:576*4},()=>r());
const effects=['Grüne Linien','Flügelschnitt','Zwillingskreise','Federgitter'];
let light,rim,clapper,lantern,sideGlow,arc;
let life,skill,clock,locked,pattern,wound,transition,death,rounds,win,cycle;
const team=pair({
  hero,shield:false,hp:5,fields:['radius','az','hp','dodge','slash','stamina','pain','walk','steps','fall'],
  init:i=>({radius:6.7,az:.052+i*.67,hp:5,stamina:100,walk:0,steps:0,dodge:0,slash:0,pain:0,drain:0,fall:0}),
  about:'Zwei Klingen gegen einen König. Ihr bewegt euch unabhängig und verbraucht jeweils eigene Kraft. Fallen beide, beginnt der Kampf nach zwei Sekunden von vorn.',
  outcome:()=>'Die Glocke schweigt',
  summary:v=>'Ihr habt die zweite Krone besiegt. Versuch '+v[7]+' · '+Math.ceil(v[9]/60)+' Sekunden.',
  enemy:()=>[life,skill,clock,locked,wound,transition,death,rounds,win,cycle],
  validEnemy:([l,s,c])=>Number.isInteger(l)&&l>=0&&l<=12&&Number.isInteger(s)&&s>=0&&s<4&&Number.isInteger(c),
  resetEnemy(v){
    if(v[0]<life){sound(319,123,.213,.478,'triangle');impact(.16);fx.emit(polar(team.me.az,1.49,1.247),.92)}
    if(clock<0&&v[2]>=0)ringBell();
    if(clock<60&&v[2]>=60)sound(1268,95,.63,.54);
    [life,skill,clock,locked,wound,transition,death,rounds,win,cycle]=v;
  }
});
function sky(c,w,h){
  const g=c.createLinearGradient(0,0,0,h*.56);
  g.addColorStop(0,'#00000b');g.addColorStop(.68,'#090c20');g.addColorStop(1,'#3c3048');c.fillStyle=g;c.fillRect(0,0,w,h);
  for(let i=0;i<3200;i++){
    c.fillStyle=i%2?'#b8d5ff9f':'#e4faff73';
    c.beginPath();c.arc(r(0,w),r(0,260),r(.21,.76),0,TAU);c.fill();
  }
}
function stone(){
  return paint(1536,1536,(c,w,h)=>{
    c.fillStyle='#21202c';c.fillRect(0,0,w,h);c.translate(w/2,h/2);
    for(let i=0;i<17;i++){
      const n=(i+1)*5;
      for(let j=0;j<n;j++){
        const a=TAU*(j+i%2*.5)/n;
        c.fillStyle='hsl('+r(219,248)+' 9% '+r(27,39)+'%)';
        c.beginPath();c.arc(0,0,i*46+.68,a,a+TAU/n-.002);c.arc(0,0,i*46+45.1,a+TAU/n-.002,a,true);c.closePath();c.fill();
        c.strokeStyle='#b8a37f44';c.lineWidth=1.18;c.stroke();
      }
    }
    for(const rad of [166,203,376,396,561,594,698]){
      c.strokeStyle='#bda875';c.lineWidth=3.55;c.beginPath();c.arc(0,0,rad,0,TAU);c.stroke();
      for(let i=0;i<48;i++){
        c.rotate(TAU/48);
        c.strokeStyle='#b8a46cba';c.lineWidth=2;
        c.beginPath();c.moveTo(0,rad);c.lineTo(9,rad+11);c.lineTo(0,rad+22);c.lineTo(-9,rad+11);c.closePath();c.stroke();
      }
    }
    for(let i=0;i<11500;i++){
      c.fillStyle=i%3?'#1f162435':'#edd5c524';c.fillRect(r(-770,770),r(-770,770),r(.5,11),r(.5,4));
    }
  });
}
function hall(){
  light=world({top:'#0b0925',horizon:'#684251',skyPaint:sky,ground:'#63537d',ambient:'#c5d5ff',sun:[-48,69,-37],light:'#bbdcff',hemi:1.04,power:2.22,shadow:21,map:1536,exposure:1.28,density:.0133,fog:'#443549',reflect:.23,far:302});
  orb(scene,unlit(0xe2e9ff),4.8,4.8,4.8,29,53,-94,32);
  glow(scene,0x94b9ff,44,44,29,53,-87,.546);
  const map=stone(),floorMat=mat(0xb9b8cb,{map,bumpMap:map,bumpScale:.073,metalness:.244,roughness:.427});
  const disk=mesh(scene,new T.CircleGeometry(17.53,125),floorMat,0,-.021,0,false);disk.rotation.x=-PI/2;
  const rock=mat(0x393543),clay=mat(0x635767),wax=mat(0xead8a8),fire=unlit(0xffc254,{toneMapped:false});
  const red=unlit(0xffffff,{toneMapped:false}),rear=group();
  for(let i=0;i<20;i++){
    const a=TAU*i/20,loc=polar(a,15),g=group(palace,loc.x,0,loc.z);
    g.rotation.y=a;
    loft(g,clay,[[0,.96],[.58,.96],[.763,.728],[1.019,.72],[1.24,.575],[7.81,.49],[8.22,.643],[8.58,.81],[8.97,.94],[9.13,.77]],13);
    for(const y of [.53,.84,7.99,8.48])disc(g,bronze,y<1?.89:.767,.089,0,y,0,13);
    for(let j=0;j<7;j++){
      const x=TAU*j/7;
      rod(g,rock,polar(x,.549,1.19),polar(x,.493,7.92),.046,6);
    }
    const lintel=group(g,0,0,0);lintel.rotation.y=PI/20;
    box(lintel,rock,5.03,.96,1.641,2.38,8.99,0);
    box(lintel,bronze,4.99,.163,1.693,2.38,8.59,0);
    box(lintel,rock,4.921,3.8,1.08,2.38,1.89,.25);
    box(lintel,bronze,4.921,.168,1.275,2.38,3.81,.25);
    for(const z of [.459,1.29,2.107,2.92,3.73,4.55])box(lintel,clay,.079,3.62,.135,z,1.87,-.307);
    for(let k=0;k<5;k++)rod(lintel,dark,vec(.793+k*.79,3.69,.363),vec(.793+k*.79,8.35,.363),.045);
    torus(lintel,bronze,.697,.065,2.38,6.51,.19,16);
    for(const k of [-1,1]){
      const root=group(lintel,2.38+k*1.71,3.87,.05);
      disc(root,clay,.171,2.47,0,1.21,0,9);
      rod(root,clay,vec(0,2.34,0),vec(-1.73*k,4.629,0),.182);
    }
    const ray=group(rear,loc.x,0,loc.z);ray.rotation.y=a+PI/20;
    box(ray,red,4.065,4.89,.08,2.39,5.68,1.58,false);
    portal.push(glow(ray,0xff3527,9,13,2.38,4,-.16,.93));
    if(i%2===0)for(let j=0;j<3;j++){
      const x=.235*j-.25,y=r(.28,.822);
      disc(g,wax,.069,y,x,y*.5,-1.13,8);
      orb(g,fire,.049,.142,.054,x,y+.086,-1.13,8);
      candles.push(glow(g,0xff9621,1.728,2.73,x,y+.13,-1.13,.96));
    }
  }
  bake(palace);bake(rear);rim=rear.children.find(o=>o.isMesh)?.material;
  sideGlow=new T.PointLight(0xff442a,339,25);scene.add(sideGlow);
  sideGlow.position.set(-3,4,-5.61);
}

function king(){
  const fabric=mat(0x291e34,{side:T.DoubleSide}),ebony=mat(0x0d0e16,{side:T.DoubleSide,roughness:.97,metalness:.12});
  const body=group(torso);
  loft(body,dark,[[0,1.27,1.11],[.127,1.364,1.14],[1.32,.82,.657],[2.25,.586,.51],[3.56,.451,.328],[4.51,.624,.475],[4.95,.951,.47],[5.23,.843,.414],[5.42,.352,.22],[5.81,.244,.25]],16);
  for(let i=0;i<4;i++)disc(body,i%2?bronze:gold,.338+.032*i,.113,0,5.562-i*.122,0,15);
  for(let i=0;i<13;i++){
    const f=group(body);f.rotation.y=TAU*i/13;
    mesh(f,grid(7,8,(u,v)=>{
      const w=u-.5;
      return [w*(.298+.653*v),3.91-3.85*v+.21*abs(w)*v,.402+.938*v*v+.049*sin(u*TAU*1.7)];
    },true),i%2?ebony:fabric);
    rod(f,bronze,vec(0,.27,1.331),vec(0,1.96,.663),.033,6,.007);
  }
  for(const s of [-1,1]){
    for(let i=0;i<5;i++){
      const y=5.07-.163*i;
      tube(body,gold,[vec(0,y-.42,.469),vec(.34*s,y-.24,.477),vec(.681*s,y-.061,.319)],.036);
    }
    const collar=loft(body,gold,[[-.38,.183,.21],[-.15,.496,.367],[.147,.428,.369],[.31,.418,.263],[.72,.067,.067],[.88,0]],9,.933*s,5.092,0);
    collar.rotation.z=-s*.69;
    const wing=group(torso,s*.68,4.59,-.34);
    const joints=[vec(),vec(.91*s,.467,-.38),vec(2.84*s,2.41,-.97),vec(4.41*s,2.84,-1.23),vec(6.11*s,2.09,-1.376)];
    tube(wing,ebony,joints,.195,9,15);
    for(let k=0;k<3;k++){
      for(let j=0;j<20;j++){
        const a=j/19;
        const x=(.13+a*4.57)*s,y=.09+2.67*sin(a*1.948);
        const length=(2.49-.74*k)*(.85+.41*a)+r(-.31,.31);
        const feather=grid(6,12,(u,v)=>{
          const w=(u-.5)*sin(v*PI)**.54;
          return [x+s*(v*length*(a*.62+.43)+w*.84),y-v*length*(1.63-.48*a)-k*.061+w*.47,-a*1.14-.088*v+cos(u*PI*2)*.034+.173*k+.68*v*v];
        },s<0);
        mesh(wing,feather,j%4?ebony:mat(0x29233b,{side:T.DoubleSide}));
      }
    }
    bake(wing);wings.push({wing,s});
    const upper=loft(torso,ebony,[[-.62,.092],[-.43,.198],[.02,.261],[.34,.213],[.55,.085]],9);
    const lower=loft(torso,bronze,[[-.56,.139],[-.46,.221],[.17,.142],[.55,.133]],10);
    const hand=group(torso);
    orb(hand,dark,.161,.267,.132);
    for(let k=0;k<4;k++){
      const x=(k-1.5)*.084;
      tube(hand,gold,[vec(x,-.098,.023),vec(x,-.41,.054),vec(x-.014,-.512,.148)],.036);
    }
    bake(hand);arms.push({s,upper,lower,hand});
    const cheek=loft(helm,gold,[[-.559,.013,.047,0,.224],[-.279,.229,.143,0,.21],[-.114,.236,.127,0,.295],[.19,.237,.136,0,.287],[.286,.177,.084,0,.167]],11,s*.159,0,.076);
    cheek.rotation.z=-.249*s;
    const eye=orb(helm,dark,.168,.061,.084,.173*s,.053,.492);eye.rotation.z=.23*s;
    orb(helm,green,.116,.019,.016,.166*s,.043,.571).rotation.z=.278*s;
  }
  loft(helm,ebony,[[-.521,.178,.193],[-.187,.381,.36],[.16,.428,.395],[.447,.323],[.584,0]],14);
  loft(helm,bronze,[[-.38,.012,.014],[.092,.069,.081],[.393,.116,.076],[.524,0]],6,0,0,.496);
  for(let i=0;i<9;i++){
    const a=TAU*i/9;
    const spike=loft(helm,i%2?bronze:gold,[[0,.121],[.219,.15],[.59,.052],[i===0?1.06:.86,0]],7,.356*sin(a),.25,.356*cos(a));
    spike.rotation.set(cos(a)*.161,0,-sin(a)*.162);
  }
  bake(helm);bake(body);
  const jade=mat(0x1d6855,{metalness:.363,roughness:.292,emissive:0x0abba1,emissiveIntensity:.39,side:T.DoubleSide});
  loft(bell,jade,[[0,1.242],[.084,1.26],[.243,1.252],[.392,1.046],[.817,.836],[1.427,.746],[1.656,.608],[1.854,.216],[1.902,0]],32);
  for(const [a,y] of [[1.239,.057],[1.258,.229],[.904,.719],[.793,1.167],[.645,1.616]]){
    torus(bell,green,a,.038,0,y,0,33).rotation.x=PI/2;
  }
  for(let i=0;i<12;i++){
    const w=group(bell);w.rotation.y=TAU*i/12;
    rod(w,gold,vec(.013,.401,1.051),vec(.174,1.288,.753),.043);
    rod(w,gold,vec(.013,.401,1.051),vec(-.163,1.288,.753),.031);
    orb(w,green,.052,.096,.043,.11,.876,.849,7);
  }
  torus(bell,gold,.292,.061,0,2.043,0,18);
  bake(bell);
  clapper=group(bell);
  disc(clapper,bronze,.071,.88,0,.157,0,10);orb(clapper,gold,.163,.228,.167,0,-.249,0);
  glow(bell,0x24ffad,5.77,5.1,0,.93,.49,.59);
  lantern=new T.PointLight(0x24ff9b,62,11);bell.add(lantern);lantern.position.y=.069;
}

function warnings(){
  const map=paint(64,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,w,0);
    for(const [k,v] of [[0,'00'],[.21,'42'],[.41,'cb'],[.5,'ff'],[.63,'b8'],[.83,'33'],[1,'00']])g.addColorStop(k,'#ffffff'+v);
    c.fillStyle=g;c.fillRect(0,0,w,h);
  },false);
  for(let mode=0;mode<4;mode++){
    const root=group(),paint=group(root),fall=group(root),veil=unlit(0x43ff83,{transparent:true,side:T.DoubleSide,depthWrite:false,blending:T.AdditiveBlending,map});
    const edge=unlit(0xb9ffd3,{toneMapped:false});
    if(mode===0||mode===3){
      const size=mode===0?8:5;
      for(let i=0;i<size;i++){
        const w=group(paint),v=group(fall);
        if(mode===0)w.rotation.y=v.rotation.y=i*TAU/8;
        else w.position.x=v.position.x=(i-2)*3.11;
        const length=mode===0?13:26,mid=mode===0?6.5:0;
        box(w,edge,.077,.014,length,0,.048,mid,false);
        for(const s of [-1,1])box(w,green,.029,.015,length,s*.487,.039,mid,false);
        const burn=mesh(w,new T.PlaneGeometry(1.47,length),veil,0,.03,mid,false);burn.rotation.x=-PI/2;
        const light=veil.clone();
        light.opacity=.39;light.side=T.FrontSide;
        for(let l=0;l<length;l++){
          const ray=mesh(v,new T.CylinderGeometry(.044,.213,16.51,7,1,true),light,0,8.25,mid-length/2+l+.5,false);
          ray.renderOrder=3;
        }
      }
    }else{
      for(const rad of mode===1?[5.47]:[3.1,8.4]){
        for(const off of [-.54,0,.54]){
          torus(paint,off?green:edge,rad+off,.033,0,.056,0,66).rotation.x=PI/2;
        }
        const ring=mesh(fall,new T.CylinderGeometry(rad,rad,17,84,1,true),veil,0,8.5,0,false);
        if(mode===1){ring.scale.y=.092;ring.position.y=.79}
      }
    }
    if(mode===1){
      mesh(paint,new T.RingGeometry(1.31,5.46,66),unlit(0x33f495,{transparent:true,opacity:.197,depthWrite:false}),0,.043,0,false).rotation.x=-PI/2;
    }
    signals.push({root,paint,fall,veil});
  }
  arc=mesh(monarch,grid(1,63,(u,v)=>polar(TAU*v,1.31+u*4.27,1.18+u*.48).toArray()),unlit(0x35faa9,{transparent:true,opacity:.67,side:T.DoubleSide,depthWrite:false}),0,0,0,false);
}
function setup(){
  $('#hud').innerHTML=`<div class="topline">Glockenkönig <b id="stage"></b></div><div class="meter"><i id="lord"></i></div>
    <div class="topline small">Leben <b id="hearts"></b></div><div class="meter small"><i id="heart"></i></div>
    <div class="topline small">Kraft <b id="charge"></b></div><div class="meter small"><i id="ether"></i></div>
    <div id="chant" role="status"></div>`;
  hall();king();warnings();
}
function reset(){
  team.reset();life=12;clock=-68;
  skill=locked=pattern=wound=transition=death=win=cycle=0;
  fx.clear();rounds=1;
}
function ringBell(){
  moment('glocke',1.394);
  sound(162,158,2.1,.42,'sine');sound(399,393,1.73,.19,'sine');sound(867,825,.833,.14,'sine');sound(3737,210,.08,.23);
}
function danger(az,radius){
  const angle=az-locked;
  switch(skill){
    case 0:return abs(sin(wrap(angle+PI/8,PI/4)-PI/8))*radius<.563;
    case 1:return radius<5.46;
    case 2:return min(abs(radius-3.1),abs(radius-8.4))<.612;
    case 3:{
      const u=sin(angle)*radius;
      return abs(u-clamp(round(u/3.11),-2,2)*3.11)<.563;
    }
  }
}
function enemy(){
  impact(.21);sound(1268,95,.63,.54);sound(101,35,.76,.38,'sine');
  for(const p of team.all){
    if(!p.hp||!danger(p.az,p.radius)||p.dodge>1&&p.dodge<=32)continue;
    p.hp--;p.pain=24;
    impact(.48);fx.emit(polar(p.az,p.radius,1));sound(380,94,.37,.45,'triangle');
  }
  if(!team.alive()){death=1;sound(214,49,1.66,.25,'sine')}
}
function strike({radius,az}){
  sound(1881,103,.328,.39);
  if(radius>3.32)return;
  life--;wound=16;impact(.179);fx.emit(polar(az,1.49,1.247),.92);sound(319,123,.213,.478,'triangle');
  if(life===6){transition=57;pattern=0;sound(863,49,1.26,.53,'sine')}
  if(!life){win=1;for(const p of team.all)p.slash=p.walk=0;impact(.46);sound(732,52,1.7,.67,'triangle')}
}
function tick(dt,t){
  fx.tick(dt);cycle++;
  if(death){
    if(++death>120){
      const n=rounds+1;reset();rounds=n;
    }
    return;
  }
  if(win){
    if(++win>110)finish(true,'Stille','„Nun schweigt auch mein Name.“','Der König ist gefallen. Versuch '+rounds+'   ·   '+Math.ceil(cycle/60)+' Sekunden');
    return;
  }
  if(cycle===1)sound(242,89,1.51,.167,'sine');
  if(wound)wound--;if(transition)transition--;
  for(const [i,p] of team.all.entries()){
    if(!p.hp){p.fall=min(p.fall+1,53);continue}
    if(p.pain)p.pain--;
    if(p.drain>0)p.drain--;else p.stamina=min(100,p.stamina+dt*26.8);
    if(p.slash&&++p.slash>32)p.slash=0;
    if(p.dodge&&++p.dodge>38)p.dodge=0;
    const a=team.moves(i);
    if(a.roll&&p.stamina>=13&&!p.pain&&!p.dodge){
      p.stamina-=13;p.dodge=1;p.drain=22;p.slash=0;sound(629,113,.39,.33);
      p.dodgeDir=hypot(a.x,a.y)>.2?a:{x:1,y:0};
    }
    const motion=p.dodge?p.dodgeDir:a,rate=p.dodge?6.55:4.39;
    const k=rate*dt/max(1,hypot(motion.x,motion.y));
    p.az+=motion.x*k/p.radius;p.radius=clamp(p.radius-motion.y*k+(p.pain?dt*1.41:0),2.16,range);
    p.walk=damp(p.walk,min(1,hypot(a.x,a.y)),9,dt);p.steps+=dt*p.walk*10.4;
    if(a.cut&&!p.slash&&!p.pain&&!p.dodge&&p.stamina>=21){
      p.slash=1;p.drain=29;p.stamina-=21;
    }
    if(p.slash===10)strike(p);
    if(!life)return;
  }
  clock++;
  if(clock===0){locked=team.target(skill).az;ringBell()}
  if(clock===60)enemy();
  if(clock>=102){
    skill=life>6?(skill+1)%2:[2,3,0,1][pattern++%4];
    clock=life>6?-52:-24;
  }
  ambience(352+47*sin(t),.17,life>6?47:69,.058);
}

function pose(t){
  const crown=life<=6,fall=smooth(0,81,win);
  const flash=smooth(0,12,clock)*smooth(95,65,clock);
  const beam=smooth(57,61,clock)*smooth(92,68,clock);
  const pulse=sin(flash*1.72),hit=wound/16;
  const red=0xe32619,emerald=0x15df6b;
  monarch.rotation.y=team.target(skill).az+.041*sin(t*1.94);
  monarch.position.y=-fall*1.092;
  torso.rotation.set(-.102*hit+.488*fall,0,.043*sin(1.54*t));
  torso.position.y=.069*sin(2*t);helm.rotation.x=.237-.14*hit;
  const q=life<=6?emerald:red;
  const dim=1-.61*fall;
  for(const a of portal)a.material.opacity=.93*dim;
  rim.color.setHex(q).multiplyScalar(dim);sideGlow.color.setHex(q);sideGlow.intensity=(1-fall*.84)*(life>6?249:293);
  for(const a of portal)a.material.color.setHex(q);
  light.air.color.setHex(crown?0x96ffd0:0xc9cdff);
  light.sunlight.color.setHex(crown?0x81ffb0:0xc7d4ff);
  scene.fog.color.setHex(crown?0x195342:0x493849);
  for(const [j,c] of candles.entries())c.material.opacity=.763+.137*sin(11*t+j*28);
  bell.position.y=7.42+.123*sin(t*1.32)+.41*pulse-fall*3.37;
  bell.rotation.set(fall*.91,.72*t+.049*max(0,clock),.158*pulse*sin(clock*.33));
  clapper.rotation.z=.86*pulse*sin(clock*.33+.48);
  lantern.intensity=(76+141*pulse+261*beam)*dim;
  for(const {wing,s} of wings){
    wing.rotation.y=s*(.157*sin(1.39*t)+.297*flash+(skill===1?1.67*beam:0)+.62*fall);
    wing.rotation.z=s*(-.105+.071*sin(t*1.73)+.325*flash-.57*fall);
  }
  for(const {s,upper,lower,hand} of arms){
    const shoulder=vec(s*.866,4.95,0),elbow=vec(s*(1.294+.676*flash),3.619+1.52*flash,.409);
    const wrist=vec(s*(1.053+1.65*flash),2.52+3.173*flash,.91+.831*beam);
    hand.position.copy(wrist);hand.rotation.z=s*flash*1.53;
    span(upper,shoulder,elbow,1.116);span(lower,elbow,wrist,1.18);
  }
  for(let i=0;i<signals.length;i++){
    const {root,paint,fall,veil}=signals[i];
    root.visible=!win&&!death&&i===skill&&clock>=0&&clock<89;
    root.rotation.y=locked;
    const spread=.022+.978*smooth(0,24,clock);
    if(i===0)paint.scale.set(spread,1,spread);
    if(i===3)paint.scale.z=spread;
    fall.visible=clock>=57;
    fall.position.y=skill===1?0:16*(1-smooth(57,60,clock));
    veil.opacity=.241+.174*sin(t*10)**2+beam*.37;
  }
  arc.visible=skill===1&&clock>=60&&clock<=84&&!death&&!win;
  arc.material.opacity=beam*.64;
}
function draw(dt,t){
  for(const {mesh,az,radius,steps,walk,dodge,slash,pain,fall} of team.all){
    mesh.root.position.copy(polar(az,radius));mesh.root.rotation.y=az+PI;
    mesh.pose(t,{step:steps,run:walk,roll:clamp(dodge/34),attack:slash/32,hurt:pain/24,fall:smooth(0,53,fall+death)});
  }
  const {az,radius,walk,steps,dodge,hp,stamina}=team.me;
  if(net.guest){fx.tick(dt);ambience(352+47*sin(t),.17,life>6?47:69,.058)}
  pose(t);dust.update((p,i)=>{
    const a=4*i,v=seeds[a]*TAU,d=seeds[a+1]*14;
    p.setXYZ(i,d*sin(v)+sin(t+i)*.37,10*wrap(seeds[a+2]+t*(.07+.06*seeds[a+3]),1),d*cos(v));
  });
  const title=state.phase==='intro'&&camera.aspect>1;
  const eye=polar(az+(title?.38:.073),min(13.13,radius+7.82+(camera.aspect<1?2.36:0)),2.56+walk*.18-1.11*smooth(8,11.6,radius));
  const look=polar(az,radius*.14,3.719-1.42*smooth(0,91,win));
  if(win){look.x-=1.4*cos(az);look.z+=1.4*sin(az);}
  if(title)look.x-=2.94;
  view(eye,look,65.11+walk*3.14+2.42*!!dodge+(camera.aspect<1?6:0),dt,10,.014*sin(steps)*walk);
  meter('#lord',life/12);meter('#heart',hp/5);meter('#ether',stamina/100);
  setText('#hearts',hp+' / 5');setText('#charge',floor(stamina));
  setText('#stage',life>6?'I':'II');
  const shout=death?'Gefallen  ·  '+Math.ceil((121-death)/60):win?'':cycle<68?'„Die Glocke kennt deinen Namen.“':
    transition?'Die zweite Krone':clock<0?'':effects[skill];
  setText('#chant',shout);
  $('#chant').dataset.cue=death?'fall':win?'win':clock<0?'wait':clock<60?'sound':'strike';
}
run({duo:team.duo,id:'glockenkoenig',title:'Glocken\nkönig',over:'Halle der stillen Krone',start:'Zum Duell',
  text:'Wenn die grüne Glocke schlägt, bleibt dir eine Sekunde, um dem Licht auszuweichen.',
  aside:'Komm für einen Hieb nah heran. Jeder Hieb kostet 21 Kraft, jede Rolle 13.',
  keys:'WASD   Gehen      J oder Klick   Hieb      ␣   Rolle',
  phone:'Links bewegen, rechts mit Hieb oder Rolle angreifen und ausweichen.',
  actions:[['KeyJ','Hieb','J'],['Space','Rolle','␣']],mouseKey:'KeyJ',mouseAxis:true,
  hintDuration:3.72,victory:'Die Glocke schweigt',setup,reset,tick,draw});
