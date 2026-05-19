import { motion } from 'framer-motion';
import {
  BadgeCheck,
  User,
  Fingerprint,
  Users,
  CreditCard,
  Languages,
  Bell,
  ScanFace,
  Moon,
  ShieldCheck,
  Activity,
  ScrollText,
  LifeBuoy,
  MessageCircle,
  FileText,
  Lock,
  Info,
} from 'lucide-react';
import PhoneFrame from '../components/PhoneFrame';
import TamilToggle from '../components/TamilToggle';
import ScreenHeader from '../components/ScreenHeader';
import SectionLabel from '../components/SectionLabel';
import RowItem from '../components/RowItem';
import Avatar from '../components/Avatar';
import { user, consentLog } from '../data/mockData';

function Switch({ on = false, disabled = false }: { on?: boolean; disabled?: boolean }) {
  return (
    <span
      className={`w-11 h-6 rounded-full p-0.5 flex items-center transition-colors duration-200 ${
        on ? 'bg-status-success' : 'bg-ink-3/30'
      } ${disabled ? 'opacity-40' : ''}`}
    >
      <span
        className={`w-5 h-5 rounded-full bg-white shadow-e1 transition-transform duration-200 ${
          on ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </span>
  );
}

const iconCls = 'w-[18px] h-[18px]';

function Group({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-surface rounded-lg shadow-e2 px-4 divide-y divide-black/[0.05]">
      {children}
    </div>
  );
}

export default function Settings() {
  return (
    <PhoneFrame>
      <div className="min-h-full w-full bg-surface-tint flex flex-col">
        <ScreenHeader title="Settings" right={<TamilToggle />} />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col px-5 pt-2"
        >
          {/* Profile chip */}
          <div className="bg-surface rounded-lg shadow-e2 p-4 flex items-center gap-4">
            <Avatar initials={user.initials} size={52} />
            <div className="flex-1 min-w-0">
              <p className="text-body font-semibold text-ink">{user.fullName}</p>
              <p className="text-caption text-ink-3 mt-0.5 font-mono">
                {user.citizenId}
              </p>
            </div>
            <div className="flex items-center gap-1 text-tvk-red">
              <BadgeCheck className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-caption font-semibold">Verified</span>
            </div>
          </div>

          {/* Account */}
          <div className="mt-6">
            <SectionLabel>Account</SectionLabel>
            <Group>
              <RowItem icon={<User className={iconCls} />} title="Personal Information" />
              <RowItem
                icon={<Fingerprint className={iconCls} />}
                title="Linked Identities"
                subtitle="Aadhaar · PAN · Voter ID · DigiLocker"
              />
              <RowItem
                icon={<Users className={iconCls} />}
                title="Family Members"
                subtitle="4 linked"
              />
              <RowItem
                icon={<CreditCard className={iconCls} />}
                title="Privilege Card"
                right={
                  <span className="text-caption font-semibold text-status-success bg-status-success/10 px-2.5 py-1 rounded-full">
                    Active
                  </span>
                }
              />
            </Group>
          </div>

          {/* Preferences */}
          <div className="mt-6">
            <SectionLabel>Preferences</SectionLabel>
            <Group>
              <RowItem
                icon={<Languages className={iconCls} />}
                title="Language"
                subtitle={<span className="font-tamil">Switch to தமிழ்</span>}
                right={<span className="text-caption text-ink-3">English</span>}
              />
              <RowItem
                icon={<Bell className={iconCls} />}
                title="Notifications"
                subtitle="Schemes, complaints, SLA alerts"
                right={<Switch on />}
                noChevron
              />
              <RowItem
                icon={<ScanFace className={iconCls} />}
                title="Biometric Login"
                right={<Switch on />}
                noChevron
              />
              <RowItem
                icon={<Moon className={iconCls} />}
                title="Dark Mode"
                subtitle="Coming soon"
                right={<Switch disabled />}
                noChevron
              />
            </Group>
          </div>

          {/* Privacy & Security */}
          <div className="mt-6">
            <SectionLabel>Privacy &amp; Security</SectionLabel>
            <Group>
              <RowItem
                icon={<ShieldCheck className={iconCls} />}
                title="Data Sharing Controls"
              />
              <RowItem
                icon={<Activity className={iconCls} />}
                title="Login Activity"
              />
            </Group>

            {/* Section 14 Consent Log — the civic-intelligent detail */}
            <div className="bg-surface rounded-lg shadow-e2 px-4 mt-3">
              <div className="flex items-center gap-3.5 py-3.5 border-b border-black/[0.05]">
                <span className="w-10 h-10 rounded-full bg-tvk-peach/35 flex items-center justify-center shrink-0">
                  <ScrollText className="w-[18px] h-[18px] text-tvk-red" strokeWidth={2} />
                </span>
                <div className="flex-1">
                  <p className="text-body font-medium text-ink">
                    Section 14 Consent Log
                  </p>
                  <p className="text-caption text-ink-3 mt-0.5">
                    Every department that accessed your data
                  </p>
                </div>
              </div>
              {consentLog.map((c) => (
                <div
                  key={c.dept}
                  className="flex items-center gap-3 py-3 border-b border-black/[0.05] last:border-b-0"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-caption font-semibold text-ink truncate">
                      {c.dept}
                    </p>
                    <p className="text-[11px] text-ink-3 truncate">
                      {c.purpose} · {c.date}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="shrink-0 text-caption font-semibold text-tvk-red bg-tvk-red/10 px-3 py-1.5 rounded-full"
                  >
                    Revoke
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Support */}
          <div className="mt-6">
            <SectionLabel>Support</SectionLabel>
            <Group>
              <RowItem icon={<LifeBuoy className={iconCls} />} title="Help Center" />
              <RowItem
                icon={<MessageCircle className={`${iconCls} text-status-success`} />}
                title="WhatsApp Support"
                subtitle="Avg reply 12 min"
              />
              <RowItem
                icon={<FileText className={iconCls} />}
                title="Right to Information"
                subtitle="File an RTI request"
              />
            </Group>
          </div>

          {/* About */}
          <div className="mt-6">
            <SectionLabel>About</SectionLabel>
            <Group>
              <RowItem icon={<FileText className={iconCls} />} title="Terms & Charter" />
              <RowItem icon={<Lock className={iconCls} />} title="Privacy Policy" />
              <RowItem
                icon={<Info className={iconCls} />}
                title="App Version"
                right={<span className="text-caption text-ink-3">1.0.0 · Concept</span>}
                noChevron
              />
            </Group>
          </div>

          <div className="flex-1 min-h-[28px]" />
        </motion.div>
      </div>
    </PhoneFrame>
  );
}
