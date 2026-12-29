import { Suspense } from "react";
import { HomeClient } from "@/components/HomeClient";

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="py-24 text-center font-mono text-xs text-[#71717A]">
          Loading studio…
        </div>
      }
    >
      <HomeClient />
    </Suspense>
  );
}
