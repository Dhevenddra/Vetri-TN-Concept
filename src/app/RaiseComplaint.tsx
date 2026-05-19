import { motion } from 'framer-motion';
import {
  Droplets,
  Zap,
  Route,
  Trash2,
  Map as MapIcon,
  HeartPulse,
  Shield,
  Bus,
  GraduationCap,
  Search,
} from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import ScreenHeader from '../components/ScreenHeader';
import StepIndicator from '../components/StepIndicator';
import InputField from '../components/InputField';
import SLAStamp from '../components/SLAStamp';
import PrimaryButton from '../components/PrimaryButton';
import { departments } from '../data/mockData';

const ICONS: Record<string, typeof Droplets> = {
  droplets: Droplets,
  zap: Zap,
  route: Route,
  'trash-2': Trash2,
  map: MapIcon,
  'heart-pulse': HeartPulse,
  shield: Shield,
  bus: Bus,
  'graduation-cap': GraduationCap,
};

const SELECTED = 'Water';

export default function RaiseComplaint() {
  return (
    <PhoneFrame>
      <div className="min-h-full w-full bg-surface-tint flex flex-col">
        <ScreenHeader title="Raise a Complaint" right={<TamilToggle />} />
        <StepIndicator current={1} total={3} label="Department" />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-5 pt-5"
        >
          <p className="text-body text-ink-2 mb-4">
            Which department is this about?
          </p>

          <div className="grid grid-cols-3 gap-3">
            {departments.map((d) => {
              const Icon = ICONS[d.icon] ?? Droplets;
              const active = d.label === SELECTED;
              return (
                <button
                  key={d.label}
                  type="button"
                  className={`aspect-square rounded-lg flex flex-col items-center justify-center gap-2.5 transition-all duration-120 active:scale-[0.97] ${
                    active
                      ? 'bg-surface shadow-e2 ring-2 ring-tvk-red'
                      : 'bg-surface shadow-e1'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-full flex items-center justify-center ${
                      active
                        ? 'bg-tvk-red/10 text-tvk-red'
                        : 'bg-surface-tint text-ink-2'
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={2} />
                  </span>
                  <span
                    className={`text-caption font-medium text-center leading-tight px-1 ${
                      active ? 'text-ink' : 'text-ink-2'
                    }`}
                  >
                    {d.label}
                  </span>
                </button>
              );
            })}
          </div>

          <InputField
            className="mt-5"
            placeholder="Or search a department..."
            left={<Search className="w-5 h-5 text-ink-3" strokeWidth={2} />}
          />

          <div className="mt-auto pt-6 pb-8">
            <SLAStamp className="mb-4" />
            <PrimaryButton>Continue</PrimaryButton>
          </div>
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
