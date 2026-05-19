import { motion } from 'framer-motion';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import StepIndicator from '../components/StepIndicator';
import PrimaryButton from '../components/PrimaryButton';
import { user } from '../data/mockData';

/**
 * Screen 3 — OTP Verification
 * The detail screen. 6 cells, e1 lift, a red accent + blinking caret on
 * the active cell — the small polish that sells the whole system.
 */
const CELLS = ['4', '2', '6', '0', '', ''];
const ACTIVE_INDEX = 4;

export default function OtpVerify() {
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
            <h1 className="text-h1 font-display text-ink">OTP Verification</h1>
            <p className="text-body text-ink-2 mt-2">
              Enter the verification code sent to your mobile ending with{' '}
              <span className="font-semibold text-ink">{user.mobileTail}</span>.
            </p>
          </div>

          <div className="flex justify-between mt-9">
            {CELLS.map((digit, i) => {
              const active = i === ACTIVE_INDEX;
              return (
                <div
                  key={i}
                  className={`relative w-[50px] h-[60px] rounded-md bg-surface shadow-e1 flex items-center justify-center transition-all duration-120 ${
                    active ? 'ring-2 ring-tvk-red/70' : 'ring-1 ring-black/[0.03]'
                  }`}
                >
                  {digit && (
                    <span className="text-h2 font-semibold text-ink">{digit}</span>
                  )}
                  {active && (
                    <span className="caret-blink w-[2px] h-7 bg-tvk-red rounded-full" />
                  )}
                  {active && (
                    <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-5 h-[3px] rounded-full bg-tvk-red" />
                  )}
                </div>
              );
            })}
          </div>

          <p className="text-caption text-ink-3 mt-6 text-center">
            Didn&apos;t get the code?{' '}
            <span className="text-ink-2">
              Resend in <span className="font-mono font-medium text-ink">00:54</span>
            </span>
          </p>

          <div className="mt-auto pb-8">
            <PrimaryButton>Verify</PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
