"use client";
import { useEffect, useRef, useState } from "react";
import { useConsultationChat } from "./useConsultationChat";
import styles from "./consultation-chat.module.css";
import { UiIcon } from "./UiIcon";

export function ConsultationChat({appointmentId}:{appointmentId:string}) {
  const chat=useConsultationChat(appointmentId); const bottom=useRef<HTMLDivElement>(null);
  const previousLast=useRef<string|null>(null);
  const last=chat.messages.at(-1)?.id ?? null;
  useEffect(()=>{if(last!==previousLast.current) {bottom.current?.scrollIntoView({block:"nearest"});previousLast.current=last;}},[last]);
  const label=!chat.history ? "Waiting for chat state" : chat.history.readOnly
    ? chat.history.status==="BOOKED" || chat.history.status==="ARRIVED" ? "Waiting for the doctor to start your appointment" : "Read-only · this consultation is closed"
    : !chat.connected ? "Reconnecting · sending paused" : "Private consultation · connected";
  return <section className={styles.chat} aria-label="Consultation chat">
    <header className={styles.header}><div className={styles.headerIdentity}><span className={styles.avatar} aria-hidden="true"><UiIcon name="message" /></span><div><span className={styles.eyebrow}>PRIVATE CONSULTATION</span><h3>Consultation chat</h3>
      {chat.history && <><p>{chat.history.doctorName} · {chat.history.patientName}</p><p className={styles.context}>Appointment #{chat.history.appointmentNumber} · Private text messages</p></>}</div></div><span className={styles.state}>{label}</span></header>
    {chat.error && <p role="alert" className={styles.error}>{chat.error} <button type="button" onClick={chat.refresh}>Refresh chat</button></p>}
    {chat.loading && !chat.history && <p role="status">Loading consultation…</p>}
    <div className={styles.messages} role="log" aria-label="Chat messages" aria-live="polite">
      {chat.history?.hasMore && <button type="button" disabled={chat.olderLoading} onClick={()=>void chat.loadOlder()}>{chat.olderLoading ? "Loading…" : "Load older messages"}</button>}
      {chat.history && !chat.messages.length && <p className={styles.empty}>No messages yet. Messages are available only to this appointment’s doctor and patient.</p>}
      {chat.messages.map(m=><article key={m.id} className={`${styles.message} ${m.senderId===chat.ownerId ? styles.mine : ""}`}>
        <div className={styles.messageIdentity}><span className={styles.messageAvatar} aria-hidden="true">{m.senderName.trim().slice(0,1) || "?"}</span><strong>{m.senderId===chat.ownerId ? "You" : m.senderName}</strong></div><p>{m.body}</p>
        <time dateTime={m.createdAt}>{new Date(m.createdAt).toLocaleString("en-LK",{timeZone:"Asia/Colombo",day:"2-digit",month:"short",hour:"2-digit",minute:"2-digit"})}</time>
      </article>)}
      {chat.pending.map(p=><article key={p.clientId} className={`${styles.message} ${styles.pending}`}><strong>You</strong><p>{p.body}</p>
        <small>{p.status==="submitted" ? "Awaiting server confirmation…" : p.status==="failed" ? "Not sent. Your message is kept here." : "Delivery uncertain. Check history before sending again."}</small></article>)}
      <div ref={bottom}/>
    </div>
    <p className={styles.typing} role="status">{chat.typing ? "The other participant is typing…" : ""}</p>
    <form className={styles.composer} onSubmit={event=>{event.preventDefault();chat.send();}}>
      <label>Message<textarea aria-label="Chat message" rows={3} maxLength={1000} value={chat.draft}
        disabled={Boolean(chat.history?.readOnly) || !chat.ownerId}
        onChange={event=>{chat.setDraft(event.target.value);chat.sendTyping(Boolean(event.target.value.trim()));}}
        onBlur={()=>chat.sendTyping(false)} placeholder={chat.history?.readOnly ? "Messages are locked for this appointment" : "Write a message…"}/></label>
      <div><small>{chat.draft.length}/1000 · Times in Asia/Colombo</small><button type="submit" disabled={!chat.canSend || !chat.draft.trim()}>Send message</button></div>
    </form>
  </section>;
}

/** Patient entry keeps a closed card light; an open chat owns no extra WebSocket connection. */
export function ConsultationChatEntry({appointmentId,status,autoOpen=false}:{appointmentId:string;status:string;autoOpen?:boolean}) {
  const [open,setOpen]=useState(false);
  // Optional dashboard intent; a manual close stays closed through background refreshes.
  useEffect(()=>{if(autoOpen)setOpen(true);},[autoOpen]);
  return <div className={styles.entry}><button type="button" aria-expanded={open} onClick={()=>setOpen(value=>!value)}>
    <UiIcon name="message" />
    {open ? "Close chat" : status==="IN_CONSULTATION" ? "Open consultation chat" : status==="BOOKED" || status==="ARRIVED" ? "Consultation chat · waiting" : "View consultation chat"}
  </button>{open && <ConsultationChat appointmentId={appointmentId}/>}</div>;
}
