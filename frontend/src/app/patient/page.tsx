
import Link from "next/link";

export default function PatientHome() {
  return (
    <main>
      <section className="hero">
        <h1>Welcome to MediChannel</h1>
        <p className="muted">
          Manage your appointments and healthcare records
          from one place.
        </p>
      </section>

      {/* Dashboard statistics */}
      <section className="grid" style={{ marginTop: 24 }}>
        <article className="tile">
          <h3>My Appointments</h3>
          <h1>0</h1>
          <p className="muted">Your booked appointments</p>
        </article>

        <article className="tile">
          <h3>Completed Visits</h3>
          <h1>0</h1>
          <p className="muted">Your completed consultations</p>
        </article>

        <article className="tile">
          <h3>Cancelled Appointments</h3>
          <h1>0</h1>
          <p className="muted">Your cancelled appointments</p>
        </article>
      </section>

      {/* Quick actions */}
      <section style={{ marginTop: 32 }}>
        <h2>Quick Actions</h2>

        <div className="grid">
          <article className="tile">
            <h3>Find a Doctor</h3>
            <p className="muted">
              Search doctors and view available sessions.
            </p>
            <Link href="/doctors">
              <button type="button">Find Doctors</button>
            </Link>
          </article>

          <article className="tile">
            <h3>My Appointments</h3>
            <p className="muted">
              View your appointments and booking details.
            </p>
            <button type="button" disabled>
              Coming Soon
            </button>
          </article>

          <article className="tile">
            <h3>Post-Visit Records</h3>
            <p className="muted">
              View consultation summaries and prescriptions.
            </p>
            <button type="button" disabled>
              Coming Soon
            </button>
          </article>
        </div>
      </section>

      {/* Information */}
      <section style={{ marginTop: 32 }}>
        <article className="tile">
          <h2>Patient Portal</h2>
          <p className="muted">
            Welcome to your personal healthcare portal.
            You can find doctors now. Appointment booking,
            cancellation and post-visit records will be
            connected in the next development phases.
          </p>
        </article>
      </section>
    </main>
  );
}
