import * as T from 'three';
import {PI,TAU,sin,cos,min,max,sqrt,pow,abs,floor,vec,scene,camera,random,clamp,wrap,state,mix,smooth,impact,sound} from './engine.js';
import {paint,grid,mesh,mat,group,instances,noiseMap,unlit,box,rod,loft,orb,torus,disc,bake,glow,shade,motes} from './art.js';
import {person} from './people.js';

export function knight(parent,blade=0x5be7ff,crest=0xb84721,guard=true){
  const root=group(parent),body=group(root),man=person(body,{shirt:0x56545a,pants:0x36333c,helmet:0x3f4354,
    gloves:0x171622,shoes:0x131320,sleeve:true});
  const gold=mat(0xffb956,{metalness:.59,roughness:.43}),
    cloth=mat(crest,{side:T.DoubleSide}),iron=mat(0x828496,{metalness:.68,roughness:.34}),
    dark=mat(0x201c24,{metalness:.44}),edge=unlit(blade,{toneMapped:false}),hot=unlit(0xfaffff,{toneMapped:false});
  const helm=group(man.head);
  loft(helm,iron,[[-.069,.082,.107],[-.046,.137,.139],[.037,.159,.18],[.212,.163,.182],[.289,.13,.14],[.342,.067,.077],[.384,0]],11);
  loft(helm,dark,[[.053,.17,.19],[.123,.17,.19]],11);
  box(helm,gold,.021,.194,.035,0,.051,.18);
  for(const s of [-1,1]){
    box(helm,edge,.076,.011,.029,.054*s,.086,.173);
    const plate=loft(man.torso,iron,[[.298,.122,.114],[.34,.154,.135],[.413,.156,.154],[.496,.111,.135],[.536,0]],9,.212*s,0,0);
    plate.rotation.z=-s*.082;
    disc(man.torso,gold,.15,.021,.242*s,.361,0,10);
  }
  const feather=loft(helm,cloth,[[0,.03,.046],[.086,.053,.063,0,-.069],[.164,.036,.091,0,-.217],[.18,0,0,0,-.396]],8,0,.289,0);
  torus(man.torso,gold,.164,.022,0,.097,0,13).rotation.x=PI/2;
  const cape=mesh(body,grid(8,15,()=>[0,0,0]),cloth);cape.frustumCulled=false;
  const sword=group(body);
  loft(sword,edge,[[-.29,.033,.031],[-.146,.044,.038],[.19,.049,.043],[.268,.091,.032],[1.349,.058,.021],[1.63,0]],6);
  loft(sword,hot,[[.23,.032,.038],[1.334,.031,.023],[1.61,0]],6);
  rod(sword,gold,vec(-.245,.19,0),vec(.245,.19,0),.043);
  disc(sword,dark,.049,.327,0,-.004,0,9);
  orb(sword,gold,.064,.071,.061,0,-.193,0);
  const bladeLight=new T.PointLight(blade,8.2,5.9,1.66);sword.add(bladeLight);bladeLight.position.y=.79;
  const halo=glow(sword,blade,1.11,2.1,0,.91,0,.62);
  const shield=group(body);shield.visible=guard;
  if(guard){
    loft(shield,gold,[[-.673,0,0,0,0],[-.41,.284,.056],[-.24,.354,.086],[.265,.393,.088],[.44,.303,.071],[.553,.032,.034]],10);
    loft(shield,dark,[[-.59,.015,.013],[-.332,.272,.058],[.234,.346,.081],[.405,.267,.056],[.48,0,0]],10,0,0,.036);
    orb(shield,gold,.114,.132,.089,0,0,.119,11);
    for(const s of [-1,1])rod(shield,gold,vec(0,-.354,.147),vec(.244*s,.281,.124),.021);
  }
  const arc=mesh(root,grid(1,28,()=>[0,0,0]),unlit(0xffffff,{side:T.DoubleSide,color:0xffffff,
    transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false,
    map:paint(128,128,(c,w,h)=>{
      const g=c.createLinearGradient(0,0,w,0);
      g.addColorStop(0,'#00000000');g.addColorStop(.54,'#'+new T.Color(blade).getHexString()+'89');
      g.addColorStop(.73,'#ffffff');g.addColorStop(1,'#ffffff18');c.fillStyle=g;c.fillRect(0,0,w,h);
    })}),0,0,0,false);arc.frustumCulled=false;
  shade(root,2.96,2.3,0,.026,0,.82);
  function pose(t,{step=0,run=0,attack=0,roll=0,block=0,hurt=0,fall=0}={}){
    const duck=sin(roll*PI),stride=sin(step),swing=attack?(1-smooth(.6,1,attack))*smooth(0,.15,attack):0;
    body.rotation.x=roll*TAU+fall*1.41;
    const crouch=.23*block+.33*duck+.16*hurt+.12*run;
    const hip=.894-crouch+run*.056*abs(stride);
    body.position.y=hip*(1-cos(body.rotation.x))+.012+duck*.066;
    body.position.z=-hip*sin(body.rotation.x);
    const bladeHand=vec(-.42+.51*swing,.869+.31*swing-crouch,.22+.38*swing);
    const shieldHand=vec(.37-.21*block,1.002-crouch+.17*block,.212+.39*block);
    man.pose(vec(0,hip,0),.145+.39*run+duck*.76+.15*hurt,.14*swing-.06*stride*run,.36-.82*swing,s=>[
      vec(.2*s,.438-crouch*.62,.227+.164*s*stride*run+.23*duck),
      vec(.16*s,.091+.18*run*max(0,s*stride)+.22*duck,.155*s+.37*s*run*stride),
      vec(s*.379,1.045-crouch+.14*swing,.057-s*.171*run*stride),s<0?bladeHand:shieldHand
    ],-.34+.43*swing);
    shield.position.copy(shieldHand);shield.rotation.set(.16,.76-.73*block,-.14);
    sword.position.copy(bladeHand);sword.position.z+=.11;
    const f=smooth(.015,.61,attack);
    const a=attack?mix(-1.41,1.64,f):-.91;
    const dir=vec(sin(a),attack?.66-.87*f:.97,cos(a)).normalize();
    sword.quaternion.setFromUnitVectors(vec(0,1,0),dir);
    bladeLight.intensity=8+10*swing;halo.material.opacity=.48+.36*swing;
    arc.visible=attack>.065&&attack<1;
    if(arc.visible){
      arc.position.z=-duck*1.24;arc.rotation.x=duck*.34;
      const p=arc.geometry.attributes.position;
      for(let j=0;j<=28;j++){
        const w=j/28,b=a-(1-w)*min(2.68,f*4.2);
        for(let i=0;i<2;i++){
          const len=2.69-(1-i)*(.11+1.23*w);
          p.setXYZ(2*j+i,sin(b)*len,1.04+.54*cos(b)-.56*sin(b)+.216*i,cos(b)*len);
        }
      }
      p.needsUpdate=true;
      arc.material.opacity=1-smooth(.72,1,attack);
    }
    const p=cape.geometry.attributes.position;
    for(let i=0;i<=8;i++)for(let j=0;j<=15;j++){
      const u=i/8-.5,v=j/15;
      p.setXYZ(j*9+i,.04*sin(v*6+t*7)+u*(.43+.34*v),hip+.45-.89*v+.26*run*v+.057*v*sin(u*13+t*7),-.103-.35*v-.39*v*run+.05*sin(u*17+t*4));
    }
    p.needsUpdate=true;cape.geometry.computeVertexNormals();
    feather.rotation.x=.21*sin(t*7);
  }
  return {root,pose,sword,shield,body};
}

export function sparks(color=0xff9951,count=330){
  const fx=motes(scene,count,color,.19,{add:true,opacity:.94}),origins=[],r=random(804);
  function emit(at,power=1){
    for(let i=0;i<Math.round(71*power);i++){
      const a=r(0,TAU),v=r(1,8)*power;
      origins.push({p:at.clone(),t:r(.24,.74),v:vec(cos(a)*v,r(1,8)*power,sin(a)*v)});
    }
    if(origins.length>count)origins.splice(0,origins.length-count);
  }
  function tick(dt){
    for(let i=origins.length-1;i>=0;i--){
      const o=origins[i];o.t-=dt;
      if(o.t<=0){origins.splice(i,1);continue}
      o.v.y-=19*dt;o.p.addScaledVector(o.v,dt);
      if(o.p.y<.03){o.v.y*=-.42;o.p.y=.03}
    }
    fx.obj.visible=origins.length>0;
    fx.update((p,i)=>{
      const v=origins[i]?.p;if(v)p.setXYZ(i,v.x,v.y,v.z);else p.setXYZ(i,0,-12,0);
    });
  }
  return {emit,tick,clear(){origins.length=0;fx.obj.visible=false}};
}
