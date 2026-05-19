import { motion } from 'framer-motion';
import { ChevronDown, Lock } from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import StepIndicator from '../components/StepIndicator';
import InputField from '../components/InputField';
import PrimaryButton from '../components/PrimaryButton';
import DistrictMap from '../components/DistrictMap';
import { user } from '../data/mockData';

/**
 * Screen 5 — Your Location
 * The TN map makes its quiet first appearance: the system proves it
 * knows the state district-by-district. siren.uix has no equivalent —
 * this is the differentiator, kept calm here, loud on the dashboard.
 */
export default function Location() {
  return (
    <PhoneFrame>
      <div className="h-full w-full bg-surface-tint flex flex-col">
        <StepIndicator current={3} total={4} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-6 pt-6"
        >
          <div className="flex justify-center">
            <TamilToggle />
          </div>

          <div className="mt-8">
            <h1 className="text-h1 font-display text-ink">Your Location</h1>
            <p className="text-body text-ink-2 mt-2">
              Helps us tailor schemes to your district.
            </p>
          </div>

          <div className="mt-4 rounded-lg bg-surface shadow-e1 overflow-hidden">
            <DistrictMap
              height={158}
              mode="select"
              selected={user.district}
              scaleK={11}
            />
            <div className="px-4 py-2.5 border-t border-black/[0.04] flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-sm bg-tvk-red" />
              <span className="text-caption text-ink-2">
                <span className="font-semibold text-ink">{user.district}</span>
                <span className="font-tamil text-ink-3"> · {user.districtTa}</span>
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-3.5">
            <InputField
              label="State"
              value="Tamil Nadu"
              trailing={<Lock className="w-4 h-4" strokeWidth={2} />}
            />
            <InputField
              label="District"
              value={user.district}
              trailing={<ChevronDown className="w-5 h-5" strokeWidth={2} />}
            />
            <InputField label="Area / Village" value={user.area} active />
          </div>

          <div className="mt-auto pb-7 pt-5">
            <PrimaryButton>Continue</PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
