import { ChartNoAxesCombined } from "lucide-react";
import TrackerForm from "@/components/TrackerForm";

export const metadata = {
  title: "Track a short link | Short Link",
  description: "Look up a short link and see how many times it has been used.",
};

export default function TrackPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:py-16">
      <section className="rounded-2xl border border-neutral-500/20 bg-neutral-500/5 p-6 sm:p-9">
        <div className="flex items-center gap-3">
          <ChartNoAxesCombined className="text-amber-400" size={32} />
          <h1 className="text-3xl font-bold">Track your link</h1>
        </div>
        <p className="mt-3 text-neutral-500">
          Enter the short link or its token to see the destination and total clicks.
        </p>
        <TrackerForm />
      </section>
    </main>
  );
}
