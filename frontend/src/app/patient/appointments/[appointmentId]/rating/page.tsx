
"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { portalRequest } from "@/lib/portalClient";

export default function RatingPage() {
  const params = useParams<{ appointmentId: string }>();
  const router = useRouter();

  const appointmentId = params.appointmentId;

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (rating < 1 || rating > 5) {
      setError("Please select a rating between 1 and 5 stars.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      await portalRequest(
        `/feedback/appointments/${appointmentId}`,
        {
          method: "POST",
          body: JSON.stringify({
            rating,
            comment: comment.trim() || null,
          }),
        }
      );

      setSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to submit feedback."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (success) {
    return (
      <main>
        <section className="hero">
          <h1>Thank You!</h1>
          <p className="muted">
            Your feedback has been submitted successfully.
          </p>
        </section>

        <article className="tile" style={{ marginTop: 24 }}>
          <h2>⭐ Thank you for rating your doctor!</h2>

          <p>
            Your feedback helps us improve the quality
            of our healthcare services.
          </p>

          <button
            type="button"
            onClick={() => router.push("/patient/appointments")}
          >
            Back to My Appointments
          </button>
        </article>
      </main>
    );
  }

  return (
    <main>
      <section className="hero">
        <h1>Rate Your Doctor</h1>

        <p className="muted">
          Share your experience with us.
          Your feedback is valuable.
        </p>

        <Link href="/patient/appointments">
          <button type="button">
            Back to My Appointments
          </button>
        </Link>
      </section>

      <section style={{ marginTop: 24 }}>
        <article className="tile">
          <h2>How was your experience?</h2>

          <p className="muted">
            Select a rating from 1 to 5 stars.
          </p>

          <form onSubmit={handleSubmit}>
            <div
              style={{
                display: "flex",
                gap: 12,
                marginTop: 20,
                marginBottom: 16,
                flexWrap: "wrap",
              }}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  aria-pressed={rating === star}
                  style={{
                    background: "transparent",
                    border: "none",
                    padding: 4,
                    fontSize: 36,
                    cursor: "pointer",
                    color: star <= rating ? "#F59E0B" : "#9CA3AF",
                  }}
                >
                  ★
                </button>
              ))}
            </div>

            <p>
              <strong>
                {rating === 0
                  ? "No rating selected"
                  : `${rating} out of 5 stars`}
              </strong>
            </p>

            <label
              htmlFor="comment"
              style={{
                display: "block",
                marginTop: 24,
                marginBottom: 8,
                fontWeight: "bold",
              }}
            >
              Your Comments (Optional)
            </label>

            <textarea
              id="comment"
              value={comment}
              onChange={(event) =>
                setComment(event.target.value)
              }
              maxLength={1000}
              rows={5}
              placeholder="Share your experience with the doctor..."
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 8,
                border: "1px solid #ccc",
                resize: "vertical",
              }}
            />

            <p className="muted">
              {comment.length}/1000 characters
            </p>

            {error && (
              <p style={{ color: "red", marginTop: 12 }}>
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting || rating === 0}
              style={{ marginTop: 16 }}
            >
              {submitting
                ? "Submitting..."
                : "Submit Feedback"}
            </button>
          </form>
        </article>
      </section>
    </main>
  );
}
