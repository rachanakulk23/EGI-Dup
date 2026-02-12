"use client";
import Image from "next/image";
import Link from "next/link";
import {
  Compass,
  MessageSquare,
  BarChart3,
  MapPin,
  Users,
  Settings,
  HelpCircle,
} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="sticky top-0 w-64 flex-shrink-0 border-r border-slate-200 bg-white/80 p-6 backdrop-blur-xl">
          <div className="flex items-center gap-3 mb-8">
            <Image src="/logo.png" alt="Envisify" width={120} height={32} />
          </div>

          <nav className="space-y-4 text-sm">
            <NavItem
              icon={Compass}
              label="Dashboard"
              href="/dashboard"
              active
            />
            <NavItem icon={MessageSquare} label="Messages" href="/messages" />
            <NavItem
              icon={BarChart3}
              label="Ad Intelligence"
              href="/ad-intelligence"
            />
            <NavItem icon={MapPin} label="Field Ops" href="/field-ops" />
            <NavItem icon={Users} label="Influencers" href="/influencers" />
          </nav>

          <div className="mt-auto pt-10 space-y-3 text-sm text-slate-500">
            <NavItem icon={Settings} label="Settings" href="/settings" />
            <NavItem icon={HelpCircle} label="Help" href="/help" />
          </div>
        </aside>

        {/* MAIN */}
        <main className="flex-1 p-8 space-y-8">
          {/* HEADER */}
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">
              Cultural Voter Intelligence
            </h1>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
            {/* LEFT COLUMN */}
            <div className="space-y-6">
              {/* CULTURAL DEMOGRAPHICS */}
              <Card title="Cultural Demographics">
                <ProgressRow label="Latino" value={78} />
                <ProgressRow label="White" value={52} />
                <ProgressRow label="African" value={64} />
              </Card>

              {/* ISSUE CLUSTERS */}
              <Card title="Issue Clusters">
                <div className="flex items-end gap-6 pt-4">
                  <Bubble label="Immigration" size="lg" />
                  <Bubble label="Economy" size="xl" active />
                  <Bubble label="Climate" size="md" />
                  <Bubble size="sm" />
                  <Bubble size="sm" />
                </div>
              </Card>

              {/* RECENT POSTS */}
              <Card title="Recent Social Media Posts">
                <div className="grid grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-400"
                    >
                      <div className="h-16 mb-3 rounded bg-slate-100" />
                      <div className="flex justify-between text-slate-500">
                        <span>👍 Like</span>
                        <span>💬 Comment</span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>

            {/* RIGHT COLUMN */}
            <div className="space-y-6">
              {/* VOTER SEGMENTS */}
              <Card title="Voter Segments">
                <div className="flex gap-3">
                  <SegmentButton label="Culture" active />
                  <SegmentButton label="Issue" />
                  <SegmentButton label="Ideology" />
                </div>
              </Card>

              {/* SENTIMENT */}
              {/* <Card title="Sentiment Over Time">
                <div className="h-24 rounded-lg bg-gradient-to-r from-slate-200 via-slate-300 to-slate-200 opacity-60" />
              </Card> */}
              <Card title="Sentiment Over Time">
                <SentimentOverTimeChart />
              </Card>

              {/* TOP NARRATIVES */}
              <Card title="Top Narratives">
                <ol className="space-y-3 text-sm">
                  <Narrative index={1} label="Immigration" />
                  <Narrative index={2} label="Economy" />
                  <Narrative index={3} label="Healthcare" />
                </ol>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

/* ---------------- COMPONENTS ---------------- */

function NavItem({
  icon: Icon,
  label,
  href,
  active,
}: {
  icon: any;
  label: string;
  href: string;
  active?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`flex items-center gap-3 rounded-xl px-3 py-2 transition ${
        active
          ? "bg-slate-200 text-slate-900 font-semibold"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </Link>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-sm font-semibold text-slate-800">{title}</h2>
      {children}
    </div>
  );
}

function ProgressRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-3">
      <p className="mb-1 text-sm text-slate-600">{label}</p>
      <div className="h-3 rounded-full bg-slate-200">
        <div
          className="h-full rounded-full bg-slate-400"
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  );
}

function Bubble({
  label,
  size,
  active,
}: {
  label?: string;
  size: "sm" | "md" | "lg" | "xl";
  active?: boolean;
}) {
  const sizes = {
    sm: "h-10 w-10",
    md: "h-16 w-16",
    lg: "h-20 w-20",
    xl: "h-24 w-24",
  };
  return (
    <div
      className={`flex items-center justify-center rounded-full border ${
        active ? "bg-slate-300" : "bg-slate-100"
      } ${sizes[size]} text-xs text-slate-700`}
    >
      {label}
    </div>
  );
}

function SegmentButton({ label, active }: { label: string; active?: boolean }) {
  return (
    <button
      className={`rounded-xl border px-4 py-2 text-sm ${
        active
          ? "border-slate-400 bg-slate-200 text-slate-900"
          : "border-slate-200 bg-white text-slate-600"
      }`}
    >
      {label}
    </button>
  );
}

function Narrative({ index, label }: { index: number; label: string }) {
  return (
    <li className="flex items-center justify-between border-b pb-2">
      <span>
        {index}. {label}
      </span>
      <span className="text-slate-400">↗</span>
    </li>
  );
}

import { ResponsiveContainer, LineChart, Line } from "recharts";

function SentimentOverTimeChart() {
  // Generate 20 random points
  const data = Array.from({ length: 20 }, (_, i) => ({
    x: i,
    y: Math.floor(Math.random() * 100),
  }));

  return (
    <div className="h-40 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <Line type="monotone" dataKey="y" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
