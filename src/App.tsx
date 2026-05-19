import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Welcome from './app/Welcome';
import ScreenIndex from './app/ScreenIndex';
import Language from './app/Language';
import OtpVerify from './app/OtpVerify';
import BasicInfo from './app/BasicInfo';
import Location from './app/Location';
import LinkIdentities from './app/LinkIdentities';
import Home from './app/Home';
import PrivilegeCard from './app/PrivilegeCard';
import Governance from './app/Governance';
import RaiseComplaint from './app/RaiseComplaint';
import Family from './app/Family';
import Settings from './app/Settings';

export default function App() {
  const { pathname } = useLocation();
  const isIndex = pathname === '/';

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center py-12 px-4">
      {!isIndex && (
        <Link
          to="/"
          className="self-start mb-6 text-caption text-ink-3 hover:text-ink transition-colors"
        >
          ← back to all screens
        </Link>
      )}

      <Routes>
        <Route path="/" element={<ScreenIndex />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/language" element={<Language />} />
        <Route path="/otp" element={<OtpVerify />} />
        <Route path="/basic-info" element={<BasicInfo />} />
        <Route path="/location" element={<Location />} />
        <Route path="/link-identities" element={<LinkIdentities />} />
        <Route path="/home" element={<Home />} />
        <Route path="/privilege-card" element={<PrivilegeCard />} />
        <Route path="/governance" element={<Governance />} />
        <Route path="/raise-complaint" element={<RaiseComplaint />} />
        <Route path="/family" element={<Family />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </div>
  );
}
