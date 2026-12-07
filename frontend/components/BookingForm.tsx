"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowUpRight, CheckCircle2, CircleAlert, LoaderCircle, Mic, MicOff, X } from "lucide-react";
import { API_URL } from "@/lib/api";

type SpeechRecognitionResultLike = { 0: { transcript: string } };
type SpeechRecognitionEventLike = { results: ArrayLike<SpeechRecognitionResultLike> };
type SpeechRecognitionLike = {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;

type FormStatus =
  | { type: "idle" }
  | { type: "loading" };

type ToastMessage = { type: "success" | "error"; message: string };

const initialForm = {
  name: "",
  email: "",
  company: "",
  meetingType: "",
  budget: "",
  preferredDate: "",
  timezone: "",
  message: "",
};

export function BookingForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>({ type: "idle" });
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [portalReady, setPortalReady] = useState(false);
  const [minimumDate, setMinimumDate] = useState("");
  const [speechRecognitionSupported, setSpeechRecognitionSupported] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [speechMessage, setSpeechMessage] = useState("");
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const speechBaseTextRef = useRef("");

  useEffect(() => {
    setPortalReady(true);
    const speechWindow = window as typeof window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    setSpeechRecognitionSupported(Boolean(speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition));
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMinimumDate(tomorrow.toISOString().split("T")[0]);
    setForm((current) => ({
      ...current,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
    }));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(null), 5200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => () => recognitionRef.current?.abort(), []);

  function updateField(
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setToast((current) => current?.type === "error" ? null : current);
    if (event.target.name === "message" && isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  function toggleDictation() {
    if (!speechRecognitionSupported) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const speechWindow = window as typeof window & {
      SpeechRecognition?: SpeechRecognitionConstructor;
      webkitSpeechRecognition?: SpeechRecognitionConstructor;
    };
    const SpeechRecognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = navigator.language || document.documentElement.lang || "en-US";
    speechBaseTextRef.current = form.message;
    setSpeechMessage("");
    recognition.onresult = (event) => {
      const transcript = Array.from(event.results, (result) => result[0]?.transcript ?? "").join("");
      const baseText = speechBaseTextRef.current;
      const separator = baseText && !/\s$/.test(baseText) ? " " : "";
      setForm((current) => ({ ...current, message: `${baseText}${separator}${transcript}` }));
    };
    recognition.onerror = (event) => {
      setIsListening(false);
      setSpeechMessage(
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "Allow microphone access in your browser to dictate your message."
          : "Speech recognition stopped. You can try again or type your message."
      );
    };
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    setSpeechMessage("");
    try {
      recognition.start();
      setIsListening(true);
    } catch {
      recognitionRef.current = null;
      setIsListening(false);
      setSpeechMessage("Could not start speech recognition. Please try again.");
    }
  }

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const validationOrder = [
      { name: "name", message: "Please provide your name." },
      { name: "email", message: "Please provide your work email." },
      { name: "company", message: "Please provide your company name." },
      { name: "meetingType", message: "Please select a conversation type." },
      { name: "preferredDate", message: "Please choose a preferred date." },
      { name: "timezone", message: "Please provide your time zone." },
      { name: "message", message: "Please describe what you would like to build." },
    ];

    for (const item of validationOrder) {
      const field = formElement.elements.namedItem(item.name) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
      if (!field) continue;
      let errorMessage = field.value.trim() ? "" : item.message;

      if (!errorMessage && item.name === "email" && field.validity.typeMismatch) {
        errorMessage = "Please provide a valid work email address.";
      } else if (!errorMessage && item.name === "preferredDate" && field.validity.rangeUnderflow) {
        errorMessage = "Please choose a date from tomorrow onward.";
      } else if (!errorMessage && item.name === "message" && field.validity.tooShort) {
        errorMessage = "Please add a little more detail (at least 20 characters).";
      }

      if (errorMessage) {
        setToast({ type: "error", message: errorMessage });
        field.focus();
        return;
      }
    }
    setStatus({ type: "loading" });

    try {
      const response = await fetch(
        process.env.NODE_ENV === "production" ? "/api/bookings" : `${API_URL}/bookings`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        },
      );

      const payload = await response.json().catch(() => null);
      if (!response.ok) throw new Error(payload?.message || "Unable to send your request.");

      setStatus({ type: "idle" });
      setToast({ type: "success", message: payload?.message || "Your request was sent successfully." });
      setForm((current) => ({ ...initialForm, timezone: current.timezone }));
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to send your request.";
      setStatus({ type: "idle" });
      setToast({ type: "error", message });
    }
  }

  return (
    <>
      {portalReady && toast && createPortal(
        <div className={`toast-notification toast-${toast.type}`} role={toast.type === "error" ? "alert" : "status"}>
          {toast.type === "success" ? <CheckCircle2 className="size-5 shrink-0" /> : <CircleAlert className="size-5 shrink-0" />}
          <p className="min-w-0 flex-1 text-sm font-semibold leading-5">{toast.message}</p>
          <button aria-label="Dismiss message" className="grid size-8 shrink-0 place-items-center rounded-full transition hover:bg-black/5" onClick={() => setToast(null)} type="button">
            <X className="size-4" />
          </button>
        </div>,
        document.body
      )}
      <form
      className="grid gap-5"
      method="POST"
      noValidate
      name="portfolio-booking"
      onSubmit={submitBooking}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Your name" required>
          <input
            className="field"
            name="name"
            onChange={updateField}
            placeholder="Jane Smith"
            required
            value={form.name}
          />
        </Field>
        <Field label="Work email" required>
          <input
            className="field"
            name="email"
            onChange={updateField}
            placeholder="jane@company.com"
            required
            type="email"
            value={form.email}
          />
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Company" required>
          <input
            className="field"
            name="company"
            onChange={updateField}
            placeholder="Your company"
            required
            value={form.company}
          />
        </Field>
        <Field label="Conversation" required>
          <select
            className="field"
            name="meetingType"
            onChange={updateField}
            required
            value={form.meetingType}
          >
            <option disabled value="">Select a conversation type</option>
            <option>Project discussion</option>
            <option>Technical consultation</option>
            <option>Career conversation</option>
          </select>
        </Field>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Preferred date" required>
          <input
            className="field"
            min={minimumDate}
            name="preferredDate"
            onChange={updateField}
            required
            type="date"
            value={form.preferredDate}
          />
        </Field>
        <Field label="Project budget (optional)">
          <input
            className="field"
            name="budget"
            onChange={updateField}
            placeholder="Leave blank if undecided"
            value={form.budget}
          />
        </Field>
      </div>

      <Field label="Your timezone" required>
        <input
          className="field"
          name="timezone"
          onChange={updateField}
          placeholder="Asia/Karachi"
          required
          value={form.timezone}
        />
      </Field>

      <div className="grid gap-2 text-sm font-semibold text-white/80">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label htmlFor="booking-message">
            What would you like to build? <span className="text-[#a8b5ff]">*</span>
          </label>
          <button
            aria-label={isListening ? "Stop dictating message" : "Dictate message by speaking"}
            className="inline-flex min-h-9 items-center gap-2 rounded-full border border-[#a8b5ff]/35 bg-[#a8b5ff]/10 px-3 text-xs font-bold text-[#e4e7f0] transition hover:border-[#a8b5ff] hover:bg-[#a8b5ff] hover:text-[#17191c] disabled:cursor-not-allowed disabled:opacity-45"
            disabled={!speechRecognitionSupported}
            onClick={toggleDictation}
            title={!speechRecognitionSupported ? "Speech-to-text is not supported in this browser" : undefined}
            type="button"
          >
            {isListening ? <MicOff className="size-4" /> : <Mic className="size-4" />}
            {isListening ? "Stop dictation" : "Speak to type"}
          </button>
        </div>
        <textarea
          className="field min-h-36 resize-y"
          id="booking-message"
          minLength={20}
          name="message"
          onChange={updateField}
          placeholder="Tell me about the product, current challenge, and what a successful outcome looks like."
          required
          value={form.message}
        />
        {(isListening || speechMessage || !speechRecognitionSupported) && (
          <span aria-live="polite" className="text-xs font-normal text-white/60">
            {speechMessage || (isListening
              ? "Listening... your words will appear here."
              : "Speech-to-text is unavailable in this browser.")}
          </span>
        )}
      </div>

      <button
          className="group flex min-h-14 items-center justify-between rounded-full bg-[#a8b5ff] px-6 font-bold text-[#17191c] transition hover:bg-white disabled:cursor-wait disabled:opacity-70"
          disabled={status.type === "loading"}
          type="submit"
        >
          <span>{status.type === "loading" ? "Sending request" : "Request a conversation"}</span>
          {status.type === "loading" ? (
            <LoaderCircle className="size-5 animate-spin" />
          ) : (
            <ArrowUpRight className="size-5 transition group-hover:rotate-45" />
          )}
      </button>
      </form>
    </>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-white/80">
      <span>
        {label} {required && <span className="text-[#a8b5ff]">*</span>}
      </span>
      {children}
    </label>
  );
}
