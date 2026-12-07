"use client";

import { FormEvent, useState } from "react";
import { CONSULTATION_TOPICS } from "@/data/smartycraftData";

interface ConsultationModalProps {
  isOpen: boolean;
  initialTopic: string;
  onClose: () => void;
}

export default function ConsultationModal({
  isOpen,
  initialTopic,
  onClose,
}: ConsultationModalProps) {
  const resolvedInitialTopic = initialTopic || "General Consultation";

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(resolvedInitialTopic);
  const [goals, setGoals] = useState("");
  const [prevKey, setPrevKey] = useState(`${isOpen}-${resolvedInitialTopic}`);

  const currentKey = `${isOpen}-${resolvedInitialTopic}`;
  if (currentKey !== prevKey) {
    setPrevKey(currentKey);
    setTopic(resolvedInitialTopic);
    if (isOpen) {
      setSubmitted(false);
    }
  }

  if (!isOpen) return null;

  const topicOptions = Array.from(new Set([...CONSULTATION_TOPICS, topic]));

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setGoals("");
    onClose();
  };

  return (
    <div
      id="consultation-modal"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="relative w-full max-w-lg rounded-2xl bg-[#faf9f5] text-zinc-900 p-6 sm:p-8 shadow-2xl border border-zinc-200">
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-zinc-200/70 hover:bg-zinc-300 flex items-center justify-center text-zinc-700 cursor-pointer transition-colors"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>

        {!submitted ? (
          <div>
            <span className="inline-block text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-sky-100 text-sky-800 mb-3">
              Start a Conversation
            </span>
            <h3
              id="modal-title"
              className="font-heading text-2xl sm:text-3xl font-extrabold text-slate-950"
            >
              Book your AI &amp; Product Strategy Call
            </h3>
            <p className="mt-2 text-sm text-zinc-600">
              Tell us about your initiative and our engineering leadership team will respond within 24
              hours.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-950"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-950"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-1.5">
                    Focus Area
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-950"
                  >
                    {topicOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-zinc-700 mb-1.5">
                  Project Goals
                </label>
                <textarea
                  rows={3}
                  required
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  placeholder="Briefly describe what you're building, timeline, and key outcomes..."
                  className="w-full rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm focus:outline-none focus:border-slate-950"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 hover:bg-slate-800 text-white font-heading font-semibold py-3.5 px-6 text-sm sm:text-base transition-all cursor-pointer shadow-md"
              >
                <span>Request Consultation</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  className="w-4 h-4"
                >
                  <path d="M6 18 17.5 6.5" />
                  <path d="M8.5 6.5h9v9" />
                </svg>
              </button>
            </form>
          </div>
        ) : (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <h4 className="font-heading text-2xl font-bold text-slate-950">Inquiry Received</h4>
            <p className="text-sm text-zinc-600 max-w-sm mx-auto">
              Thank you for reaching out to SmartyCraft. A principal solutions architect will follow
              up with you shortly.
            </p>
            <button
              type="button"
              onClick={handleResetAndClose}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-slate-950 text-white px-7 py-2.5 text-sm font-semibold cursor-pointer"
            >
              Back to SmartyCraft
            </button>
          </div>
        )}
      </div>
    </div>
  );
}