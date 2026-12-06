const { test }=require('node:test'), assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),ts=require('typescript');
const React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
function load(file,dependencies={}){const name=path.join(__dirname,'..',file),module={exports:{}};
 const code=ts.transpileModule(fs.readFileSync(name,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX,esModuleInterop:true}}).outputText;
 vm.runInNewContext(code,{module,exports:module.exports,require:n=>Object.hasOwn(dependencies,n)?dependencies[n]:require(n)},{filename:name});return module.exports;}
const helpers=load('src/lib/liveSession.ts');
const queue=extra=>({sessionStatus:'IN_PROGRESS',sessionType:'ONLINE',nowServing:4,patientsBeforeMe:2,delayMinutes:0,...extra});
const present=(q=queue(),status='BOOKED',state)=>helpers.patientsBeforePresentation(q,status,state);
test('uses server count instead of subtracting serving and own numbers',()=>assert.equal(present().label,'Patients before you: 2'));
test('true zero waits for doctor and never promises an immediate call',()=>{assert.match(present(queue({patientsBeforeMe:0})).detail,/Waiting for the doctor/);assert.doesNotMatch(present(queue({patientsBeforeMe:0})).detail,/You are next/);});
test('missing negative fractional and malformed counts never become zero',()=>{for(const count of [undefined,null,-1,1.5,'2',NaN])assert.match(present(queue({patientsBeforeMe:count})).label,/unavailable/);});
test('physical booked patient must check in; arrived patient can see count',()=>{assert.match(present(queue({sessionType:'PHYSICAL',patientsBeforeMe:null})).label,/Check in/);assert.equal(present(queue({sessionType:'PHYSICAL'}),'ARRIVED').label,'Patients before you: 2');});
test('own consultation has progress message',()=>assert.match(present(queue({patientsBeforeMe:0}),'IN_CONSULTATION').label,/consultation is in progress/));
test('terminal appointment and non-running sessions hide count',()=>{for(const status of ['COMPLETED','CANCELLED','NO_SHOW'])assert.equal(present(queue(),status),null);for(const sessionStatus of ['OPEN','SCHEDULED','COMPLETED','CANCELLED',undefined])assert.equal(present(queue({sessionStatus})),null);});
test('stale count retains server value and asks for confirmation',()=>{const view=present(queue(), 'BOOKED',{stale:true});assert.equal(view.label,'Last known patients before you: 2');assert.match(view.detail,/Reconnect or refresh/);});
test('syncing announces update without zeroing previous count',()=>{const view=present(queue(),'BOOKED',{syncing:true});assert.equal(view.label,'Patients before you: 2');assert.match(view.detail,/Updating/);});
let mode='connected',publicCalls=[];
const component=load('src/components/realtime/LiveQueueIndicator.tsx',{
 '@/lib/liveSession':helpers,'./RealtimeProvider':{useRealtime:()=>({status:mode})},
 './useLiveSession':{useLiveSession:id=>{publicCalls.push(id);return{snapshot:{status:'IN_PROGRESS',nowServing:1,delayMinutes:0},syncing:false,error:null,lastSyncedAt:1,refresh(){}};}},
 './ConnectionIndicator':{ConnectionIndicator:()=>React.createElement('span',null,'connection')},
 './realtime.module.css':new Proxy({}, {get:(_,key)=>key==='__esModule'?false:String(key)})
});
const props={sessionId:'session',appointmentNumber:8,appointmentStatus:'BOOKED'};
function render(extra={}){return renderToStaticMarkup(React.createElement(component.LiveQueueIndicator,{...props,...extra}));}
test('private snapshot uses one coherent serving/count and disables public read',()=>{mode='connected';publicCalls=[];const html=render({patientQueue:queue(),refreshState:{syncing:false,error:null,lastSyncedAt:1,refresh(){}}});assert.match(html,/Now Serving #4/);assert.match(html,/Patients before you: 2/);assert.deepEqual(publicCalls,[null]);});
test('network disconnect and REST failure independently mark count stale',()=>{for(const [status,error] of [['reconnecting',null],['connected','Refresh failed']]){mode=status;const html=render({patientQueue:queue(),refreshState:{syncing:false,error,lastSyncedAt:1,refresh(){}}});assert.match(html,/Last known patients before you: 2/);if(error)assert.match(html,/Retry queue refresh/);}mode='connected';});
test('legacy public-only component remains supported without private count',()=>{publicCalls=[];const html=render();assert.match(html,/Now Serving #1/);assert.doesNotMatch(html,/Patients before you/);assert.deepEqual(publicCalls,['session']);});
test('terminal cards do not render active count or request public tracking',()=>{publicCalls=[];const html=render({appointmentStatus:'COMPLETED',patientQueue:queue()});assert.match(html,/Visit completed/);assert.doesNotMatch(html,/Patients before you/);assert.deepEqual(publicCalls,[null]);});
