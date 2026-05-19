import { motion } from 'framer-motion';
import {
  Bell,
  Plus,
  ArrowUpRight,
  AlertCircle,
  Clock,
  Gift,
  CheckCircle2,
  LayoutGrid,
  Droplets,
  TriangleAlert,
  ChevronRight,
  Check,
} from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import HeroGradientCard from '../components/HeroGradientCard';
import SectionLabel from '../components/SectionLabel';
import RowItem from '../components/RowItem';
import Sparkline from '../components/Sparkline';
import FloatingNav from '../components/FloatingNav';
import {
  user,
  inr,
  quickActions,
  civicPulse,
  recentActivity,
  tnLiveStats,
  liveSpark,
  trendingIssues,
} from '../data/mockData';

const QA_ICON: Record<string, typeof AlertCircle> = {
  'alert-circle': AlertCircle,
  clock: Clock,
  gift: Gift,
  'check-circle': CheckCircle2,
  grid: LayoutGrid,
};

const QA_TONE: Record<string, string> = {
  red: 'bg-tvk-red/10 text-tvk-red',
  coral: 'bg-tvk-coral/15 text-tvk-coral',
  ink: 'bg-surface-tint text-ink-2',
};

function compact(n: number): string {
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
}

export default function Home() {
  return (
    <PhoneFrame>
      <div className="min-h-full w-full bg-surface-tint flex flex-col">
        {/* Greeting row */}
        <div className="px-5 pt-3 pb-1 flex items-center justify-between">
          <div>
            <p className="text-caption text-ink-3">
              <span className="font-tamil">வணக்கம்</span>, welcome back
            </p>
            <p className="text-h2 font-display text-ink leading-tight">
              {user.name} <span className="align-middle">👋</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <TamilToggle />
            <button
              type="button"
              className="relative w-10 h-10 rounded-full bg-surface shadow-e1 flex items-center justify-center"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5 text-ink" strokeWidth={2} />
              <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-tvk-red ring-2 ring-surface" />
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col"
        >
          {/* Hero — civic pulse, not a money number */}
          <div className="px-5 pt-3">
            <HeroGradientCard
              label="Your civic pulse · May 2026"
              stats={civicPulse}
              actions={[
                { label: 'New complaint', icon: <Plus className="w-4 h-4" strokeWidth={2.5} /> },
                { label: 'Browse schemes', icon: <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} /> },
              ]}
            />
          </div>

          {/* Quick actions */}
          <div className="mt-7">
            <p className="px-5 text-caption font-semibold uppercase tracking-[0.08em] text-ink-3 mb-3">
              Quick Actions
            </p>
            <div className="flex gap-3 overflow-x-auto no-scrollbar px-5 pb-1">
              {quickActions.map((qa) => {
                const Icon = QA_ICON[qa.icon] ?? LayoutGrid;
                return (
                  <button
                    key={qa.label}
                    type="button"
                    className="shrink-0 w-[100px] h-[100px] bg-surface rounded-lg shadow-e1 flex flex-col items-center justify-center gap-2.5 transition-transform duration-120 active:scale-[0.96]"
                  >
                    <span
                      className={`w-11 h-11 rounded-full flex items-center justify-center ${QA_TONE[qa.tone]}`}
                    >
                      <Icon className="w-5 h-5" strokeWidth={2} />
                    </span>
                    <span className="text-caption font-medium text-ink text-center px-2 leading-tight">
                      {qa.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Recent activity — the app as an account of civic life */}
          <div className="px-5 mt-7">
            <SectionLabel>Recent activity</SectionLabel>
            <div className="bg-surface rounded-lg shadow-e2 px-4 divide-y divide-black/[0.05]">
              {recentActivity.map((a) => (
                <RowItem
                  key={a.id}
                  tone={a.tone}
                  icon={
                    a.icon === 'check' ? (
                      <Check className="w-[18px] h-[18px]" strokeWidth={2.5} />
                    ) : (
                      <Clock className="w-[18px] h-[18px]" strokeWidth={2} />
                    )
                  }
                  title={a.title}
                  subtitle={a.detail}
                  right={
                    a.chip ? (
                      <span
                        className={`text-caption font-semibold px-2.5 py-1 rounded-full ${
                          a.chip.tone === 'success'
                            ? 'text-status-success bg-status-success/10'
                            : 'text-status-warn bg-status-warn/12'
                        }`}
                      >
                        {a.chip.label}
                      </span>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </div>

          {/* Live Tamil Nadu */}
          <div className="px-5 mt-7">
            <div className="bg-surface rounded-lg shadow-e2 p-5">
              <div className="flex items-center gap-2">
                <span className="live-dot w-2 h-2 rounded-full bg-tvk-red" />
                <p className="text-body font-semibold text-ink">Tamil Nadu Live</p>
                <span className="text-caption text-ink-3 ml-auto">
                  {compact(tnLiveStats.citizensActive)} citizens active
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                {[
                  {
                    v: inr(tnLiveStats.complaintsResolvedToday),
                    l: 'Resolved today',
                    s: liveSpark.resolved,
                  },
                  {
                    v: inr(tnLiveStats.schemesDisbursedToday),
                    l: 'Schemes paid',
                    s: liveSpark.schemes,
                  },
                  {
                    v: inr(tnLiveStats.activeSLACases),
                    l: 'Active SLA',
                    s: liveSpark.sla,
                  },
                ].map((s) => (
                  <div key={s.l}>
                    <p className="text-h2 font-display text-ink leading-none">
                      {s.v}
                    </p>
                    <p className="text-caption text-ink-3 mt-1.5">{s.l}</p>
                    <Sparkline
                      data={s.s}
                      width={80}
                      height={22}
                      className="mt-2 w-full"
                    />
                  </div>
                ))}
              </div>
              <div className="border-t border-black/[0.05] mt-4 pt-3">
                <button
                  type="button"
                  className="flex items-center gap-1 text-caption font-semibold text-tvk-red"
                >
                  View Governance Dashboard
                  <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          </div>

          {/* Trending issues */}
          <div className="px-5 mt-5">
            <div className="bg-surface rounded-lg shadow-e2 p-5">
              <div className="flex items-center justify-between mb-1">
                <p className="text-body font-semibold text-ink">Trending Issues</p>
                <button
                  type="button"
                  className="flex items-center gap-0.5 text-caption text-ink-3"
                >
                  View all <ChevronRight className="w-4 h-4" strokeWidth={2} />
                </button>
              </div>
              {trendingIssues.map((iss, idx) => {
                const Icon = idx === 0 ? Droplets : TriangleAlert;
                return (
                  <div
                    key={iss.id}
                    className={`flex items-center gap-3.5 py-3.5 ${
                      idx > 0 ? 'border-t border-black/[0.05]' : ''
                    }`}
                  >
                    <div className="shrink-0 w-10 h-10 rounded-full bg-tvk-peach/35 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-tvk-red" strokeWidth={2} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-caption font-semibold text-ink leading-snug">
                        {iss.title}
                      </p>
                      <p className="text-caption text-ink-3 mt-0.5 flex items-center gap-1.5">
                        {iss.isLive && (
                          <span className="live-dot w-1.5 h-1.5 rounded-full bg-tvk-red" />
                        )}
                        {iss.region}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="shrink-0 text-caption font-semibold text-tvk-red bg-tvk-red/10 px-3 py-1.5 rounded-full"
                    >
                      {iss.isLive ? `Vote · ${compact(iss.votes)}` : 'View'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex-1 min-h-[20px]" />
          <FloatingNav active="home" />
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
