"use client";
import Link from "next/link";
import type { PatientAppointment } from "@/types/portal";
import { activeOnlineConsultations, consultationHref } from "@/lib/patientDashboard";
import styles from "./patient-dashboard.module.css";

/** Reuses the dashboard's owned REST snapshot; no extra connection or request. */
export function ActiveConsultations({ appointments, loading, unavailable = false }: {
  appointments: PatientAppointment[]; loading: boolean; unavailable?: boolean;
}) {
  const active = activeOnlineConsultations(appointments);
  return <section className={styles.panel} aria-label="Active consultations">
    <div className={styles.panelHeading}><div><span className={styles.eyebrow}>YOUR CONSULTATION</span><h2>Active consultations</h2></div>
      <span className={styles.count}>{loading ? "…" : active.length}</span></div>
    {loading ? <p role="status">Checking your consultations…</p>
      : !active.length ? <p className={styles.empty}>{unavailable ? "Consultation status is unavailable. Please refresh when connected." : "No active online consultation. Your shortcut appears when the doctor calls you."}</p>
      : <ul className={styles.list}>{active.map(row => <li key={row.appointmentId} className={styles.consultation}>
        <div><span className={styles.activeBadge}>{unavailable ? "Last known · in consultation" : "In consultation"}</span><h3>{row.doctorName}</h3>
          <p>{row.specialisationName} · Appointment #{row.appointmentNumber}</p>
          <p>{row.sessionDate} · Online consultation</p></div>
        <Link className={styles.primaryLink} href={consultationHref(row.appointmentId)}>Open consultation <span aria-hidden="true">→</span></Link>
      </li>)}</ul>}
    <p className={styles.hint}>Private text chat · access is confirmed when you open the appointment.</p>
  </section>;
}
