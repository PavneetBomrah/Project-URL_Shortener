"use client";

import { useActionState } from "react";
import { ArrowRight, Copy, ExternalLink } from "lucide-react";
import { createShortLink, type FormState } from "@/app/actions";

const initialState: FormState = {};

export default function ShortenerForm() {
  const [state, formAction, pending] = useActionState(createShortLink, initialState);

  return (
    <div className="w-full">
      <form action={formAction} className="w-full flex flex-col">
        <label htmlFor="inputURL" className="mb-2">Paste your long link here</label>
        <input
          type="url"
          name="inputURL"
          id="inputURL"
          className="bg-neutral-500/10 outline-0 border border-neutral-500/20 rounded-lg p-3"
          placeholder="https://example.com/my-long-url"
          required
        />
        <button
          disabled={pending}
          className="w-fit mt-5 px-6 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-60 rounded-lg font-semibold text-lg flex items-center gap-2"
        >
          {pending ? "Creating link…" : "Shrink your URL"}
          {!pending && <ArrowRight strokeWidth={3} size={24} />}
        </button>
      </form>

      {state.error && <p role="alert" className="mt-4 text-red-400">{state.error}</p>}
      {state.shortUrl && (
        <section aria-live="polite" className="mt-6 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
          <p className="font-semibold text-emerald-400">Your short link is ready</p>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <a className="break-all text-blue-400 underline" href={state.shortUrl} target="_blank" rel="noreferrer">
              {state.shortUrl}
            </a>
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-lg border border-neutral-500/30 px-3 py-2 hover:bg-neutral-500/10"
              onClick={() => navigator.clipboard.writeText(state.shortUrl!)}
            >
              <Copy size={16} /> Copy
            </button>
            <a href={state.shortUrl} target="_blank" rel="noreferrer" aria-label="Open short link" className="rounded-lg border border-neutral-500/30 p-2 hover:bg-neutral-500/10">
              <ExternalLink size={16} />
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
