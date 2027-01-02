// BREAKWATER private races. Vercel's Node runtime owns the HTTP listener.
// The host simulates the world. This service pairs two seats and forwards
// only game packets. No user accounts, room listings or saved match data.
import {createServer} from 'node:http';
import {createHash,randomBytes} from 'node:crypto';
import {WebSocketServer} from 'ws';
import {Redis} from 'ioredis';

const protocol=9,frameBytes=2328,ttl=36;
const address=process.env.REDIS_URL||process.env.KV_URL;
const namespace='bw9:'+(process.env.VERCEL_PROJECT_ID||'racing')+':'+(process.env.VERCEL_ENV||'local')+':';
const seats=new Map(),holds=new Map();
const server=createServer((req,res)=>{
  res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});
  res.end(JSON.stringify({service:'breakwater',protocol,sharedRooms:!!address}))
});
const wss=new WebSocketServer({server,maxPayload:8500,perMessageDeflate:false,verifyClient({origin,req}){
  try{
    const u=new URL(origin);
    return ['https:','http:'].includes(u.protocol)&&u.host===req.headers.host&&
      req.url.split('?')[0].replace(/\/$/,'')==='/api/race'
  }catch{return false}
}});

// Redis is optional for a single worker. When configured, renew a short
// lease on each seat and use Pub/Sub only when the other seat is remote.
// A replacement connection can claim the same ticket but cannot release
// or renew a newer connection's lease.
let pub,sub;
function shared(){
  if(pub)return;
  const options={connectTimeout:4000,commandTimeout:5000,maxRetriesPerRequest:1};
  pub=new Redis(address,options);sub=pub.duplicate();
  const interrupted=()=>{
    for(const s of seats.values())s.ws.terminate()
  };
  for(const db of [pub,sub]){
    db.on('error',()=>{});db.on('close',interrupted)
  }
  sub.on('messageBuffer',(key,data)=>{
    const s=seats.get(key.toString());
    if(!s||!s.live||data.length<49||data.length>8700)return;
    receive(s,String.fromCharCode(data[0]),data.toString('ascii',1,33),data.toString('ascii',33,49),data.subarray(49))
  });
  server.once('close',()=>{sub.disconnect();pub.disconnect()})
}
const leaseScript=[
  'local prev=redis.call("GET",KEYS[1])',
  'if ARGV[1]=="take" then',
  ' if prev and string.sub(prev,1,32)~=string.sub(ARGV[2],1,32) then return 0 end',
  'elseif prev~=ARGV[2] then return 0 end',
  'if ARGV[1]=="drop" then return redis.call("DEL",KEYS[1]) end',
  'return redis.call("SET",KEYS[1],ARGV[2],"EX",ARGV[3])'
].join('\n');
function lease(s,action){
  return pub.eval(leaseScript,1,s.key,action,s.tag+s.nonce,ttl)
}
function send(s,p){
  if(s.ws.readyState===1)s.ws.send(JSON.stringify(p))
}
function reject(s,reason){
  send(s,{op:'error',reason});s.ws.close(1008)
}
function route(s,kind,data=Buffer.alloc(0)){
  const other=seats.get(s.to);
  if(other?.live){
    receive(other,kind,s.tag,s.nonce,data);return
  }
  if(pub){
    const packet=Buffer.concat([Buffer.from(kind+s.tag+s.nonce),data]);
    pub.publish(s.to,packet).catch(()=>s.ws.terminate())
  }
}
function receive(s,kind,tag,nonce,data){
  if(!s.live||s.ws.readyState!==1)return;
  if(kind==='?'||kind==='!'){
    if(s.peer&&s.peer!==tag)return;
    if(s.link!==nonce){
      s.peer=tag;s.link=nonce;
      send(s,{op:'pair',peer:tag})
    }
    if(kind==='?')route(s,'!');
    return
  }
  if(s.peer!==tag||s.link!==nonce)return;
  if(kind==='-'||kind==='x'){
    s.link=null;
    send(s,{op:kind==='x'?'left':'pause'});
    if(kind==='x'){s.leaving=true;s.ws.close(1000)}
    return
  }
  if(kind!=='b'&&kind!=='t')return;
  if(s.ws.bufferedAmount>262144)return s.ws.terminate();
  s.ws.send(data,{binary:kind==='b'})
}
async function enter(s,m){
  if(!m||m.op!=='enter'||!['host','join'].includes(m.side)||typeof m.room!=='string'||
     !/^[A-HJ-NP-Z2-9]{10}$/.test(m.room)||typeof m.token!=='string'||!/^[A-HJ-NP-Z2-9]{28}$/.test(m.token))return reject(s,'invalid');
  if(m.v!==protocol)return reject(s,'version');
  const base=namespace+m.room+':';
  s.host=m.side==='host';s.key=base+m.side;s.to=base+(s.host?'join':'host');
  s.tag=createHash('sha256').update(m.token).digest('hex').slice(0,32);
  s.nonce=randomBytes(8).toString('hex');
  const prior=seats.get(s.key),held=holds.get(s.key);
  if((prior&&prior.tag!==s.tag)||(held&&held!==s.tag))return reject(s,'busy');
  if(prior)prior.ws.terminate();
  seats.set(s.key,s);
  if(address){
    shared();
    if(!await lease(s,'take'))return reject(s,'busy');
    if(s.ws.readyState!==1||seats.get(s.key)!==s)return;
    await sub.subscribe(s.key)
  }
  if(s.ws.readyState!==1||seats.get(s.key)!==s)return;
  s.live=true;s.alive=true;
  send(s,{op:'waiting',sparse:1});route(s,'?');
  clearTimeout(s.guard);
  s.pulse=setInterval(()=>{
    if(!s.alive)return s.ws.terminate();
    s.alive=false;s.ws.ping();send(s,{op:'tick'});
    if(!s.link)route(s,'?');
    if(pub&&++s.renew%3===0)lease(s,'renew').then(ok=>{if(!ok)s.ws.terminate()}).catch(()=>s.ws.terminate())
  },4000);
  // Rotate before Hobby's five-minute execution limit. Explicit leave is
  // separate from this close so both tabs can reattach to the same race.
  s.guard=setTimeout(()=>s.ws.close(1012),270000)
}
function dispose(s){
  clearInterval(s.pulse);clearTimeout(s.guard);
  if(!s.key||seats.get(s.key)!==s)return;
  seats.delete(s.key);
  if(s.live&&s.link)route(s,s.leaving?'x':'-');
  s.live=false;
  if(pub){
    sub.unsubscribe(s.key).catch(()=>{});
    if(s.leaving)lease(s,'drop').catch(()=>{})
  }else if(!s.leaving&&s.peer){
    holds.set(s.key,s.tag);
    setTimeout(()=>{if(holds.get(s.key)===s.tag)holds.delete(s.key)},20000).unref()
  }
}
const commands={host:new Set(['hello','cars','ready','go','again','next']),join:new Set(['hello','pick','ready','again'])};
function allowed(s,m){
  if(!Array.isArray(m))return false;
  if(m[0]==='ack')return m.length===2&&Number.isSafeInteger(m[1])&&m[1]>0;
  if(m[0]==='seq')return m.length===3&&Number.isSafeInteger(m[1])&&m[1]>0&&
    Array.isArray(m[2])&&commands[s.host?'host':'join'].has(m[2][0]);
  return m[0]==='ping'||(s.host?m[0]==='events':m[0]==='input')
}
wss.on('connection',ws=>{
  const s={ws,renew:0,start:Date.now(),packets:0,bytes:0};
  s.guard=setTimeout(()=>ws.terminate(),8000);
  ws.on('error',()=>ws.terminate());
  ws.on('close',()=>dispose(s));
  ws.on('pong',()=>{s.alive=true});
  ws.on('message',(data,binary)=>{
    if(ws.readyState!==1)return;
    const t=Date.now();
    if(t-s.start>=1000){s.start=t;s.packets=0;s.bytes=0}
    if(++s.packets>220||(s.bytes+=data.length)>250000)return reject(s,'invalid');
    let m;
    if(!binary){try{m=JSON.parse(data.toString())}catch{return reject(s,'invalid')}}
    if(!s.entered){
      s.entered=true;
      enter(s,m).catch(()=>reject(s,'unavailable'));return
    }
    if(!binary&&m?.op==='leave'){s.leaving=true;ws.close(1000);return}
    if(!s.live)return reject(s,'invalid');
    if(!s.link)return;
    if(binary){
      const full=data.length===frameBytes;
      const sparse=data.length>=76&&data.length<frameBytes&&data.length%4===0&&
        data[0]===66&&data[1]===87&&data[2]===1;
      if(!s.host||(!full&&!sparse))return reject(s,'invalid')
    }else if(!allowed(s,m))return reject(s,'invalid');
    route(s,binary?'b':'t',data)
  })
});
export default server;
