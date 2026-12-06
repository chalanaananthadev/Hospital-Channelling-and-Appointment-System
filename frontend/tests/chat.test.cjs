const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),ts=require('typescript');
require.extensions['.ts']=(module,filename)=>module._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{
  compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}
}).outputText,filename);
const {ChatStore,readChatHistory,readChatMessage,readChatState,readChatError,mergeChatMessages}=require('../src/lib/chat.ts');
const A='11111111-1111-1111-1111-111111111111',B='22222222-2222-2222-2222-222222222222',C='33333333-3333-3333-3333-333333333333',D='44444444-4444-4444-4444-444444444444';
const flush=async()=>{await new Promise(setImmediate);await new Promise(setImmediate);};
const message=(id=C,changes={})=>({id,appointmentId:B,senderId:A,senderName:'Test patient',body:'Hello',createdAt:'2026-12-04T12:00:00Z',clientId:null,...changes});
const page=(changes={})=>({appointmentId:B,sessionId:C,appointmentNumber:1,doctorName:'Test doctor',patientName:'Test patient',status:'IN_CONSULTATION',readOnly:false,messages:[],hasMore:false,nextCursor:null,...changes});
function fixture(t,options={}) {
 const f={states:[],published:[],page:page(),loads:[]};
 f.store=new ChatStore({load:async(id,cursor,signal)=>{f.loads.push({id,cursor,signal});return f.page;},
  publish:(destination,payload)=>{f.published.push({destination,payload});return true;},newId:()=>D,changed:s=>f.states.push(s),...options});
 Object.defineProperty(f,'state',{get:()=>f.states.at(-1)});
 t.after(()=>f.store.setResource(null,null));return f;
}
async function open(f){f.store.setResource(A,B);f.store.setConnected(true);await flush();}
test('chat validators reject malformed, oversized and cross-appointment data',()=>{
 assert.ok(readChatMessage(message()));assert.ok(readChatHistory(page()));
 for(const change of [{body:'x'.repeat(1001)},{senderId:'bad'},{createdAt:'bad'},{clientId:'bad'}]) assert.equal(readChatMessage(message(C,change)),null);
 assert.equal(readChatHistory(page({messages:[message(),message()]})),null);
 assert.equal(readChatHistory(page({messages:[message(C,{appointmentId:C})]})),null);
 assert.equal(readChatHistory(page({hasMore:true,nextCursor:null})),null);
 assert.ok(readChatState({appointmentId:B,kind:'REFRESH',senderId:null,typing:false}));
 assert.equal(readChatState({appointmentId:B,kind:'TYPING',senderId:null,typing:true}),null);
 assert.ok(readChatError({appointmentId:B,clientId:D,message:'Closed'}));
});
test('history and duplicate live messages merge by server ID in stable order',()=>{
 const rows=mergeChatMessages([message(D),message(C)],[message(C)]);assert.equal(rows.length,2);assert.equal(rows[0].id,C);
});
test('initial history loads but cannot send until connected and eligible',async t=>{
 const f=fixture(t);f.store.setResource(A,B);await flush();assert.equal(f.store.canSend(),false);
 f.store.setConnected(true);assert.equal(f.store.canSend(),true);
 f.page=page({readOnly:true,status:'BOOKED'});f.store.refresh();await flush();assert.equal(f.store.canSend(),false);
});
test('socket submission stays pending until a saved-message confirmation',async t=>{
 const f=fixture(t);await open(f);f.store.setDraft('Hello');assert.equal(f.store.send(),true);
 assert.equal(f.state.messages.length,0);assert.equal(f.state.pending[0].status,'submitted');assert.equal(f.state.draft,'');
 f.store.message(message(C,{clientId:D}));assert.equal(f.state.pending.length,0);assert.equal(f.state.messages.length,1);
 f.store.message(message(C,{clientId:D}));assert.equal(f.state.messages.length,1);
});
test('failed transport keeps the draft and does not claim a saved message',async t=>{
 const f=fixture(t,{publish:()=>false});await open(f);f.store.setDraft('Keep me');assert.equal(f.store.send(),false);
 assert.equal(f.state.draft,'Keep me');assert.equal(f.state.pending.length,0);assert.equal(f.state.messages.length,0);
});
test('blank drafts are rejected and the composer caps text at 1000',async t=>{
 const f=fixture(t);await open(f);f.store.setDraft('  ');assert.equal(f.store.send(),false);
 f.store.setDraft('x'.repeat(1001));assert.equal(f.state.draft.length,1000);assert.equal(f.store.send(),true);
});
test('messages arriving while a history read is pending are preserved',async t=>{
 let done;const f=fixture(t,{load:()=>new Promise(resolve=>{done=resolve;})});f.store.setResource(A,B);await flush();
 f.store.message(message());done(page());await flush();assert.equal(f.state.messages.length,1);
});
test('account and appointment switches abort requests and clear private drafts/messages',async t=>{
 let done,signal;const f=fixture(t,{load:(id,cursor,s)=>{signal=s;return new Promise(resolve=>{done=resolve;});}});
 f.store.setResource(A,B);await flush();f.store.setDraft('Private draft');const old=done,oldSignal=signal;
 f.store.setResource(C,D);assert.equal(oldSignal.aborted,true);old(page({messages:[message()]}));await flush();
 assert.equal(f.state.messages.length,0);assert.equal(f.state.draft,'');assert.equal(f.state.ownerId,C);
 f.store.setResource(null,null);assert.equal(f.state.appointmentId,null);
});
test('reconnect preserves the draft, reloads state and never resends pending messages',async t=>{
 const f=fixture(t);await open(f);f.store.setDraft('First');f.store.send();f.store.setDraft('Unsent draft');
 const sends=f.published.filter(p=>p.destination.endsWith('/send')).length;
 f.store.setConnected(false);assert.equal(f.state.pending[0].status,'uncertain');assert.equal(f.store.canSend(),false);
 f.store.setConnected(true);await flush();assert.equal(f.state.draft,'Unsent draft');
 assert.equal(f.published.filter(p=>p.destination.endsWith('/send')).length,sends);
});
test('uncertain confirmation times out and refreshes without automatic retry',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});const f=fixture(t);await open(f);f.store.setDraft('Maybe delivered');f.store.send();
 t.mock.timers.tick(8001);await flush();assert.equal(f.state.pending[0].status,'uncertain');
 assert.equal(f.published.filter(p=>p.destination.endsWith('/send')).length,1);
});
test('typing expires, ignores self and unrelated appointments, and is throttled',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});const f=fixture(t);await open(f);
 f.store.signal({appointmentId:B,kind:'TYPING',senderId:C,typing:true});assert.equal(f.state.typing,true);
 t.mock.timers.tick(3001);assert.equal(f.state.typing,false);
 f.store.signal({appointmentId:B,kind:'TYPING',senderId:A,typing:true});assert.equal(f.state.typing,false);
 f.store.signal({appointmentId:D,kind:'TYPING',senderId:C,typing:true});assert.equal(f.state.typing,false);
 f.store.sendTyping(true);f.store.sendTyping(true);assert.equal(f.published.length,1);
 f.store.sendTyping(false);assert.equal(f.published.length,2);
});
test('completion refresh makes the chat read-only without deleting history or draft',async t=>{
 const f=fixture(t);await open(f);f.store.message(message());f.store.setDraft('Unsent');
 f.page=page({readOnly:true,status:'COMPLETED'});f.store.signal({appointmentId:B,kind:'REFRESH',senderId:null,typing:false});await flush();
 assert.equal(f.store.canSend(),false);assert.equal(f.state.messages.length,1);assert.equal(f.state.draft,'Unsent');assert.equal(f.store.send(),false);
});
test('application errors match only the correct appointment and pending reference',async t=>{
 const f=fixture(t);await open(f);f.store.setDraft('Rejected');f.store.send();
 f.store.failure({appointmentId:C,clientId:D,message:'Foreign'});assert.equal(f.state.pending[0].status,'submitted');
 f.store.failure({appointmentId:B,clientId:D,message:'Closed'});assert.equal(f.state.pending[0].status,'failed');assert.equal(f.state.error,'Closed');
});
test('older history uses the server cursor and merges without duplicating current rows',async t=>{
 const cursor='2026-12-04T12:00:00Z~'+C;const f=fixture(t);f.page=page({messages:[message()],hasMore:true,nextCursor:cursor});await open(f);
 f.page=page({messages:[message(D,{createdAt:'2026-12-04T11:00:00Z'})]});await f.store.loadOlder();
 assert.equal(f.loads.at(-1).cursor,cursor);assert.equal(f.state.messages.length,2);assert.equal(f.state.history.hasMore,false);
});
test('latest history refresh restores pagination after a long reconnect gap',async t=>{
 const f=fixture(t);await open(f);f.page=page({hasMore:true,nextCursor:'2026-12-04T12:00:00Z~'+C});f.store.refresh();await flush();
 assert.equal(f.state.history.hasMore,true);assert.ok(f.state.history.nextCursor);
});
test('foreign appointment messages never enter the current conversation',async t=>{
 const f=fixture(t);await open(f);f.store.message(message(C,{appointmentId:D}));assert.equal(f.state.messages.length,0);
});
