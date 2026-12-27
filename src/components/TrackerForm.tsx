"use client";

import { useActionState } from "react";
import { Search } from "lucide-react";
import { findRoute, type FormState } from "@/app/actions";

const initialState: FormState = {};

export default function TrackerForm() {
  const [state, formAction, pending] = useActionState(findRoute, initialState);

  return (
    <>
      <form action={formAction} className="mt-6 flex flex-col gap-3 sm:flex-row">
        <label htmlFor="route" className="sr-only">Short link or token</label>
        <input
          id="route"
          name="route"
          type="text"
          required
          placeholder="Paste a short link or enter its token"
          className="min-w-0 flex-1 rounded-lg border border-neutral-500/20 bg-neutral-500/10 p-3 outline-0"
        />
        <button
          disabled={pending}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-500 disabled:opacity-60"
        >
          <Search size={18} /> {pending ? "Checking…" : "Track link"}
        </button>
      </form>

      {state.error && <p role="alert" className="mt-4 text-red-400">{state.error}</p>}
      {state.token && (
        <section aria-live="polite" className="mt-6 rounded-xl border border-neutral-500/20 p-5">
          <p className="text-sm text-neutral-500">Short link token</p>
          <p className="mt-1 break-all font-mono">{state.token}</p>
          <p className="mt-5 text-sm text-neutral-500">Redirects to</p>
          <a className="mt-1 block break-all text-blue-400 underline" href={state.destination} target="_blank" rel="noreferrer">
            {state.destination}
          </a>
          <p className="mt-5 text-sm text-neutral-500">Total clicks</p>
          <p className="mt-1 text-3xl font-bold">{state.uses ?? 0}</p>
        </section>
      )}
    </>
  );
}
