import { Link } from 'react-router-dom';

const SCREENS = [
  { num: '01', slug: 'welcome', title: 'Welcome', status: 'done' },
  { num: '02', slug: 'language', title: 'Language & Mobile', status: 'done' },
  { num: '03', slug: 'otp', title: 'OTP Verification', status: 'done' },
  { num: '04', slug: 'basic-info', title: 'Basic Information', status: 'done' },
  { num: '05', slug: 'location', title: 'Your Location (District + Area)', status: 'done' },
  { num: '06', slug: 'link-identities', title: 'Link Your Identities', status: 'done' },
  { num: '07', slug: 'home', title: 'Home — the hero screen', status: 'done' },
  { num: '08', slug: 'privilege-card', title: 'Citizen Privilege Card', status: 'done' },
  { num: '09', slug: 'governance', title: 'Governance Dashboard (TN map)', status: 'done' },
  { num: '10', slug: 'raise-complaint', title: 'Raise a Complaint', status: 'done' },
  { num: '11', slug: 'family', title: 'Family / Connect', status: 'done' },
  { num: '12', slug: 'settings', title: 'Settings', status: 'done' },
];

export default function ScreenIndex() {
  return (
    <div className="max-w-3xl w-full">
      <div className="mb-10">
        <h1 className="text-display text-ink">Vetri TN</h1>
        <p className="text-body text-ink-2 mt-2">
          Design concept for a citizen-first Tamil Nadu super-app. 12 mobile
          screens at 390×844. Light mode. Light gradients, surgical red.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {SCREENS.map((s) => {
          const isDone = s.status === 'done';
          return (
            <Link
              key={s.slug}
              to={isDone ? `/${s.slug}` : '#'}
              className={`flex items-center justify-between rounded-lg p-4 bg-surface shadow-e1 transition-all duration-120 ${
                isDone ? 'hover:shadow-e2' : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-caption text-ink-3">{s.num}</span>
                <span className="text-body font-medium text-ink">{s.title}</span>
              </div>
              <span
                className={`text-caption px-2.5 py-0.5 rounded-full ${
                  isDone
                    ? 'bg-status-success/10 text-status-success'
                    : 'bg-surface-tint text-ink-3'
                }`}
              >
                {isDone ? 'ready' : 'todo'}
              </span>
            </Link>
          );
        })}
      </div>

      <p className="text-caption text-ink-3 mt-12 text-center">
        Take screenshots at 390×844 with 2x DPR. Final exports go in{' '}
        <code className="font-mono">public/exports/</code>.
      </p>
    </div>
  );
}
