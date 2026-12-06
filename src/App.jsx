import React, { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useLocation, Link } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import { api } from './services/api';
import DashboardMatches from './components/DashboardMatches';
import SearchFilterView from './components/SearchFilterView';
import KundliView from './components/KundliView';
import MessagesView from './components/MessagesView';
import ProfileDetailModal from './components/ProfileDetailModal';
import RegistrationModal from './components/RegistrationModal';
import AdminDashboard from './components/AdminDashboard';
import LoginPage from './components/LoginPage';
import {
  INITIAL_PROFILES,
  VALLALAR_MAHAMANTHIRAM,
  VALLALAR_MOTTO
} from './data/mockProfiles';
import {
  ShieldCheck,
  Sparkles,
  Lock,
  LogOut,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  Search,
  Moon,
  MessageCircle,
  UserPlus
} from 'lucide-react';

// ── Logo constant ──
const LOGO_URL = '/images/vallalar-logo.jpg';

// ── Inner App with routing hooks ──
function AppContent() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  // Master Profiles Database (loaded from FastAPI + PostgreSQL, fallback to INITIAL_PROFILES)
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);

  // Authentication State: restored from localStorage if present
  const [authSession, setAuthSession] = useState(() => {
    try {
      const saved = localStorage.getItem('vm_session');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Customer active navigation tab
  const [activeTab, setActiveTab] = useState('matches');

  // Modals state
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedProfileForModal, setSelectedProfileForModal] = useState(null);
  const [kundliProfile, setKundliProfile] = useState(null);
  const [chatPartner, setChatPartner] = useState(null);

  // User interactions
  const [shortlistedProfiles, setShortlistedProfiles] = useState([]);
  const [sentInterests, setSentInterests] = useState([]);
  const [toastMessage, setToastMessage] = useState(null);

  // Derived lists
  const approvedProfiles = profiles.filter(p => p.status === 'approved');
  const pendingProfiles = profiles.filter(p => p.status === 'pending');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchProfiles = useCallback(async (role) => {
    try {
      const data = role === 'admin'
        ? await api.getAdminProfiles()
        : await api.getProfiles();
      if (Array.isArray(data)) {
        setProfiles(data);
      }
    } catch (err) {
      console.warn('Using local fallback profiles:', err.message);
    }
  }, []);

  useEffect(() => {
    fetchProfiles(authSession?.role);
  }, [authSession?.role, fetchProfiles]);

  // Login Handlers
  const handleLoginMember = async (memberData) => {
    await fetchProfiles('member');
    const memberProfile = profiles.find(p => p.id === memberData.id) || approvedProfiles[0];
    const resolvedGender = memberData.gender || memberProfile?.gender || (memberProfile?.role === 'Bride' ? 'Female' : 'Male');
    const session = {
      role: 'member',
      id: memberData.id,
      name: memberData.name || memberProfile?.name || 'Sanmarga Member',
      gender: resolvedGender,
      profile: memberProfile
    };
    setAuthSession(session);
    localStorage.setItem('vm_session', JSON.stringify(session));
    setActiveTab('matches');
    showToast(`Signed in as ${session.name}`);
    navigate('/memberdashboard');
  };

  const handleLoginAdmin = async () => {
    await fetchProfiles('admin');
    const session = {
      role: 'admin',
      name: 'Vadalur Central Admin'
    };
    setAuthSession(session);
    localStorage.setItem('vm_session', JSON.stringify(session));
    showToast(`Admin session verified. Loading administration desk.`);
    navigate('/admindashboard');
  };

  const handleLogout = async () => {
    await api.logout();
    localStorage.removeItem('vm_session');
    setAuthSession(null);
    setSelectedProfileForModal(null);
    showToast('Signed out successfully.');
    navigate('/login');
  };

  const handleRegisterSuccess = (newProfile) => {
    setProfiles(prev => [newProfile, ...prev]);
    showToast(`Registration submitted for ${newProfile.name}. Pending Admin approval.`);
  };

  const handleApproveProfile = async (profileId) => {
    try {
      const updated = await api.approveProfile(profileId, 'Admin - Vadalur Office');
      setProfiles(prev => prev.map(p => (p.id === profileId ? updated : p)));
      showToast(`Profile ${updated.name || profileId} approved and published.`);
    } catch (err) {
      setProfiles(prev => prev.map(p => {
        if (p.id === profileId) {
          return {
            ...p,
            status: 'approved',
            approvedAt: 'Just now',
            approvedBy: 'Admin - Vadalur Office'
          };
        }
        return p;
      }));
      const target = profiles.find(p => p.id === profileId);
      showToast(`Profile ${target?.name || profileId} approved and published.`);
    }
  };

  const handleRejectProfile = async (profileId, reason) => {
    try {
      const updated = await api.rejectProfile(profileId, reason);
      setProfiles(prev => prev.map(p => (p.id === profileId ? updated : p)));
      showToast(`Profile ${updated.name || profileId} rejected.`);
    } catch (err) {
      setProfiles(prev => prev.map(p => {
        if (p.id === profileId) {
          return {
            ...p,
            status: 'rejected',
            rejectionReason: reason
          };
        }
        return p;
      }));
      const target = profiles.find(p => p.id === profileId);
      showToast(`Profile ${target?.name || profileId} rejected.`);
    }
  };

  const handleSendInterest = (profile) => {
    if (!sentInterests.includes(profile.id)) {
      setSentInterests([...sentInterests, profile.id]);
      showToast(`Interest Invitation sent to ${profile.name}`);
    } else {
      setSentInterests(sentInterests.filter(id => id !== profile.id));
      showToast(`Interest withdrawn for ${profile.name}`);
    }
  };

  const handleToggleShortlist = (profile) => {
    if (shortlistedProfiles.some(p => p.id === profile.id)) {
      setShortlistedProfiles(shortlistedProfiles.filter(p => p.id !== profile.id));
      showToast(`Removed from shortlist`);
    } else {
      setShortlistedProfiles([...shortlistedProfiles, profile]);
      showToast(`Added to shortlist`);
    }
  };

  const handleOpenKundli = (profile) => {
    setKundliProfile(profile);
    setActiveTab('kundli');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSendMessage = (profile) => {
    setChatPartner(profile);
    setActiveTab('chat');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const mockCurrentUser = authSession?.profile || approvedProfiles[0] || INITIAL_PROFILES[0];

  // Check if we're on a protected route without auth
  const isOnLogin = location.pathname === '/login' || location.pathname === '/';

  // ── Shared Header ──
  const renderHeader = () => (
    <header className="sticky top-0 z-40 bg-white border-b border-line shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Brand Logo & Title on Left */}
          <Link
            to={authSession?.role === 'admin' ? '/admindashboard' : authSession?.role === 'member' ? '/memberdashboard' : '/login'}
            className="flex items-center gap-3 cursor-pointer select-none"
          >
            <img
              src={LOGO_URL}
              alt="Vallalar Matrimony"
              className="w-11 h-11 rounded-full object-cover flex-shrink-0 shadow-xs border border-line"
            />
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg text-content-primary tracking-tight">
                  {t('brandName')}
                </span>
              </div>
              <p className="text-[11px] text-content-secondary font-tamil leading-tight mt-0.5">
                {t('brandSubtitle')}
              </p>
            </div>
          </Link>

          {/* Middle Nav: Active only for logged-in Members */}
          {authSession?.role === 'member' && (
            <nav className="hidden md:flex items-center space-x-1">
              {[
                { id: 'matches', label: t('navMatches'), icon: Sparkles },
                { id: 'search', label: t('navSearch'), icon: Search },
                { id: 'kundli', label: t('navJaatagam'), icon: Moon },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    style={isActive ? { color: '#874812', borderBottom: '2px solid #874812' } : {}}
                    className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition ${isActive ? '' : 'text-content-secondary hover:text-content-primary hover:bg-sandal-100'
                      }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Action Area */}
          <div className="flex items-center space-x-3">
            {/* Language Switcher (English / தமிழ்) */}
            <div 
              className="flex items-center rounded-lg p-0.5 border text-xs font-semibold"
              style={{ backgroundColor: '#FAF4EB', borderColor: '#EAE1D3' }}
              role="group"
              aria-label="Language switcher"
            >
              <button
                onClick={() => setLang('en')}
                className="px-2.5 py-1 rounded-md transition"
                style={{
                  backgroundColor: lang === 'en' ? '#874812' : 'transparent',
                  color: lang === 'en' ? '#fff' : '#66574A',
                }}
              >
                EN
              </button>
              <button
                onClick={() => setLang('ta')}
                className="px-2.5 py-1 rounded-md font-tamil transition"
                style={{
                  backgroundColor: lang === 'ta' ? '#874812' : 'transparent',
                  color: lang === 'ta' ? '#fff' : '#66574A',
                }}
              >
                தமிழ்
              </button>
            </div>

            {authSession && (
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <span className="text-[10px] uppercase font-semibold text-content-muted block leading-none">
                    {authSession.role === 'admin' ? t('roleAdmin') : t('roleMember')}
                  </span>
                  <span className="text-xs font-bold text-content-primary">
                    {authSession.name}
                  </span>
                </div>

                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-line hover:border-red-200 bg-white hover:bg-red-50 text-content-secondary hover:text-red-700 font-medium text-xs transition"
                  title={t('signOut')}
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t('signOut')}</span>
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );

  // ── Shared Footer ──
  const renderFooter = () => (
    <footer className="bg-white border-t border-line text-content-secondary py-10 text-xs mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-8 items-start">

          <div className="space-y-2.5">
            <div className="flex items-center gap-2.5">
              <img src={LOGO_URL} alt="Vallalar" className="w-9 h-9 rounded-full object-cover border border-line" />
              <span className="font-bold text-content-primary text-sm">
                {t('brandName')}
              </span>
            </div>
            <p className="text-xs text-content-secondary leading-relaxed">
              {t('footerDesc')}
            </p>
            <p className="text-[11px] text-content-muted font-tamil">
              "{VALLALAR_MOTTO}"
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-content-primary uppercase tracking-wider text-[11px] mb-3">
              {t('corePrinciples')}
            </h4>
            <ul className="space-y-1.5 text-content-secondary text-xs">
              <li>{t('principle1')}</li>
              <li>{t('principle2')}</li>
              <li>{t('principle3')}</li>
              <li>{t('principle4')}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-content-primary uppercase tracking-wider text-[11px] mb-3">
              {t('institutionalCenters')}
            </h4>
            <ul className="space-y-1.5 text-content-secondary text-xs">
              <li>{t('center1')}</li>
              <li>{t('center2')}</li>
              <li>{t('center3')}</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-content-primary uppercase tracking-wider text-[11px] mb-3">
              {t('followUs')}
            </h4>
            <div className="space-y-2.5 text-content-secondary text-xs">
              <a href="https://www.instagram.com/peruveli_ragasiyam/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-content-primary transition">
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" /></svg>
                <span>@peruveli_ragasiyam</span>
              </a>
              <a href="https://www.youtube.com/@pugazhenthis8663" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-content-primary transition">
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
                <span>pugazhenthis8663</span>
              </a>
              <a href="https://www.facebook.com/p/peruveli-ragasiyam-61566912755990/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-content-primary transition">
                <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
                <span>peruveli-ragasiyam</span>
              </a>
            </div>
          </div>

        </div>

        {/* Address & Contact */}
        <div className="border-t border-line pt-5 pb-2 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center text-xs text-content-secondary">
          <div className="flex items-start gap-2">
            <MapPin className="w-3.5 h-3.5 text-content-muted mt-0.5 flex-shrink-0" />
            <p className="font-tamil leading-relaxed">
              {t('addressText')}
            </p>
          </div>
          <div className="flex items-center gap-2 sm:pl-6 sm:border-l sm:border-line whitespace-nowrap">
            <Phone className="w-3.5 h-3.5 text-content-muted flex-shrink-0" />
            <span>044 2557 0770 / 99405 03056</span>
          </div>
        </div>

        <div className="border-t border-line pt-5 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-content-muted">
          <p>{t('copyright')}</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-content-secondary transition">{t('charter')}</a>
            <a href="#" className="hover:text-content-secondary transition">{t('verificationPolicy')}</a>
            <a href="#" className="hover:text-content-secondary transition">{t('confidentiality')}</a>
          </div>
        </div>

      </div>
    </footer>
  );

  // ── Login Page Route ──
  const LoginRoute = () => {
    if (authSession?.role === 'admin') return <Navigate to="/admindashboard" replace />;
    if (authSession?.role === 'member') return <Navigate to="/memberdashboard" replace />;
    return (
      <LoginPage
        onLoginMember={handleLoginMember}
        onLoginAdmin={handleLoginAdmin}
        onRegisterNewAccount={handleRegisterSuccess}
        onOpenRegisterModal={() => setIsRegisterModalOpen(true)}
        onBackToBrowse={() => {
          showToast("Authentication required to view matrimonial profiles.");
        }}
      />
    );
  };

  // ── Admin Dashboard Route ──
  const AdminRoute = () => {
    if (!authSession || authSession.role !== 'admin') return <Navigate to="/login" replace />;
    return (
      <div className="space-y-4">
        <div className="bg-white border border-line p-4 rounded-xl flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-sandal-600" />
            <span className="font-semibold text-content-primary">
              {t('adminDeskBanner')} • {t('profilesAwaitingReview', { count: pendingProfiles.length })}
            </span>
          </div>
          <span className="text-content-secondary">
            {t('adminVisibilityNote')}
          </span>
        </div>

        <AdminDashboard
          profiles={profiles}
          onApproveProfile={handleApproveProfile}
          onRejectProfile={handleRejectProfile}
          onBackToCustomerView={() => {
            handleLoginMember({ id: 'VM-801' });
          }}
        />
      </div>
    );
  };

  // ── Member Dashboard Route ──
  const MemberRoute = () => {
    if (!authSession || authSession.role !== 'member') return <Navigate to="/login" replace />;

    const memberProfile = profiles.find(p => p.id === authSession.id) || authSession.profile;
    const memberGender = (
      authSession.gender ||
      memberProfile?.gender ||
      (memberProfile?.role === 'Bride' ? 'Female' : memberProfile?.role === 'Groom' ? 'Male' : '')
    ).toLowerCase();

    const oppositeGenderMatches = approvedProfiles.filter(p => {
      const targetGender = (p.gender || '').toLowerCase();
      if (memberGender === 'female') return targetGender === 'male';
      if (memberGender === 'male') return targetGender === 'female';
      return true;
    });

    return (
      <div className="space-y-4">
        {activeTab === 'matches' && (
          <DashboardMatches
            matches={oppositeGenderMatches}
            memberGender={memberGender === 'female' ? 'Female' : 'Male'}
            onViewProfile={(p) => setSelectedProfileForModal(p)}
            onOpenKundli={handleOpenKundli}
            onSendMessage={handleSendMessage}
            onSendInterest={handleSendInterest}
            onToggleShortlist={handleToggleShortlist}
            shortlistedProfiles={shortlistedProfiles}
            sentInterests={sentInterests}
            onOpenRegisterModal={() => setIsRegisterModalOpen(true)}
          />
        )}

        {activeTab === 'search' && (
          <SearchFilterView
            matches={oppositeGenderMatches}
            onViewProfile={(p) => setSelectedProfileForModal(p)}
            onOpenKundli={handleOpenKundli}
            onSendMessage={handleSendMessage}
            onSendInterest={handleSendInterest}
            onToggleShortlist={handleToggleShortlist}
          />
        )}

        {activeTab === 'kundli' && (
          <KundliView
            profile={kundliProfile || oppositeGenderMatches[0]}
            currentUser={mockCurrentUser}
            allMatches={oppositeGenderMatches}
            onSelectMatch={(m) => setKundliProfile(m)}
          />
        )}

        {activeTab === 'chat' && (
          <MessagesView
            currentUser={mockCurrentUser}
            initialChatPartner={chatPartner || oppositeGenderMatches[0]}
          />
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-surface-main text-content-primary flex flex-col font-sans">

      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-content-primary text-white px-4 py-3 rounded-lg shadow-lg border border-content-secondary/20 text-xs font-medium flex items-center gap-2.5 animate-in slide-in-from-bottom-2 duration-200">
          <Sparkles className="w-4 h-4 text-jyothi" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      {renderHeader()}

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Routes>
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/admindashboard" element={<AdminRoute />} />
          <Route path="/memberdashboard" element={<MemberRoute />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </main>

      {/* Account Registration Modal */}
      <RegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={() => setIsRegisterModalOpen(false)}
        onRegisterSuccess={handleRegisterSuccess}
      />

      {/* Profile Detail Modal */}
      {selectedProfileForModal && (
        <ProfileDetailModal
          profile={selectedProfileForModal}
          onClose={() => setSelectedProfileForModal(null)}
          onOpenKundli={(p) => {
            setSelectedProfileForModal(null);
            handleOpenKundli(p);
          }}
          onSendInterest={handleSendInterest}
          onSendMessage={(p) => {
            setSelectedProfileForModal(null);
            handleSendMessage(p);
          }}
        />
      )}

      {/* Footer */}
      {renderFooter()}

    </div>
  );
}

// ── Root App wraps with LanguageProvider and BrowserRouter ──
export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LanguageProvider>
  );
}
