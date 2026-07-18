"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [reach, setReach] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const body = [
      `Name: ${name}`,
      `Phone/Email: ${reach}`,
      "",
      message,
    ].join("\n");
    const href = `mailto:sales@gmatrixindia.in?subject=${encodeURIComponent(
      "Website enquiry from " + name,
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  return (
    <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
      <label className="block">
        <span className="text-xs text-white/55">Name</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="Your name"
          className="mt-1.5 w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-accent"
        />
      </label>
      <label className="block">
        <span className="text-xs text-white/55">Phone / Email</span>
        <input
          type="text"
          value={reach}
          onChange={(e) => setReach(e.target.value)}
          required
          placeholder="How we can reach you"
          className="mt-1.5 w-full rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-accent"
        />
      </label>
      <label className="block">
        <span className="text-xs text-white/55">Message</span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
          placeholder="Tell us about your project"
          className="mt-1.5 w-full resize-y rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/35 focus:border-accent"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-md bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-accent-bright"
      >
        Email sales team
      </button>
    </form>
  );
}
