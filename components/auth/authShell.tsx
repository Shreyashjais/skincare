import { ReactNode, Suspense } from "react";
import AuthPromoSwiper from "@/components/auth/authPromoSwiper";

export default function AuthShell({ children }: { children: ReactNode }) {
  return (
    <main className="flex min-h-[calc(100svh-81px)] items-center justify-center bg-white px-5 py-6 sm:bg-[#FFF9F2] sm:px-6 sm:py-8">
      <div className="grid w-full max-w-7xl overflow-hidden bg-white sm:rounded-2xl sm:border sm:border-[#e8dfd7] sm:shadow-sm lg:min-h-190 lg:grid-cols-2">
        <section className="relative hidden lg:block">
          <Suspense fallback={<div className="h-full min-h-105 bg-primary" />}>
            <AuthPromoSwiper />
          </Suspense>
        </section>

        <section className="flex min-w-0 items-center justify-center sm:p-10">
          <div className="w-full max-w-lg">{children}</div>
        </section>
      </div>
    </main>
  );
}
