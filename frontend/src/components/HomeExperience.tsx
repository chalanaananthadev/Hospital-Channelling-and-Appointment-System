"use client";

import Link from "next/link";
import { FormEvent, useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import NoticeBanner from "@/components/NoticeBanner";
import { SpecialisationPicker, type SpecialisationOption } from "@/components/SpecialisationPicker";
import { FEATURED_SPECIALITY_NAMES, familiarLabel } from "@/lib/specialities";
import { portalRequest } from "@/lib/portalClient";

export function HomeExperience() {
  const router = useRouter();
  const specLabelId = useId();
  const [options, setOptions] = useState<SpecialisationOption[]>([]);
  const [loadError, setLoadError] = useState("");
  const [name, setName] = useState("");
  const [specialisationId, setSpecialisationId] = useState("");
  const [date, setDate] = useState("");
  const [sessionType, setSessionType] = useState("");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    portalRequest<SpecialisationOption[]>("/public/specialisations", { signal: controller.signal })
      .then((rows) => setOptions(rows))
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "AbortError") return;
        setLoadError("Specialties could not be loaded. You can still search by doctor name.");
      });
    return () => controller.abort();
  }, []);

  function search(event?: FormEvent) {
    event?.preventDefault();
    const params = new URLSearchParams();
    if (name.trim()) params.set("name", name.trim());
    if (specialisationId) params.set("specialisationId", specialisationId);
    if (date) params.set("date", date);
    if (sessionType === "PHYSICAL" || sessionType === "ONLINE") params.set("sessionType", sessionType);
    const query = params.toString();
    router.push(query ? `/doctors?${query}` : "/doctors");
  }

  const featured = FEATURED_SPECIALITY_NAMES
    .map((official) => options.find((item) => item.name === official))
    .filter((item): item is SpecialisationOption => Boolean(item));
  const visible = showAll ? options : featured;

  return (
    <div className="home">
      <section className="home-hero home-hero-split">
        <div className="home-hero-main">
          <p className="eyebrow">Lanka Care Hospital · Colombo</p>
          <h1>Find the right doctor. Book with confidence.</h1>
          <p className="muted">Search by specialist, date, or name — then book a hospital visit or online consultation.</p>
          <div className="home-hero-actions">
            <Link href="/register" className="ds-btn ds-btn-secondary">
              Create patient account
            </Link>
            <Link href="/doctors" className="ds-btn ds-btn-secondary">
              Browse all doctors
            </Link>
          </div>
          <form className="home-search" onSubmit={search}>
          <div className="ds-field">
            <label className="ds-label" htmlFor="home-search-name">
              Doctor name
            </label>
            <input
              id="home-search-name"
              className="ds-input"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Doctor name"
              autoComplete="off"
            />
          </div>
          <div className="ds-field">
            <span className="ds-label" id={specLabelId}>
              Type of specialist
            </span>
            <SpecialisationPicker
              options={options}
              value={specialisationId}
              onChange={setSpecialisationId}
              labelledBy={specLabelId}
            />
          </div>
          <details className="more-filters">
            <summary>More filters</summary>
            <label className="ds-field">
              <span className="ds-label">Appointment date</span>
              <input
                className="ds-input"
                type="date"
                value={date}
                onChange={(event) => setDate(event.target.value)}
              />
            </label>
            <fieldset>
              <legend>Consultation type</legend>
              <label className="choice"><input type="radio" name="sessionType" checked={sessionType === ""} onChange={() => setSessionType("")} /> Any</label>
              <label className="choice"><input type="radio" name="sessionType" checked={sessionType === "PHYSICAL"} onChange={() => setSessionType("PHYSICAL")} /> Hospital visit</label>
              <label className="choice"><input type="radio" name="sessionType" checked={sessionType === "ONLINE"} onChange={() => setSessionType("ONLINE")} /> Online consultation</label>
            </fieldset>
          </details>
          {loadError && <p role="status">{loadError}</p>}
          <button type="submit" className="ds-btn ds-btn-primary ds-btn-block">
            Find a doctor
          </button>
        </form>
        </div>
        <aside className="home-hero-aside" aria-labelledby="home-help-heading">
          <p className="home-aside-kicker">Patient portal</p>
          <h2 id="home-help-heading">New here?</h2>
          <ul className="home-aside-list">
            <li>Create a free account to book hospital or online consultations.</li>
            <li>Track your queue, notifications, and visit summaries after you sign in.</li>
          </ul>
          <p className="home-aside-note">
            Hospital staff use a <Link href="/staff/login">separate staff sign-in</Link>. Accounts are created by your administrator.
          </p>
          <div className="home-aside-actions">
            <Link href="/register" className="ds-btn ds-btn-primary ds-btn-block">
              Create patient account
            </Link>
            <Link href="/login" className="ds-btn ds-btn-secondary ds-btn-block">
              Sign in
            </Link>
          </div>
        </aside>
      </section>

      <section className="home-section" aria-labelledby="specialties-heading">
        <div className="section-head">
          <h2 id="specialties-heading">Browse by type of care</h2>
          <button
            type="button"
            className="ds-btn ds-btn-secondary home-section-toggle"
            onClick={() => setShowAll((open) => !open)}
          >
            {showAll ? "Show fewer" : "View all"}
          </button>
        </div>
        <p className="home-section-lead muted">
          Choose a type of care to see doctors and open sessions at Lanka Care Hospital.
        </p>
        {options.length === 0 && !loadError && <p className="muted">Loading specialties…</p>}
        <ul className="specialty-grid">
          {visible.map((item) => {
            const familiar = familiarLabel(item.name);
            const title = familiar ?? item.name;
            return (
              <li key={item.id}>
                <Link
                  className="specialty-card"
                  href={`/doctors?specialisationId=${encodeURIComponent(item.id)}`}
                  title={familiar ? `${title} (${item.name})` : title}
                >
                  <span className="specialty-mark" aria-hidden="true">
                    {title.slice(0, 1)}
                  </span>
                  <span className="specialty-card-body">
                    <span className="specialty-card-title">{title}</span>
                    {familiar ? (
                      <span className="specialty-card-sub">{item.name}</span>
                    ) : (
                      <span className="specialty-card-sub">Medical specialty</span>
                    )}
                  </span>
                  <span className="specialty-card-cue" aria-hidden="true">
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="home-section" aria-labelledby="steps-heading">
        <h2 id="steps-heading">How it works</h2>
        <ol className="step-cards">
          <li>
            <span className="step-num" aria-hidden="true">
              1
            </span>
            <strong>Find a doctor</strong>
            Search by name, specialty, date, or hospital vs online visit.
          </li>
          <li>
            <span className="step-num" aria-hidden="true">
              2
            </span>
            <strong>Book an appointment</strong>
            Sign in as a patient and reserve an open session.
          </li>
          <li>
            <span className="step-num" aria-hidden="true">
              3
            </span>
            <strong>Track your visit</strong>
            See your number, queue position, and live updates after booking.
          </li>
        </ol>
      </section>

      <section className="home-section" aria-labelledby="visit-heading">
        <h2 id="visit-heading">Consultation options</h2>
        <div className="option-row">
          <Link href="/doctors?sessionType=PHYSICAL">
            <strong>Hospital consultations</strong>
            <span>See a doctor at Lanka Care Hospital.</span>
          </Link>
          <Link href="/doctors?sessionType=ONLINE">
            <strong>Online consultations</strong>
            <span>Join a scheduled online session from your own device.</span>
          </Link>
        </div>
      </section>

      <NoticeBanner compact />

      <section id="hospital-info" className="home-section ds-card" aria-labelledby="hospital-info-heading">
        <h2 id="hospital-info-heading">Hospital information</h2>
        <p className="muted">
          MediChannel is the online channelling service for <strong>Lanka Care Hospital, Colombo</strong>.
          Use this website to find doctors, book appointments, and track your visit. For emergencies, use your local emergency services — this site does not provide emergency care.
        </p>
        <p className="muted">
          Need help using the site? Start from <Link href="/doctors">Find a Doctor</Link> or <Link href="/register">create a patient account</Link>.
        </p>
      </section>

      <footer className="home-footer">
        <p>Lanka Care Hospital, Colombo</p>
        <nav aria-label="Footer">
          <Link href="/doctors">Find a doctor</Link>
          <Link href="/login">Patient login</Link>
          <Link href="/register">Patient registration</Link>
          <Link href="/staff/login">Staff login</Link>
          <Link href="/#hospital-info">Hospital information</Link>
        </nav>
      </footer>
    </div>
  );
}
