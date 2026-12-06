"use client";
import { useEffect, useRef, useState } from "react";
import { portalRequest } from "@/lib/portalClient";
import { ChatStore, EMPTY_CHAT, validChatId } from "@/lib/chat";
import { useRealtime, useRealtimeSubscription } from "./RealtimeProvider";

export function useConsultationChat(appointmentId:string) {
  const {userId,identityVersion,status,publish}=useRealtime();
  const [state,setState]=useState(EMPTY_CHAT); const mounted=useRef(false);
  const latestPublish=useRef(publish); latestPublish.current=publish;
  const [store]=useState(()=>new ChatStore({
    load:(id,cursor,signal)=>portalRequest(`realtime/chat/${id}${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ""}`,{signal}),
    publish:(destination,payload)=>latestPublish.current(destination,payload),
    changed:next=>{if(mounted.current) setState(next);}
  }));
  useEffect(()=>{mounted.current=true; return()=>{mounted.current=false;store.setResource(null,null);};},[store]);
  useEffect(()=>{store.setResource(userId,appointmentId); return()=>store.setResource(null,null);},[store,userId,appointmentId,identityVersion]);
  useEffect(()=>store.setConnected(status==="connected"),[store,status,userId,appointmentId,identityVersion]);
  const id=userId && validChatId(appointmentId) ? appointmentId : null;
  useRealtimeSubscription(id ? `/user/queue/chat.${id}` : null,raw=>store.message(raw));
  useRealtimeSubscription(id ? `/user/queue/chat-state.${id}` : null,raw=>store.signal(raw));
  useRealtimeSubscription(id ? "/user/queue/errors" : null,raw=>store.failure(raw));
  const visible=state.ownerId===userId && state.appointmentId===appointmentId ? state : EMPTY_CHAT;
  return {...visible,canSend:visible.connected && visible.history!==null && !visible.history.readOnly,
    setDraft:(value:string)=>store.setDraft(value),send:()=>store.send(),sendTyping:(value:boolean)=>store.sendTyping(value),
    refresh:()=>store.refresh(),loadOlder:()=>store.loadOlder()};
}
