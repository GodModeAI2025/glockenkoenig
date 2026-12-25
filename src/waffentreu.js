// Zwei eigenständige Ritter. Der Gastgeber rechnet Treffer und Zeitfenster einmal für beide.
import {net,state,axes,tap,held,abs,scene} from './engine.js';
import {knight} from './knight.js';

export function pair({hero,shield,fields,hp,enemy,resetEnemy,validEnemy,init,about,summary,outcome}){
  let second,players=[],incoming=[0,0,0,0,0],previous='',fresh=0;
  function reset(){
    previous='';fresh=0;incoming.fill(0);
    if(net.active&&!second)second=knight(scene,shield?0xffde87:0x9df6ff,shield?0x2666aa:0x234f69,shield);
    if(second)second.root.visible=net.active;
    players=[{mesh:hero,...init(0)}];
    if(net.active)players.push({mesh:second,...init(1)});
  }
  function command(){
    const a=axes(),keys=shield?['KeyJ','KeyE']:['KeyJ','KeyF'];
    return [a.x,a.y,+tap('Space','ShiftLeft'),+(held(...keys)||tap(...keys)),+(shield&&held('KeyK','KeyF'))];
  }
  function moves(index){
    const c=index?(state.frame-fresh>24?[0,0,0,0,0]:incoming.slice()):command();
    if(index)incoming[2]=0;
    return {x:c[0],y:c[1],roll:c[2],cut:c[3],block:c[4]};
  }
  function capture(){
    const fieldsPerPlayer=players.flatMap(p=>fields.map(k=>p[k]));
    return [...enemy(),...fieldsPerPlayer].map(x=>Math.round(x*10000)/10000);
  }
  function valid(a){
    const n=enemy().length;
    return a.length===n+fields.length*2&&a.every(v=>abs(v)<1e6)&&validEnemy(a)
      &&[n,n+fields.length].every(i=>a[i]>0&&a[i]<16&&a[i+2]>=0&&a[i+2]<=hp);
  }
  function apply(a){
    let i=enemy().length;resetEnemy(a);
    for(const p of players)for(const key of fields)p[key]=a[i++];
  }
  const duo={
    shared:true,about,summary,outcome,
    badge(){
      const friend=players[1-net.seat];
      return friend?'Team · '+(friend.hp>0?friend.hp+' / '+hp+' Leben':'gefallen'):'Team';
    },
    control(){
      const input=command(),key=input.join(',');
      if(key!==previous||state.frame%9===0){net.send(input);previous=key}
    },
    sync(){if(net.host&&state.frame%2===0)net.send(capture())},
    read:capture,acceptEnd:valid,final:(_,v)=>apply(v),
    accept:v=>net.guest?valid(v):v.length===5&&abs(v[0])<=1&&abs(v[1])<=1&&v.slice(2).every(x=>x===0||x===1),
    receive(v){
      if(net.host){
        // Eine kurze Rolle bleibt bis zum nächsten Simulationsschritt vorgemerkt.
        const roll=incoming[2]||v[2];
        incoming=v.slice();incoming[2]=roll;fresh=state.frame;
      }else apply(v);
    }
  };
  return {reset,moves,duo,get all(){return players},get me(){return players[net.seat]},alive:()=>players.some(p=>p.hp>0),
    target:i=>players[i%players.length].hp>0?players[i%players.length]:players.find(p=>p.hp>0)||players[0]};
}
