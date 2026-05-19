import { useState } from 'react';
import { motion } from 'framer-motion';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import ScreenHeader from '../components/ScreenHeader';
import PillTab from '../components/PillTab';
import PrimaryButton from '../components/PrimaryButton';
import { privilegeCard, t } from '../data/mockData';

/** EMV chip illustration — drawn, never an emoji. */
function Chip() {
  return (
    <div className="w-11 h-8 rounded-[6px] bg-gradient-to-br from-[#F4D9A6] to-[#C9A052] relative overflow-hidden">
      <div className="absolute inset-0 grid grid-cols-3">
        <div className="border-r border-black/15" />
        <div className="border-r border-black/15" />
        <div />
      </div>
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-black/15" />
    </div>
  );
}

export default function PrivilegeCard() {
  const [tab, setTab] = useState('Virtual Card');

  return (
    <PhoneFrame>
      <div className="min-h-full w-full bg-surface-tint flex flex-col">
        <ScreenHeader title="Choose Card" right={<TamilToggle />} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-5"
        >
          <div className="px-1 mt-1">
            <PillTab
              options={['Virtual Card', 'Physical Card']}
              value={tab}
              onChange={setTab}
            />
          </div>

          {/* Carousel */}
          <div className="relative h-[300px] mt-4 flex items-center justify-center">
            {/* Left peek — cyan */}
            <div className="absolute left-0 w-[140px] h-[262px] rounded-2xl bg-gradient-to-br from-cyan-300 to-sky-500 -translate-x-9 scale-90 opacity-55 shadow-e2" />
            {/* Right peek — violet */}
            <div className="absolute right-0 w-[140px] h-[262px] rounded-2xl bg-gradient-to-br from-violet-400 to-fuchsia-600 translate-x-9 scale-90 opacity-55 shadow-e2" />

            {/* Center — VTNS Privilege Card */}
            <div
              className="relative w-[200px] h-[300px] rounded-2xl shadow-e3 overflow-hidden z-10"
              style={{
                background:
                  'radial-gradient(120% 95% at 50% 26%, #FFC9BC 0%, #FF8A78 32%, #FF5544 60%, #C90F18 96%)',
              }}
            >
              <div
                aria-hidden
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(80% 50% at 50% 20%, rgba(255,255,255,0.35), rgba(255,255,255,0) 60%)',
                }}
              />
              <div className="relative h-full p-4 flex flex-col">
                {/* Top: seal + wordmark */}
                <div className="flex items-start justify-between">
                  <svg viewBox="0 0 100 100" className="w-8 h-8 text-white/90">
                    <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
                    <path
                      d="M50 20 L55 42 L78 42 L59 56 L66 78 L50 64 L34 78 L41 56 L22 42 L45 42 Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span
                    className="text-white font-display font-bold tracking-[0.2em] text-body"
                    style={{ writingMode: 'vertical-rl' }}
                  >
                    {privilegeCard.wordmark}
                  </span>
                </div>

                <div className="mt-5">
                  <Chip />
                </div>

                <p className="mt-3 text-white/70 text-[10px] uppercase tracking-[0.18em]">
                  Citizen Privilege
                </p>

                <div className="mt-auto">
                  <p className="text-white/60 text-[10px] uppercase tracking-[0.14em]">
                    Card Holder
                  </p>
                  <p className="text-white font-medium text-body mt-0.5">
                    {privilegeCard.holder}
                  </p>
                  <p
                    className="text-white/80 font-mono text-[14px] mt-1.5"
                    style={{ letterSpacing: '0.15em' }}
                  >
                    TN · VTNS · 0028 4514
                  </p>
                  <p className="text-white font-mono tracking-[0.18em] text-body mt-2">
                    {privilegeCard.masked}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Customizable chip */}
          <div className="flex justify-center mt-4">
            <div className="inline-flex items-center gap-2 bg-surface shadow-e1 rounded-full pl-2 pr-3.5 py-1.5">
              <span
                className="w-4 h-4 rounded-full"
                style={{
                  background:
                    'conic-gradient(from 0deg, #FF6E5C, #F59E0B, #16A34A, #0EA5E9, #8B5CF6, #FF6E5C)',
                }}
              />
              <span className="text-caption font-semibold text-ink">
                Customizable
              </span>
            </div>
          </div>

          {/* Name + description */}
          <div className="text-center mt-3">
            <h2 className="text-h2 font-display text-ink">
              Citizen Privilege Card
            </h2>
            <p className="text-caption text-ink-3 mt-1 font-tamil">
              {t.privilegeCard}
            </p>
            <p className="text-body text-ink-2 mt-1.5 px-4">
              Pay scheme benefits contactless, in-store and online.
            </p>
          </div>

          <div className="flex-1 min-h-[12px]" />

          <p className="text-caption text-ink-3 text-center px-4 mb-3">
            Funded by your existing entitlements — no out-of-pocket cost
          </p>
          <div className="pb-8">
            <PrimaryButton variant="black">
              Apply Card · ₹{privilegeCard.issuance} issuance
            </PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
