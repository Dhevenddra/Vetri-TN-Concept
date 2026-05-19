import { motion } from 'framer-motion';
import { ChevronRight, Plus, Sparkles, HeartHandshake, FileText } from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import ScreenHeader from '../components/ScreenHeader';
import HeroGradientCard from '../components/HeroGradientCard';
import Avatar from '../components/Avatar';
import PrimaryButton from '../components/PrimaryButton';
import { familyMembers, familyCombined, inr } from '../data/mockData';

const WHY = [
  { icon: Sparkles, text: "Auto-discover schemes you're collectively eligible for" },
  { icon: HeartHandshake, text: 'Track elder-care services in one place' },
  { icon: FileText, text: 'Unify household RTI requests' },
];

export default function Family() {
  return (
    <PhoneFrame>
      <div className="min-h-full w-full bg-surface-tint flex flex-col">
        <ScreenHeader title="Your Family" right={<TamilToggle />} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-5 pt-2"
        >
          <HeroGradientCard
            variant="strip"
            label={`${familyMembers.length} members linked`}
            amount={`₹${inr(familyCombined)}`}
            sub="Combined entitlements this year"
          />

          {/* Members */}
          <div className="bg-surface rounded-lg shadow-e2 mt-5 px-4">
            {familyMembers.map((m, i) => (
              <div
                key={m.name}
                className={`flex items-center gap-3.5 py-3.5 ${
                  i > 0 ? 'border-t border-black/[0.05]' : ''
                }`}
              >
                <Avatar initials={m.initials} gradient={m.color} />
                <div className="flex-1 min-w-0">
                  <p className="text-body font-medium text-ink truncate">
                    {m.name}
                    {m.isSelf && (
                      <span className="text-ink-3 font-normal"> (You)</span>
                    )}
                  </p>
                  <p className="text-caption text-ink-3 truncate mt-0.5">
                    {m.relationship} · {m.activeScheme}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-1.5">
                  <span className="text-caption font-semibold text-ink">
                    ₹{inr(m.entitlement)}
                  </span>
                  <ChevronRight className="w-4 h-4 text-ink-3" strokeWidth={2} />
                </div>
              </div>
            ))}
          </div>

          {/* CTA + consent */}
          <div className="mt-6">
            <PrimaryButton>
              <span className="inline-flex items-center gap-1.5">
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                Link a Family Member
              </span>
            </PrimaryButton>
            <p className="text-caption text-ink-3 text-center mt-2.5 px-2">
              We never share family data without consent — Section 14, TN Data
              Protection Bill
            </p>
          </div>

          {/* Why link */}
          <div className="bg-surface rounded-lg shadow-e2 p-5 mt-6">
            <p className="text-body font-semibold text-ink mb-3">
              Why link family?
            </p>
            <div className="flex flex-col gap-3.5">
              {WHY.map((w) => (
                <div key={w.text} className="flex items-start gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-tvk-peach/35 flex items-center justify-center mt-0.5">
                    <w.icon className="w-3.5 h-3.5 text-tvk-red" strokeWidth={2} />
                  </span>
                  <p className="text-caption text-ink-2 leading-relaxed pt-1">
                    {w.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex-1 min-h-[24px]" />
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
