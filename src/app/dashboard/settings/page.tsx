"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Bell,
  Lock,
  ShieldCheck,
  UserCog,
  UploadCloud,
  FileText,
  Activity,
  Trash2,
} from "lucide-react";

const toggles = [
  { label: "Email notifications", detail: "Weekly digest and alert summaries" },
  {
    label: "Slack alerts",
    detail: "Push cultural spikes and competitor moves to #marketing",
  },
  {
    label: "AI insight drops",
    detail: "Daily highlight reel with save/share actions",
  },
];

type UploadRecord = {
  id: string;
  filename: string;
  sizeBytes: number;
  uploadedAt: string; // ISO
  jobId?: string; // returned by backend if analysis is triggered
};

type JobStatus = {
  jobId: string;
  status: "queued" | "processing" | "completed" | "failed";
  progress: number; // 0-100
  message?: string;
  updatedAt?: string;
};

const LS_KEY = "envisify_upload_history_v1";

function formatBytes(bytes: number) {
  const units = ["B", "KB", "MB", "GB"];
  let i = 0;
  let val = bytes;
  while (val >= 1024 && i < units.length - 1) {
    val /= 1024;
    i++;
  }
  return `${val.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export default function SettingsPage() {
  // ----------------------------
  // Upload history (local + backend)
  // ----------------------------
  const [uploads, setUploads] = useState<UploadRecord[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  // ----------------------------
  // Progress / job tracking
  // ----------------------------
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [job, setJob] = useState<JobStatus | null>(null);
  const [isPolling, setIsPolling] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);

  // Load local history on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) setUploads(JSON.parse(raw));
    } catch {
      // ignore
    }
  }, []);

  // Persist local history
  useEffect(() => {
    try {
      localStorage.setItem(LS_KEY, JSON.stringify(uploads));
    } catch {
      // ignore
    }
  }, [uploads]);

  // Optional: load history from backend too (merge by id)
  // If you don’t have backend yet, you can delete this effect.
  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("/api/uploads", { method: "GET" });
        if (!res.ok) return;
        const serverUploads: UploadRecord[] = await res.json();

        // merge server uploads + local uploads (prefer server)
        setUploads((prev) => {
          const map = new Map<string, UploadRecord>();
          [...prev, ...serverUploads].forEach((u) => map.set(u.id, u));
          return Array.from(map.values()).sort(
            (a, b) =>
              new Date(b.uploadedAt).getTime() -
              new Date(a.uploadedAt).getTime()
          );
        });
      } catch {
        // backend not set up - fine
      }
    })();
  }, []);

  // Poll job status if selectedJobId is set
  useEffect(() => {
    if (!selectedJobId) return;

    let timer: any;
    let cancelled = false;

    const poll = async () => {
      setIsPolling(true);
      try {
        const res = await fetch(`/api/jobs/${selectedJobId}`, {
          method: "GET",
        });
        if (!res.ok) throw new Error("Failed to fetch job status");
        const data: JobStatus = await res.json();
        if (!cancelled) setJob(data);

        // stop polling if done
        if (data.status === "completed" || data.status === "failed") {
          setIsPolling(false);
          return;
        }
      } catch {
        if (!cancelled) {
          setJob(
            (prev) =>
              prev ?? {
                jobId: selectedJobId,
                status: "queued",
                progress: 0,
                message: "Waiting for status...",
              }
          );
        }
      }

      timer = setTimeout(poll, 1500);
    };

    poll();

    return () => {
      cancelled = true;
      clearTimeout(timer);
      setIsPolling(false);
    };
  }, [selectedJobId]);

  const latestUploadWithJob = useMemo(() => {
    const withJob = uploads.find((u) => u.jobId);
    return withJob ?? null;
  }, [uploads]);

  // ----------------------------
  // Upload handlers
  // ----------------------------
  const uploadFiles = async (files: FileList | File[]) => {
    setUploadError(null);
    const fileArr = Array.from(files).filter((f) =>
      f.name.toLowerCase().endsWith(".csv")
    );

    if (fileArr.length === 0) {
      setUploadError("Please select at least one .csv file.");
      return;
    }

    setIsUploading(true);
    try {
      // Upload sequentially so UI stays predictable; you can parallelize if you want.
      for (const file of fileArr) {
        const form = new FormData();
        form.append("file", file);

        // Backend should return { upload: UploadRecord } or { upload, job }
        const res = await fetch("/api/uploads", { method: "POST", body: form });
        if (!res.ok) throw new Error("Upload failed");

        const payload = await res.json();
        const upload: UploadRecord = payload.upload;

        setUploads((prev) => [upload, ...prev]);

        // If backend returns a jobId, auto-select it to show progress.
        if (upload.jobId) setSelectedJobId(upload.jobId);
      }
    } catch (e: any) {
      setUploadError(e?.message ?? "Something went wrong while uploading.");
    } finally {
      setIsUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files?.length) uploadFiles(e.dataTransfer.files);
  };

  const removeUpload = async (id: string) => {
    // Optimistic UI
    setUploads((prev) => prev.filter((u) => u.id !== id));

    // Optional backend delete
    try {
      await fetch(`/api/uploads/${id}`, { method: "DELETE" });
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 px-6 py-10 text-slate-900">
      <div className="mx-auto flex max-w-5xl flex-col gap-8">
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" /> Back to dashboard
          </Link>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-lg shadow-slate-200/60 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-600">
              Profile & workspace
            </p>
            <h1 className="text-3xl font-semibold text-slate-900">Settings</h1>
            <p className="text-sm text-slate-500">
              Manage your profile, notifications, and security controls.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-2xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-slate-400">
              Update photo
            </button>
            <button className="rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">
              Save changes
            </button>
          </div>
        </div>

        {/* Existing grid */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <section className="space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <UserCog className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">
                  Profile
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Personal information
                </h2>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="space-y-1 text-sm text-slate-600">
                First name
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none"
                  defaultValue="Natasha"
                />
              </label>
              <label className="space-y-1 text-sm text-slate-600">
                Last name
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none"
                  defaultValue="Pongonis"
                />
              </label>
              <label className="space-y-1 text-sm text-slate-600">
                Email
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none"
                  defaultValue="natasha@envisifygi.com"
                />
              </label>
              <label className="space-y-1 text-sm text-slate-600">
                Role
                <input
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm focus:border-blue-400 focus:outline-none"
                  defaultValue="Admin"
                />
              </label>
            </div>
          </section>

          <section className="space-y-4 rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <Bell className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">
                  Notifications
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Delivery preferences
                </h2>
              </div>
            </div>
            <div className="space-y-3 text-sm text-slate-600">
              {toggles.map((item) => (
                <label
                  key={item.label}
                  className="flex items-start justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
                >
                  <span>
                    <p className="font-semibold text-slate-900">{item.label}</p>
                    <p className="text-xs text-slate-500">{item.detail}</p>
                  </span>
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded border-slate-300 text-cyan-500 focus:ring-cyan-400"
                  />
                </label>
              ))}
            </div>
          </section>
        </div>

        {/* NEW: Uploads + Progress */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Upload CSVs + Past uploads */}
          <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <UploadCloud className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">
                  Data
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Upload CSVs
                </h2>
                <p className="text-sm text-slate-500">
                  Upload files for analysis and access your history.
                </p>
              </div>
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
              onDrop={onDrop}
              className="mt-4 rounded-3xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600"
            >
              <div className="flex flex-col items-center justify-center gap-2 text-center">
                <UploadCloud className="h-6 w-6 text-slate-400" />
                <p className="font-semibold text-slate-900">
                  Drag & drop CSVs here
                </p>
                <p className="text-xs text-slate-500">
                  or browse to upload (CSV only)
                </p>

                <input
                  ref={inputRef}
                  type="file"
                  accept=".csv,text/csv"
                  multiple
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files?.length) uploadFiles(e.target.files);
                  }}
                />

                <button
                  disabled={isUploading}
                  onClick={() => inputRef.current?.click()}
                  className="mt-2 rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
                >
                  {isUploading ? "Uploading..." : "Browse files"}
                </button>

                {uploadError && (
                  <p className="mt-2 text-xs font-semibold text-rose-600">
                    {uploadError}
                  </p>
                )}
              </div>
            </div>

            {/* Past uploads */}
            <div className="mt-5">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                  Past uploads
                </p>
                {latestUploadWithJob?.jobId && (
                  <button
                    className="text-xs font-semibold text-cyan-700 hover:text-cyan-900"
                    onClick={() => setSelectedJobId(latestUploadWithJob.jobId!)}
                  >
                    View latest progress
                  </button>
                )}
              </div>

              <div className="mt-3 space-y-2">
                {uploads.length === 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                    No uploads yet.
                  </div>
                ) : (
                  uploads.slice(0, 8).map((u) => (
                    <div
                      key={u.id}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm"
                    >
                      <div className="flex items-center gap-3">
                        <FileText className="h-4 w-4 text-slate-400" />
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {u.filename}
                          </p>
                          <p className="text-xs text-slate-500">
                            {formatBytes(u.sizeBytes)} ·{" "}
                            {new Date(u.uploadedAt).toLocaleString()}
                            {u.jobId ? " · Analysis started" : ""}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {u.jobId && (
                          <button
                            onClick={() => setSelectedJobId(u.jobId!)}
                            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 hover:border-slate-400"
                          >
                            Progress
                          </button>
                        )}
                        <button
                          onClick={() => removeUpload(u.id)}
                          className="rounded-full border border-slate-200 p-2 text-slate-600 hover:border-slate-400"
                          aria-label="Remove upload"
                          title="Remove"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Progress panel */}
          <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <Activity className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">
                  Analysis
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Progress
                </h2>
                <p className="text-sm text-slate-500">
                  Track queued/processing/completed state for your latest job.
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-5">
              {!selectedJobId ? (
                <div className="text-sm text-slate-600">
                  <p className="font-semibold text-slate-900">
                    No job selected
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Upload a CSV (or click{" "}
                    <span className="font-semibold">Progress</span> on an
                    uploaded file) to see status here.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                        Job
                      </p>
                      <p className="text-sm font-semibold text-slate-900">
                        {selectedJobId}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        job?.status === "completed"
                          ? "bg-emerald-50 text-emerald-700"
                          : job?.status === "failed"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {job?.status ?? "queued"}
                      {isPolling &&
                      job?.status !== "completed" &&
                      job?.status !== "failed"
                        ? " · updating"
                        : ""}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Progress</span>
                      <span className="font-semibold text-slate-700">
                        {job?.progress ?? 0}%
                      </span>
                    </div>
                    <div className="mt-2 h-2 w-full rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 transition-all"
                        style={{ width: `${job?.progress ?? 0}%` }}
                      />
                    </div>

                    {job?.message && (
                      <p className="mt-3 text-xs text-slate-600">
                        {job.message}
                      </p>
                    )}
                    {job?.updatedAt && (
                      <p className="mt-1 text-[11px] text-slate-400">
                        Last update: {new Date(job.updatedAt).toLocaleString()}
                      </p>
                    )}

                    <div className="mt-4 flex gap-2">
                      <button
                        onClick={() => setSelectedJobId(null)}
                        className="rounded-2xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:border-slate-400"
                      >
                        Clear
                      </button>
                      <button
                        onClick={() =>
                          selectedJobId && setSelectedJobId(selectedJobId)
                        } // retrigger effect
                        className="rounded-2xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:opacity-90"
                      >
                        Refresh
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        {/* Existing security + compliance */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-slate-200/60">
            <div className="flex items-center gap-3">
              <Lock className="h-5 w-5 text-slate-500" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-600">
                  Security
                </p>
                <h2 className="text-xl font-semibold text-slate-900">
                  Access controls
                </h2>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span>Two-factor authentication</span>
                <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                  Enable
                </button>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span>Single Sign-On</span>
                <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                  Connect IdP
                </button>
              </div>
              <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                <span>Workspace roles</span>
                <button className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-slate-400">
                  Manage roles
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-900/30 bg-slate-950 text-slate-100 p-6 shadow-xl shadow-slate-900/30">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-5 w-5 text-emerald-300" />
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-cyan-200">
                  Compliance
                </p>
                <h2 className="text-xl font-semibold text-white">
                  Data governance
                </h2>
              </div>
            </div>
            <div className="mt-4 space-y-2 text-sm text-slate-200">
              <p>
                SOC 2 Type II controls · Consent-first scraping · Region-aware
                exports.
              </p>
              <p>
                Contact your CSM to configure DPA, SCCs, or custom retention
                windows.
              </p>
            </div>
            <button className="mt-4 rounded-xl border border-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:border-white">
              Review legal docs
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
