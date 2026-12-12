
import { Suspense } from "react";
import PublicDoctorSearch from "@/components/PublicDoctorSearch";

export default function DoctorsPage() {
  return (
    <Suspense fallback={<main><section className="card">Loading doctors…</section></main>}>
      <PublicDoctorSearch />
    </Suspense>
  );
}
