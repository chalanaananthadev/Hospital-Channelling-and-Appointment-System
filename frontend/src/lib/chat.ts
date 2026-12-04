import { createRefreshQueue } from "./liveSession";
import type { ChatMessage, ChatHistory, ChatStateSignal, ChatError } from "../types/realtime";
const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const validChatId=(id: unknown): id is string => typeof id === "string" && UUID.test(id);
export function readChatMessage(raw: unknown): ChatMessage | null {
  if(!raw || typeof raw!=="object") return null; const m=raw as ChatMessage;
  return validChatId(m.id) && validChatId(m.appointmentId) && validChatId(m.senderId)
    && typeof m.senderName==="string" && typeof m.body==="string" && m.body.length>0 && m.body.length<=1000
    && typeof m.createdAt==="string" && Number.isFinite(Date.parse(m.createdAt))
    && (m.clientId===null || validChatId(m.clientId)) ? m : null;
}
export function readChatHistory(raw: unknown): ChatHistory | null {
  if(!raw || typeof raw!=="object") return null; const p=raw as ChatHistory;
  if(!validChatId(p.appointmentId) || !validChatId(p.sessionId) || !Number.isSafeInteger(p.appointmentNumber) || p.appointmentNumber<1
    || typeof p.doctorName!=="string" || typeof p.patientName!=="string"
    || !["BOOKED","ARRIVED","IN_CONSULTATION","COMPLETED","NO_SHOW","CANCELLED"].includes(p.status)
    || typeof p.readOnly!=="boolean" || typeof p.hasMore!=="boolean" || !Array.isArray(p.messages) || p.messages.length>100
    || (p.hasMore ? typeof p.nextCursor!=="string" || p.nextCursor.length>100 : p.nextCursor!==null)) return null;
  const ids=new Set<string>();
  for(const m of p.messages) { if(!readChatMessage(m) || m.appointmentId!==p.appointmentId || ids.has(m.id)) return null; ids.add(m.id); }
  return p;
}
export function readChatState(raw: unknown): ChatStateSignal | null {
  if(!raw || typeof raw!=="object") return null; const s=raw as ChatStateSignal;
  return validChatId(s.appointmentId) && ["TYPING","REFRESH"].includes(s.kind) && typeof s.typing==="boolean"
    && (s.kind==="TYPING" ? validChatId(s.senderId) : s.senderId===null) ? s : null;
}
export function readChatError(raw: unknown): ChatError | null {
  if(!raw || typeof raw!=="object") return null; const e=raw as ChatError;
  return (e.appointmentId===null || validChatId(e.appointmentId)) && (e.clientId===null || validChatId(e.clientId))
    && typeof e.message==="string" ? e : null;
}
export function mergeChatMessages(...groups: ChatMessage[][]): ChatMessage[] {
  const rows=new Map<string,ChatMessage>(); for(const group of groups) for(const row of group) rows.set(row.id,row);
  return [...rows.values()].sort((a,b)=>Date.parse(a.createdAt)-Date.parse(b.createdAt) || a.id.localeCompare(b.id));
}
export interface PendingChat { clientId: string; body: string; status: "submitted" | "uncertain" | "failed"; }
export interface ChatView {
  ownerId: string | null; appointmentId: string | null; history: ChatHistory | null; messages: ChatMessage[];
  pending: PendingChat[]; draft: string; loading: boolean; olderLoading: boolean; error: string | null;
  connected: boolean; typing: boolean;
}
export const EMPTY_CHAT: ChatView={ownerId:null,appointmentId:null,history:null,messages:[],pending:[],draft:"",loading:false,olderLoading:false,error:null,connected:false,typing:false};
/** Shared account/appointment-owned chat state. No socket, credentials or persisted browser storage. */
export class ChatStore {
  private state: ChatView=EMPTY_CHAT; private generation=0;
  private queue: ReturnType<typeof createRefreshQueue> | null=null;
  private older: AbortController | null=null;
  private typingTimer: ReturnType<typeof setTimeout> | null=null;
  private confirmations=new Map<string,ReturnType<typeof setTimeout>>();
  private lastTyping=0;
  constructor(private options: {
    load: (id:string,cursor:string|null,signal:AbortSignal)=>Promise<unknown>;
    publish: (destination:string,payload:unknown)=>boolean;
    changed: (view:ChatView)=>void;
    newId?: ()=>string;
  }) {}
  setResource(ownerId:string|null,appointmentId:string|null) {
    if(ownerId===this.state.ownerId && appointmentId===this.state.appointmentId) return;
    ++this.generation; this.queue?.dispose(); this.queue=null; this.older?.abort(); this.older=null;
    if(this.typingTimer) clearTimeout(this.typingTimer); this.typingTimer=null;
    for(const timer of this.confirmations.values()) clearTimeout(timer); this.confirmations.clear(); this.lastTyping=0;
    this.state={...EMPTY_CHAT,ownerId,appointmentId}; this.options.changed(this.state);
    if(!ownerId || !validChatId(appointmentId)) return;
    const generation=this.generation;
    this.queue=createRefreshQueue(async signal=>{
      this.update({loading:true});
      try {
        const page=readChatHistory(await this.options.load(appointmentId,null,signal));
        if(signal.aborted || generation!==this.generation) return;
        if(!page || page.appointmentId!==appointmentId) throw Error("Invalid chat response");
        // Keep already-loaded older pages and messages arriving during this request.
        // Restart the cursor at the latest page so reconnects cannot strand a gap of >100 messages.
        const history=page;
        this.update({history,messages:mergeChatMessages(this.state.messages,page.messages),error:null,typing:page.readOnly ? false : this.state.typing});
      } finally { if(!signal.aborted && generation===this.generation) this.update({loading:false}); }
    },error=>{if(generation===this.generation) this.update({error:error instanceof Error ? error.message : "Unable to load chat"});});
    this.refresh();
  }
  refresh() { this.queue?.request(); }
  setConnected(connected:boolean) {
    this.update({connected,typing:connected ? this.state.typing : false,
      pending:connected ? this.state.pending : this.state.pending.map(p=>p.status==="submitted" ? {...p,status:"uncertain"} : p)});
    if(connected) this.refresh();
  }
  setDraft(draft:string) { this.update({draft:draft.slice(0,1000)}); }
  canSend() { return this.state.connected && this.state.history!==null && !this.state.history.readOnly; }
  send(): boolean {
    if(!this.canSend() || !this.state.draft.trim() || this.state.draft.length>1000) return false;
    const clientId=this.options.newId?.() ?? crypto.randomUUID(), body=this.state.draft;
    // Add pending state before publishing: a very fast server echo must find its entry.
    this.update({pending:[...this.state.pending,{clientId,body,status:"submitted"}],error:null});
    if(!this.options.publish(`/app/chat/${this.state.appointmentId}/send`,{body,clientId})) {
      this.update({pending:this.state.pending.filter(p=>p.clientId!==clientId),error:"Not connected. Your draft is still here."}); return false;
    }
    this.update({draft:""}); this.sendTyping(false);
    if(this.state.pending.some(p=>p.clientId===clientId)) this.confirmations.set(clientId,setTimeout(()=>{
      this.confirmations.delete(clientId); this.update({pending:this.state.pending.map(p=>p.clientId===clientId ? {...p,status:"uncertain"} : p)}); this.refresh();
    },8000));
    return true;
  }
  message(raw:unknown) {
    const m=readChatMessage(raw); if(!m || m.appointmentId!==this.state.appointmentId) return;
    if(m.clientId && m.senderId===this.state.ownerId) {
      clearTimeout(this.confirmations.get(m.clientId)); this.confirmations.delete(m.clientId);
      this.update({pending:this.state.pending.filter(p=>p.clientId!==m.clientId)});
    }
    this.update({messages:mergeChatMessages(this.state.messages,[m]),typing:false});
  }
  signal(raw:unknown) {
    const s=readChatState(raw); if(!s || s.appointmentId!==this.state.appointmentId) return;
    if(s.kind==="REFRESH") { this.refresh(); return; }
    if(s.senderId===this.state.ownerId) return;
    if(this.typingTimer) clearTimeout(this.typingTimer);
    this.update({typing:s.typing && this.canSend()});
    if(s.typing) this.typingTimer=setTimeout(()=>this.update({typing:false}),3000);
  }
  failure(raw:unknown) {
    const e=readChatError(raw); if(!e || e.appointmentId!==this.state.appointmentId) return;
    if(e.clientId) { clearTimeout(this.confirmations.get(e.clientId)); this.confirmations.delete(e.clientId); }
    this.update({error:e.message,pending:this.state.pending.map(p=>p.clientId===e.clientId ? {...p,status:"failed"} : p)}); this.refresh();
  }
  sendTyping(typing:boolean) {
    if(!this.canSend()) return;
    const now=Date.now(); if(typing && now-this.lastTyping<1000) return;
    this.lastTyping=typing ? now : 0;
    this.options.publish(`/app/chat/${this.state.appointmentId}/typing`,{typing});
  }
  async loadOlder() {
    const cursor=this.state.history?.nextCursor, id=this.state.appointmentId;
    if(!cursor || !id || this.older) return;
    const controller=new AbortController(),generation=this.generation; this.older=controller; this.update({olderLoading:true});
    try {
      const page=readChatHistory(await this.options.load(id,cursor,controller.signal));
      if(controller.signal.aborted || generation!==this.generation) return;
      if(!page || page.appointmentId!==id) throw Error("Invalid chat response");
      this.update({messages:mergeChatMessages(page.messages,this.state.messages),history:this.state.history ? {...this.state.history,hasMore:page.hasMore,nextCursor:page.nextCursor} : page,error:null});
    } catch(error) { if(!controller.signal.aborted && generation===this.generation) this.update({error:error instanceof Error ? error.message : "Unable to load earlier messages"}); }
    finally { if(generation===this.generation) { this.older=null; this.update({olderLoading:false}); } }
  }
  private update(patch:Partial<ChatView>) { this.state={...this.state,...patch}; this.options.changed(this.state); }
}
