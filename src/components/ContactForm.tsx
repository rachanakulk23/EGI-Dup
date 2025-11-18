'use client'
import React, { useState } from "react";

type FormValues = {
  company: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  inquiry: string;
  message: string;
  subscribe: boolean;
};

export default function ContactSection({
  onSubmit,
}: {
  onSubmit?: (values: FormValues) => void;
}) {
  const [values, setValues] = useState<FormValues>({
    company: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    inquiry: "",
    message: "",
    subscribe: false,
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
    const { name, value, type } = target;
    const nextValue = type === "checkbox" && target instanceof HTMLInputElement ? target.checked : value;
    setValues((v) => ({ ...v, [name]: nextValue }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit?.(values);
  }

  return (
    <section className="rounded-lg w-full bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        {/* Headline */}
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight text-blue-700 md:text-3xl">
            Discover how EGI can help
          </h2>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Please fill out the form below and a representative will contact you for more information.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1fr)_360px] md:items-start">
          {/* Form card */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Company */}
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Company/Organization<span className="text-rose-600">*</span>
                </label>
                <input
                  name="company"
                  value={values.company}
                  onChange={handleChange}
                  required
                  placeholder="Company Name"
                  className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder-slate-400 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              {/* First/Last */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    First Name<span className="text-rose-600">*</span>
                  </label>
                  <input
                    name="firstName"
                    value={values.firstName}
                    onChange={handleChange}
                    required
                    placeholder="First name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Last Name<span className="text-rose-600">*</span>
                  </label>
                  <input
                    name="lastName"
                    value={values.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Last name"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              {/* Email/Phone */}
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Email<span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={handleChange}
                    required
                    placeholder="Email"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700">
                    Phone number<span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={values.phone}
                    onChange={handleChange}
                    required
                    placeholder="Phone"
                    className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                  />
                </div>
              </div>

              {/* Inquiry Type */}
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Inquiry Type<span className="text-rose-600">*</span>
                </label>
                <select
                  name="inquiry"
                  value={values.inquiry}
                  onChange={handleChange}
                  required
                  className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                >
                  <option value="">--- Please select ---</option>
                  <option>General Question</option>
                  <option>Training Inquiry</option>
                  <option>Speaking Engagement</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-slate-700">
                  Message
                </label>
                <textarea
                  name="message"
                  value={values.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Comments or Questions"
                  className="mt-1 w-full resize-y rounded-lg border border-slate-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
                />
              </div>

              {/* Subscribe */}
              <label className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="checkbox"
                  name="subscribe"
                  checked={values.subscribe}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-slate-300 text-purple-600 focus:ring-purple-400"
                />
                <span>Subscribe to receive EGI newsletter/updates</span>
              </label>

              {/* Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-300"
                >
                  Send message
                </button>
              </div>
            </form>
          </div>

          {/* Sidebar info */}
          <aside className="space-y-6">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Office
              </h4>
              <p className="mt-1 text-sm font-medium text-slate-900">
                Envisify Global Intelligence, LLC
              </p>
              <p className="text-sm text-slate-600">
                4200 Regent St Ste 200
                <br />
                Columbus, OH 43219
              </p>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Contact
              </h4>
              <a
                href="tel:+16149445155"
                className="mt-1 inline-block text-sm font-semibold text-blue-700 hover:underline"
              >
                (614) 944-5155
              </a>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Business Hours
              </h4>
              <p className="mt-1 text-sm text-slate-600">
                Monday - Friday
                <br />
                9am - 6pm US Eastern
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              {/* Social icons (simple SVGs) */}
              <a
                href="#"
                aria-label="LinkedIn"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM0 8.98h5V24H0zM8.34 8.98H13v2.05h.07c.65-1.23 2.24-2.52 4.6-2.52 4.92 0 5.83 3.24 5.83 7.45V24h-5v-6.64c0-1.58-.03-3.61-2.2-3.61-2.2 0-2.53 1.72-2.53 3.5V24h-5z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M7 2C4.24 2 2 4.24 2 7v10c0 2.76 2.24 5 5 5h10c2.76 0 5-2.24 5-5V7c0-2.76-2.24-5-5-5H7zm10 2c1.66 0 3 1.34 3 3v10c0 1.66-1.34 3-3 3H7c-1.66 0-3-1.34-3-3V7c0-1.66 1.34-3 3-3h10zm-5 3.5A5.5 5.5 0 1112 18.5 5.5 5.5 0 0112 7.5zm0 2A3.5 3.5 0 1015.5 13 3.5 3.5 0 0012 9.5zM18 6.25a1.25 1.25 0 11-1.25 1.25A1.25 1.25 0 0118 6.25z" />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-700 transition hover:bg-slate-200"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                  <path d="M22 12.07C22 6.49 17.52 2 11.94 2S2 6.49 2 12.07c0 5 3.66 9.15 8.44 9.93v-7.02H7.9v-2.91h2.54v-2.22c0-2.5 1.49-3.89 3.78-3.89 1.1 0 2.25.2 2.25.2v2.48h-1.27c-1.25 0-1.64.78-1.64 1.58v1.85h2.79l-.45 2.91h-2.34V22c4.78-.78 8.44-4.93 8.44-9.93z" />
                </svg>
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
