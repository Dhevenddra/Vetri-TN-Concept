import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  LabelList,
} from 'recharts';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import ScreenHeader from '../components/ScreenHeader';
import DistrictMap, { TIERS } from '../components/DistrictMap';
import Sparkline from '../components/Sparkline';
import {
  governanceMetrics,
  governanceStats,
  districtResolutionData,
  districtMetric,
} from '../data/mockData';

const taLookup: Record<string, string> = Object.fromEntries(
  districtResolutionData.map((d) => [d.district, d.shortTa])
);

function DistrictTick({ x, y, payload }: any) {
  return (
    <g transform={`translate(${x},${y + 10})`}>
      <text
        textAnchor="middle"
        fill="#4A4F5A"
        style={{ fontSize: 9, fontWeight: 600, fontFamily: 'Inter, sans-serif' }}
      >
        {payload.value === 'Tiruchchirappalli' ? 'Tiruchi' : payload.value}
      </text>
      <text
        textAnchor="middle"
        y={12}
        fill="#8A8F9B"
        style={{ fontSize: 9, fontFamily: '"Noto Sans Tamil", sans-serif' }}
      >
        {taLookup[payload.value] ?? ''}
      </text>
    </g>
  );
}

export default function Governance() {
  const [district, setDistrict] = useState<string>('Chennai');
  const metric = governanceMetrics[0];
  const districtValue = districtMetric[district] ?? 60;

  return (
    <PhoneFrame>
      <div className="min-h-full w-full bg-surface-tint flex flex-col">
        <ScreenHeader title="Tamil Nadu Live" right={<TamilToggle />} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-5 pb-8"
        >
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 bg-tvk-red/10 px-3 py-1.5 rounded-full">
              <span className="live-dot w-2 h-2 rounded-full bg-tvk-red" />
              <span className="text-caption font-semibold text-tvk-red">
                Real-time
              </span>
            </div>
            <p className="text-caption text-ink-3">Updated just now</p>
          </div>

          {/* Metric selector */}
          <button
            type="button"
            className="mt-4 w-full flex items-center justify-between bg-surface shadow-e1 rounded-md px-4 h-12"
          >
            <span className="text-caption text-ink-3">
              Showing:{' '}
              <span className="text-body font-semibold text-ink">
                {metric.label}
              </span>
            </span>
            <ChevronDown className="w-5 h-5 text-ink-3" strokeWidth={2} />
          </button>

          {/* Interactive map */}
          <div className="mt-4 relative bg-surface rounded-lg shadow-e2 overflow-hidden">
            <DistrictMap
              height={300}
              mode="metric"
              metric={districtMetric}
              onSelect={setDistrict}
            />
            {/* Floating info card */}
            <div className="absolute top-3 right-3 bg-surface/95 backdrop-blur shadow-e2 rounded-md px-3.5 py-2.5 min-w-[120px]">
              <p className="text-caption text-ink-3">{district}</p>
              <p className="text-h2 font-display text-ink leading-none mt-1">
                {districtValue}
                <span className="text-body text-ink-3">%</span>
              </p>
              <p className="text-[10px] text-ink-3 mt-1">resolution rate</p>
            </div>
            {/* Legend — 5 discrete tiers */}
            <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-surface/85 backdrop-blur rounded-full px-2.5 py-1.5">
              <span className="text-[10px] text-ink-3">Low</span>
              <span className="flex overflow-hidden rounded-full">
                {[...TIERS].reverse().map((t) => (
                  <span
                    key={t.color}
                    className="h-2 w-4"
                    style={{ background: t.color }}
                  />
                ))}
              </span>
              <span className="text-[10px] text-ink-3">High</span>
            </div>
          </div>

          {/* Three stats */}
          <div className="grid grid-cols-3 gap-3 mt-4">
            <div className="bg-surface rounded-lg shadow-e2 p-3.5">
              <p className="text-[10px] text-ink-3 leading-tight">
                Total Complaints
              </p>
              <p className="text-body font-display text-ink mt-1">
                {governanceStats.totalComplaints}
              </p>
              <div className="mt-1">
                <Sparkline data={governanceStats.spark} width={72} height={20} />
              </div>
              <span className="inline-block mt-1.5 text-[10px] font-semibold text-ink-2 bg-surface-tint px-2 py-0.5 rounded-full">
                ↑ 4.2% vs last mo
              </span>
            </div>
            <div className="bg-surface rounded-lg shadow-e2 p-3.5">
              <p className="text-[10px] text-ink-3 leading-tight">SLA Met</p>
              <p className="text-body font-display text-ink mt-1">
                {governanceStats.slaMet}
              </p>
              <span className="inline-block mt-2 text-[10px] font-semibold text-status-success bg-status-success/10 px-2 py-0.5 rounded-full">
                ↑ on target
              </span>
            </div>
            <div className="bg-surface rounded-lg shadow-e2 p-3.5">
              <p className="text-[10px] text-ink-3 leading-tight">
                Avg Resolution
              </p>
              <p className="text-body font-display text-ink mt-1">
                {governanceStats.avgResolution}
              </p>
              <span className="inline-block mt-2 text-[10px] font-semibold text-status-success bg-status-success/10 px-2 py-0.5 rounded-full">
                ↓ 0.8d vs last mo
              </span>
            </div>
          </div>

          {/* Bar chart */}
          <div className="bg-surface rounded-lg shadow-e2 p-5 mt-4">
            <p className="text-body font-semibold text-ink">
              Top Districts by Resolution Rate
            </p>
            <div className="mt-4 -mx-2">
              <ResponsiveContainer width="100%" height={190}>
                <BarChart
                  data={districtResolutionData}
                  margin={{ top: 22, right: 8, left: 8, bottom: 4 }}
                >
                  <defs>
                    <linearGradient id="barRed" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#FF6E5C" />
                      <stop offset="100%" stopColor="#E5121C" />
                    </linearGradient>
                  </defs>
                  <XAxis
                    dataKey="district"
                    tickLine={false}
                    axisLine={false}
                    interval={0}
                    tick={<DistrictTick />}
                    height={36}
                  />
                  <Bar
                    dataKey="rate"
                    fill="url(#barRed)"
                    radius={[6, 6, 6, 6]}
                    barSize={18}
                  >
                    <LabelList
                      dataKey="rate"
                      position="top"
                      formatter={(v: number) => `${v}%`}
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        fill: '#0F1115',
                        fontFamily: 'Satoshi, Inter, sans-serif',
                      }}
                    />
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
