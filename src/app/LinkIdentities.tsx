import { motion } from 'framer-motion';
import { CreditCard, Fingerprint, Check, Plus, ShieldCheck } from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import StepIndicator from '../components/StepIndicator';
import PrimaryButton from '../components/PrimaryButton';

/**
 * Screen 6 — Link Your Identities
 * The trust-building screen. One linked, one pending — both states
 * visible so the success treatment reads. Privacy note uses a lucide
 * shield, not an emoji (build-rules: emoji only where sanctioned).
 */
export default function LinkIdentities() {
  return (
    <PhoneFrame>
      <div className="h-full w-full bg-surface-tint flex flex-col">
        <StepIndicator current={4} total={4} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-6 pt-6"
        >
          <div className="flex justify-center">
            <TamilToggle />
          </div>

          <div className="mt-10">
            <h1 className="text-h1 font-display text-ink">Link Your Identities</h1>
            <p className="text-body text-ink-2 mt-2">
              Securely link Aadhaar and PAN for one-time auto-fill across all
              services.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-3.5">
            {/* Aadhaar — verified */}
            <div className="bg-surface rounded-lg shadow-e2 p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-tvk-peach/40 flex items-center justify-center">
                <Fingerprint className="w-5 h-5 text-tvk-red" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-body font-semibold text-ink">Aadhaar Card</p>
                <p className="text-caption text-ink-3 mt-0.5 font-mono">
                  •••• •••• 3210
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-status-success/10 text-status-success px-3 py-1.5 rounded-full">
                <Check className="w-4 h-4" strokeWidth={3} />
                <span className="text-caption font-semibold">Verified</span>
              </div>
            </div>

            {/* PAN — not yet linked */}
            <div className="bg-surface rounded-lg shadow-e2 p-4 flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-surface-tint flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-ink-3" strokeWidth={2} />
              </div>
              <div className="flex-1">
                <p className="text-body font-semibold text-ink">PAN Card</p>
                <p className="text-caption text-ink-3 mt-0.5">
                  Link for one-time auto-fill
                </p>
              </div>
              <div className="flex items-center gap-1.5 bg-ink text-white px-3 py-1.5 rounded-full">
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                <span className="text-caption font-semibold">Add</span>
              </div>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-2.5 px-1">
            <ShieldCheck
              className="w-4 h-4 text-ink-3 mt-0.5 shrink-0"
              strokeWidth={2}
            />
            <p className="text-caption text-ink-3">
              End-to-end encrypted. Tamil Nadu Cyber Security Cell certified.
            </p>
          </div>

          <div className="mt-auto pb-8 pt-6">
            <PrimaryButton>Continue</PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
