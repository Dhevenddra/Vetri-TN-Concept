import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import StepIndicator from '../components/StepIndicator';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import { user } from '../data/mockData';

/**
 * Screen 4 — Basic Information
 * "Other" replaces siren.uix's "Transgender" — a deliberate civic-respect
 * detail. Calm selection (ink fill), red kept for the CTA only.
 */
const GENDERS = ['Male', 'Female', 'Other'];

export default function BasicInfo() {
  const [gender, setGender] = useState('Female');
  return (
    <PhoneFrame>
      <div className="h-full w-full bg-surface-tint flex flex-col">
        <StepIndicator current={2} total={4} />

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
            <h1 className="text-h1 font-display text-ink">Basic Information</h1>
            <p className="text-body text-ink-2 mt-2">
              We use this to personalize services and entitlements.
            </p>
          </div>

          <div className="mt-8 flex flex-col gap-5">
            <InputField label="Full Name" value={user.fullName} />
            <InputField
              label="Date of Birth"
              value="14 / 03 / 1996"
              trailing={<Calendar className="w-5 h-5" strokeWidth={2} />}
            />

            <div>
              <label className="block text-caption font-medium text-ink-3 mb-1.5 px-1">
                Gender
              </label>
              <div className="flex gap-2.5">
                {GENDERS.map((g) => {
                  const active = g === gender;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`flex-1 py-3.5 rounded-md text-caption font-semibold transition-all duration-120 active:scale-[0.96] ${
                        active
                          ? 'bg-ink text-white shadow-e2'
                          : 'bg-surface text-ink-2 shadow-e1'
                      }`}
                    >
                      {g}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-auto pb-8">
            <PrimaryButton>Continue</PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
