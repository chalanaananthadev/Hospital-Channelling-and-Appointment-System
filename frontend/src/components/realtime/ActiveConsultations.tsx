"use client";
import Link from "next/link";
import type { PatientAppointment } from "@/types/portal";
import { activeConsultationsNow, consultationHref } from "@/lib/patientDashboard";
import { appointmentStatusLabel } from "@/lib/appointmentStatusLabels";
import styles from "./patient-dashboard.module.css";

/** Reuses the dashboard's owned REST snapshot; no extra connection or request. */
export function ActiveConsultations({ appointments, loading, unavailable = false }: {
  appointments: PatientAppointment[]; loading: boolean; unavailable?: boolean;
}) {
  const active = activeConsultationsNow(appointments);
  return <section className={styles.panel} aria-label="Active consultations">
    <div className={styles.panelHeading}><div><span className={styles.eyebrow}>Your consultation</span><h2>Current visit</h2></div>
      <span className={styles.count}>{loading ? "…" : active.length}</span></div>
    <div className={styles.panelBody}>
    {loading ? <p role="status">Checking your consultations…</p>
      : !active.length ? <p className={styles.empty}>{unavailable ? "Visit status is unavailable. Please refresh when connected." : "You are not in a consultation right now. When the doctor calls you, it will appear here."}</p>
      : <ul className={styles.list}>{active.map(row => {
        const online = row.sessionType === "ONLINE";
        const href = online
          ? consultationHref(row.appointmentId)
          : `/patient/appointments#appointment-${row.appointmentId}`;
        return <li key={row.appointmentId} className={styles.consultation}>
        <div><span className={styles.activeBadge}>{unavailable ? "Last known · in consultation" : "In consultation"}</span><h3>{row.doctorName}</h3>
          <p>{row.specialisationName} · Number #{row.appointmentNumber}</p>
          <p>{row.sessionDate} · {appointmentStatusLabel(row.sessionType)}</p></div>
        <Link className={styles.primaryLink} href={href}>{online ? "Open consultation chat" : "View visit details"} <span aria-hidden="true">→</span></Link>
      </li>;
      })}</ul>}
    </div>
    <p className={`${styles.panelFooter} ${styles.hint}`}>Online visits include private chat. Hospital visits show your queue on the appointment screen.</p>
  </section>;
}
