
"use client";

import { useEffect, useRef, useState } from "react";
import { buildQuery, portalRequest } from "@/lib/portalClient";
import { ConnectionIndicator, useRealtime, useSessionRefresh } from "@/components/realtime";

import { StatusPill } from "@/components/realtime/StatusPill";
import { UiIcon } from "@/components/realtime/UiIcon";
import ui from "@/components/realtime/proposal-ui.module.css";

interface Doctor {
  id: string;
  fullName: string;
  specialisation: string;
  specialisationId: string;
  qualifications: string;
  consultationFee: number;
  bio: string;
}

interface Specialisation {
  id: string;
  name: string;
  description: string;
}

interface Session {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorQualifications: string;
  specialisationId: string;
  specialisationName: string;
  roomName: string;
  roomLocation: string;
  sessionDate: string;
  startTime: string;
  endTime: string;
  sessionType: "PHYSICAL" | "ONLINE";
  maxPatients: number;
  minutesPerPatient: number;
  fee: number;
  delayMinutes: number;
  status: string;
  nowServing: number | null;
  numbersLeft: number;
}

interface BookingResponse {
  appointmentId: string;
  bookingReference: string;
  appointmentNumber: number;
  doctorName: string;
  specialisationName: string;
  sessionDate: string;
  startTime: string;
  estimatedTime: string;
  sessionType: "PHYSICAL" | "ONLINE";
  fee: number;
  status: string;
  paymentStatus: string;
}

export default function PublicDoctorSearch() {
  const { userId, identityVersion } = useRealtime();
  const ownerKey = `${userId}:${identityVersion}`;
  const owner = useRef(ownerKey); owner.current = ownerKey;
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [specialisations, setSpecialisations] = useState<Specialisation[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);

  const [doctorName, setDoctorName] = useState("");
  const [specialisationId, setSpecialisationId] = useState("");
  const [date, setDate] = useState("");
  const [sessionType, setSessionType] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string | null>(null);
  const availabilityRevision = useRef(0);

  // Member 4 integration: follow submitted filters; never clear an in-progress booking reason.
  const live = useSessionRefresh({ allSessions: true, enabled: searched && searchQuery !== null,
    initial: false, resourceKey: searchQuery ?? "unsearched", refresh: async signal => {
      const revision = ++availabilityRevision.current;
      const rows = await portalRequest<Session[]>(`/public/sessions${searchQuery ?? ""}`, { signal });
      if (!signal.aborted && revision === availabilityRevision.current) setSessions(rows);
    }
  });

  // Appointment booking states
  const [bookingSessionId, setBookingSessionId] = useState<string | null>(null);

  const [reasons, setReasons] = useState<Record<string, string>>({});

  const [bookingResults, setBookingResults] = useState<
    Record<string, BookingResponse>
  >({});

  const [bookingErrors, setBookingErrors] = useState<
    Record<string, string>
  >({});

  // Member 4 UI: do not retain another account's booking confirmation/reason.
  useEffect(() => { setBookingResults({}); setBookingErrors({}); setReasons({}); setBookingSessionId(null); }, [userId, identityVersion]);

  // Load doctors and specialisations when the page opens.
  useEffect(() => {
    async function loadInitialData() {
      setLoading(true);
      setError("");

      try {
        const [doctorData, specialisationData] = await Promise.all([
          portalRequest<Doctor[]>("/public/doctors"),
          portalRequest<Specialisation[]>("/public/specialisations"),
        ]);

        setDoctors(doctorData);
        setSpecialisations(specialisationData);
      } catch (err) {
        console.error("Initial loading error:", err);
        setError("Unable to load doctors. Please check the backend.");
      } finally {
        setLoading(false);
      }
    }

    loadInitialData();
  }, []);

  // Search doctors and available sessions.
  async function handleSearch(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const doctorQuery = buildQuery({
        name: doctorName.trim(),
        specialisationId,
      });

      const sessionQuery = buildQuery({
        doctorName: doctorName.trim(),
        specialisationId,
        date,
        sessionType,
      });
      setSearchQuery(sessionQuery);
      const availabilityRequest = ++availabilityRevision.current;

      const [doctorData, sessionData] = await Promise.all([
        portalRequest<Doctor[]>(`/public/doctors${doctorQuery}`),
        portalRequest<Session[]>(`/public/sessions${sessionQuery}`),
      ]);

      setDoctors(doctorData);
      if (availabilityRequest === availabilityRevision.current) setSessions(sessionData);
    } catch (err) {
      console.error("Search error:", err);
      setError("Search failed. Please try again.");

      setDoctors([]);
      setSessions([]);
    } finally {
      setLoading(false);
    }
  }

  // Book an appointment.
  async function handleBookAppointment(session: Session) {
    const reason = reasons[session.id]?.trim();

    if (!reason) {
      setBookingErrors((prev) => ({
        ...prev,
        [session.id]: "Please enter a reason for your visit.",
      }));
      return;
    }

    if (reason.length > 1000) {
      setBookingErrors((prev) => ({
        ...prev,
        [session.id]: "Reason must not exceed 1000 characters.",
      }));
      return;
    }

    const bookingOwner = owner.current;
    setBookingSessionId(session.id);

    setBookingErrors((prev) => ({
      ...prev,
      [session.id]: "",
    }));

    try {
      const result = await portalRequest<BookingResponse>(
        "/patient/appointments/book",
        {
          method: "POST",
          body: JSON.stringify({
            sessionId: session.id,
            reasonForVisit: reason,
          }),
        }
      );

      if (owner.current !== bookingOwner) return;
      setBookingResults((prev) => ({
        ...prev,
        [session.id]: result,
      }));

      // Member 4: refresh via the shared queue so a late booking response cannot overwrite newer availability.
      live.refresh();
    } catch (err) {
      if (owner.current !== bookingOwner) return;
      console.error("Appointment booking error:", err);

      setBookingErrors((prev) => ({
        ...prev,
        [session.id]:
          err instanceof Error
            ? err.message
            : "Unable to book appointment. Please try again.",
      }));
    } finally {
      if (owner.current === bookingOwner) setBookingSessionId(null);
    }
  }

  // Clear all search filters.
  function clearFilters() {
    ++availabilityRevision.current;
    setDoctorName("");
    setSpecialisationId("");
    setDate("");
    setSessionType("");
    setSessions([]);
    setSearched(false);
    setSearchQuery(null);
    setError("");
    setBookingResults({});
    setBookingErrors({});
    setReasons({});
  }

  // Select a doctor and prepare a new search.
  function selectDoctor(name: string) {
    ++availabilityRevision.current;
    setDoctorName(name);
    setSearched(false);
    setSearchQuery(null);
    setSessions([]);

    setBookingResults({});
    setBookingErrors({});
    setReasons({});

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <main className={ui.page}>
      <section className={ui.hero}>
        <span className={ui.eyebrow}>LANKA CARE · FIND YOUR DOCTOR</span>
        <h1>Find Your Doctor</h1>

        <p className="muted">
          Search for qualified doctors and find the right
          appointment for your healthcare needs.
        </p>

        {searched && <ConnectionIndicator syncing={live.syncing} error={Boolean(live.error)} lastSyncedAt={live.lastSyncedAt} />}
        {live.error && <p role="alert">Live availability refresh failed. Displayed values may be outdated.</p>}
        <form onSubmit={handleSearch} className={ui.searchForm}>
          <label>
            Doctor name

            <input
              type="text"
              placeholder="Enter doctor name"
              value={doctorName}
              onChange={(event) => setDoctorName(event.target.value)}
            />
          </label>

          <label>
            Medical specialisation

            <select
              value={specialisationId}
              onChange={(event) =>
                setSpecialisationId(event.target.value)
              }
            >
              <option value="">All specialisations</option>

              {specialisations.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            Appointment date

            <input
              type="date"
              value={date}
              onChange={(event) => setDate(event.target.value)}
            />
          </label>

          <label>
            Session type

            <select
              value={sessionType}
              onChange={(event) =>
                setSessionType(event.target.value)
              }
            >
              <option value="">All session types</option>
              <option value="PHYSICAL">Physical</option>
              <option value="ONLINE">Online</option>
            </select>
          </label>

          <div className={ui.searchActions}>
            <button type="submit" disabled={loading}>
              {loading ? "Searching..." : "Search Doctors"}
            </button>

            <button
              type="button"
              onClick={clearFilters}
              disabled={loading}
              style={{ background: "#64748b" }}
            >
              Clear Filters
            </button>
          </div>
        </form>
      </section>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      {/* Doctor results */}
      <section style={{ marginTop: 28 }}>
        <h2>Available Doctors</h2>

        {loading && (
          <p className="muted">Loading doctors...</p>
        )}

        {!loading && doctors.length === 0 && (
          <p className="muted">No doctors found.</p>
        )}

        <div className={ui.doctorList}>
          {doctors.map((doctor) => (
            <article className={ui.card} key={doctor.id}>
              <div className={ui.cardHeader}><div><h3>{doctor.fullName}</h3><p className={ui.sub}>{doctor.specialisation}</p></div><span className={ui.avatar}><UiIcon name="users" /></span></div>
              <p className={ui.sub}>{doctor.qualifications}</p>
              {doctor.bio && <p className={ui.sub}>{doctor.bio}</p>}
              <p className={ui.fee}>LKR {Number(doctor.consultationFee).toLocaleString("en-LK")} <small className={ui.sub}>/ consultation</small></p>
              <button
                type="button"
                onClick={() => selectDoctor(doctor.fullName)}
              >
                Select Doctor
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* Session results */}
      {searched && (
        <section style={{ marginTop: 32 }}>
          <h2>Available Sessions</h2>

          {!loading && sessions.length === 0 && (
            <p className="muted">
              No matching sessions found.
            </p>
          )}

          <div className={ui.cards}>
            {sessions.map((session) => (
              <article className={ui.card} key={session.id}>
                <div className={ui.cardHeader}><div><h3>{session.doctorName}</h3><p className={ui.sub}>{session.specialisationName}</p></div><StatusPill value={session.status} /></div>
                <div className={ui.badges}><StatusPill value={session.sessionType} /></div>
                <dl className={ui.details}>
                  <div className={ui.detail}><UiIcon name="calendar" /><div><dt>Date</dt><dd>{session.sessionDate}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="clock" /><div><dt>Time</dt><dd>{session.startTime} - {session.endTime}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="pin" /><div><dt>Room</dt><dd>{session.roomName || "Online"}</dd></div></div>
                  <div className={ui.detail}><UiIcon name="wallet" /><div><dt>Fee</dt><dd>LKR {Number(session.fee).toLocaleString("en-LK")}</dd></div></div>
                </dl>
                <div className={ui.slots}><span>Remaining slots</span><strong aria-live="polite">{session.numbersLeft}</strong></div>

                {/* Appointment booking */}
                {bookingResults[session.id] ? (
                  <div className={ui.success} role="status">
                    <h3>Appointment Booked Successfully!</h3>

                    <p>
                      Booking Reference:{" "}
                      <strong>
                        {bookingResults[session.id].bookingReference}
                      </strong>
                    </p>

                    <p>
                      Appointment Number:{" "}
                      {bookingResults[session.id].appointmentNumber}
                    </p>

                    <p>
                      Doctor: {bookingResults[session.id].doctorName}
                    </p>

                    <p>
                      Date: {bookingResults[session.id].sessionDate}
                    </p>

                    <p>
                      Status:{" "}
                      {bookingResults[session.id].status}
                    </p>

                    <p>
                      Payment: {bookingResults[session.id].paymentStatus}
                    </p>
                  </div>
                ) : (
                  <>
                    <label>
                      Reason for visit

                      <textarea
                        value={reasons[session.id] ?? ""}
                        onChange={(event) =>
                          setReasons((prev) => ({
                            ...prev,
                            [session.id]: event.target.value,
                          }))
                        }
                        placeholder="Enter reason for your appointment"
                        maxLength={1000}
                        rows={3}
                      />
                    </label>

                    {bookingErrors[session.id] && (
                      <p className="error" role="alert">
                        {bookingErrors[session.id]}
                      </p>
                    )}

                    <button
                      type="button"
                      disabled={
                        bookingSessionId !== null ||
                        session.status !== "OPEN" ||
                        session.numbersLeft <= 0
                      }
                      onClick={() => handleBookAppointment(session)}
                    >
                      {bookingSessionId === session.id
                        ? "Booking..."
                        : "Book Appointment"}
                    </button>
                  </>
                )}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
