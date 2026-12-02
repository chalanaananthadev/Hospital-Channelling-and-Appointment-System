
import NoticeBanner from "@/components/NoticeBanner";

export default function HomePage() {
  return (
    <main
      style={{
        minHeight: "100vh",
        padding: "30px 20px",
        backgroundColor: "#f8fafc",
      }}
    >
      <div
        style={{
          textAlign: "center",
          padding: "40px 20px",
        }}
      >
        <h1 style={{ fontSize: "36px", color: "#075985" }}>
          Welcome to MediChannel
        </h1>

        <p style={{ fontSize: "18px", color: "#475569" }}>
          Your trusted hospital channeling and appointment system.
        </p>
      </div>

      <NoticeBanner />
    </main>
  );
}
