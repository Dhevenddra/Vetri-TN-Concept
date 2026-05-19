import { motion } from 'framer-motion';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import StepIndicator from '../components/StepIndicator';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { user } from '../data/mockData';

/**
 * Screen 2 — Language & Mobile
 * Entry point. Centered language toggle (onboarding exception), then a
 * single mobile field. siren.uix does this flat; we add the step rail,
 * the soft cream field, e1 lift, and a live caret.
 */
export default function Language() {
  const localNumber = user.mobile.replace('+91 ', '');

  return (
    <PhoneFrame>
      <div className="h-full w-full bg-surface-tint flex flex-col">
        <StepIndicator current={1} total={4} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-6 pt-6"
        >
          <div className="flex justify-center">
            <TamilToggle />
          </div>

          <div className="mt-12">
            <h1 className="text-h1 font-display text-ink">Verify Mobile Number</h1>
            <p className="text-body text-ink-2 mt-2">
              Enter your mobile number to get started with your civic journey.
            </p>
          </div>

          <InputField
            className="mt-8"
            label="Mobile Number"
            value={localNumber}
            active
            left={
              <span className="flex items-center gap-2 pr-3 mr-1 border-r border-black/[0.08]">
                <svg
                  width="18"
                  height="13"
                  viewBox="0 0 18 13"
                  className="rounded-[2px] ring-1 ring-black/10 shrink-0"
                  aria-hidden
                >
                  <rect width="18" height="13" fill="#fff" />
                  <rect width="18" height="4.333" fill="#FF9933" />
                  <rect y="8.667" width="18" height="4.333" fill="#138808" />
                  <circle
                    cx="9"
                    cy="6.5"
                    r="1.6"
                    fill="none"
                    stroke="#000080"
                    strokeWidth="0.6"
                  />
                </svg>
                <span className="text-body font-medium text-ink">+91</span>
              </span>
            }
          />

          <p className="text-caption text-ink-3 mt-3 px-1">
            By continuing you agree to the{' '}
            <span className="text-ink-2 font-medium underline decoration-ink-3/40 underline-offset-2">
              Citizen Services Charter
            </span>
          </p>

          <div className="mt-auto pb-8">
            <PrimaryButton>Verify Mobile Number</PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
