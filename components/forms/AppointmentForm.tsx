"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check } from "lucide-react";
import { appointmentSchema, type AppointmentValues } from "@/lib/schema";
import { services } from "@/data/services";

const times = ["Morning (8 to 11)", "Midday (11 to 2)", "Afternoon (2 to 5)", "Evening (5 to 7)"];
const today = new Date().toISOString().split("T")[0];

export function AppointmentForm({ onDone }: { onDone: () => void }) {
  const [sent, setSent] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const {
    register, handleSubmit, formState: { errors, isSubmitting },
  } = useForm<AppointmentValues>({ resolver: zodResolver(appointmentSchema) });

  const onSubmit = async (values: AppointmentValues) => {
    setSubmitError(null);
    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Something went wrong. Please try again.");
      }
      setSent(true);
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    }
  };

  if (sent) {
    return (
      <div className="ok show">
        <div className="ic"><Check size={38} strokeWidth={2.2} /></div>
        <h3>Request received</h3>
        <p>Thank you! Someone from our team will call you shortly to confirm your appointment.</p>
        <button className="btn btn-primary" style={{ marginTop: 24 }} onClick={onDone}>Done</button>
      </div>
    );
  }

  return (
    <>
      <div className="top">
        <span className="eyebrow">Book Appointment</span>
        <h3>Reserve your visit</h3>
        <p>Tell us a little about you and we&apos;ll confirm within one business hour.</p>
      </div>
      <form className="appt" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="f2">
          <div className="fld">
            <label>Full name</label>
            <input type="text" placeholder="Jane Doe" {...register("name")} />
            {errors.name && <span className="err-msg">{errors.name.message}</span>}
          </div>
          <div className="fld">
            <label>Phone</label>
            <input type="tel" placeholder="+1 (555) 555-0100" {...register("phone")} />
            {errors.phone && <span className="err-msg">{errors.phone.message}</span>}
          </div>
        </div>
        <div className="fld">
          <label>Email</label>
          <input type="email" placeholder="jane@example.com" {...register("email")} />
          {errors.email && <span className="err-msg">{errors.email.message}</span>}
        </div>
        <div className="f2">
          <div className="fld">
            <label>Preferred date</label>
            <input type="date" min={today} {...register("date")} />
            {errors.date && <span className="err-msg">{errors.date.message}</span>}
          </div>
          <div className="fld">
            <label>Preferred time</label>
            <select defaultValue="" {...register("time")}>
              <option value="" disabled>Select a time</option>
              {times.map((t) => <option key={t}>{t}</option>)}
            </select>
            {errors.time && <span className="err-msg">{errors.time.message}</span>}
          </div>
        </div>
        <div className="fld">
          <label>Service</label>
          <select defaultValue="" {...register("service")}>
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
          {errors.service && <span className="err-msg">{errors.service.message}</span>}
        </div>
        <div className="fld">
          <label>Message (optional)</label>
          <textarea placeholder="Anything we should know?" {...register("message")} />
        </div>
        {submitError && <span className="err-msg" role="alert">{submitError}</span>}
        <button type="submit" className="btn btn-gold" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Request appointment"}
        </button>
      </form>
    </>
  );
}
