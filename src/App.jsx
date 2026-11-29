import React, { useState } from 'react';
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

export default function App() {
  // Master Profiles Database
  const [profiles, setProfiles] = useState(INITIAL_PROFILES);
  
  // Authentication State: null = Login Page is the landing view!
  const [authSession, setAuthSession] = useState(null); // null | { role: 'admin', name: string } | { role: 'member', id: string, name: string }

  // Customer active navigation tab
  const [activeTab, setActiveTab] = useState('matches'); // 'matches' | 'search' | 'kundli' | 'chat'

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

  // Login Handlers
  const handleLoginMember = (memberData) => {
    const memberProfile = profiles.find(p => p.id === memberData.id) || approvedProfiles[0];
    setAuthSession({
      role: 'member',
      id: memberData.id,
      name: memberProfile?.name || 'Sanmarga Member',
      profile: memberProfile
    });
    setActiveTab('matches');
    showToast(`Signed in as ${memberProfile?.name || memberData.id}`);
  };

  const handleLoginAdmin = () => {
    setAuthSession({
      role: 'admin',
      name: 'Vadalur Central Admin'
    });
    showToast(`Admin session verified. Loading administration desk.`);
  };

  const handleLogout = () => {
    setAuthSession(null);
    setSelectedProfileForModal(null);
    showToast('Signed out successfully.');
  };

  const handleRegisterSuccess = (newProfile) => {
    setProfiles(prev => [newProfile, ...prev]);
    showToast(`Registration submitted for ${newProfile.name}. Pending Admin approval.`);
  };

  const handleApproveProfile = (profileId) => {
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
  };

  const handleRejectProfile = (profileId, reason) => {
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

  return (
    <div className="min-h-screen bg-surface-main text-content-primary flex flex-col font-sans">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-content-primary text-white px-4 py-3 rounded-lg shadow-lg border border-content-secondary/20 text-sm font-medium flex items-center gap-2.5 animate-in slide-in-from-bottom-2 duration-200">
          <Sparkles className="w-4 h-4 text-brass" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* ================= SECTION 4: PROFESSIONAL HEADER REDESIGN (VALLALAR SANMARGA THEME) =================
          - White background with subtle warm sandal border (#EAE1D3).
          - Left: Vallalar Matrimony brand, Sanmarga Flag (Yellow & White 1873), and readable Tamil description.
          - Authentic Vallalar Sandalwood & Arutperunjothi accents.
      ============================================================================= */}
      <header className="sticky top-0 z-40 bg-white border-b border-line shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Brand Logo & Title on Left */}

            <div 
              onClick={() => {
                if (authSession?.role === 'member') setActiveTab('matches');
              }} 
              className="flex items-center gap-3 cursor-pointer select-none"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg flex-shrink-0 shadow-2xs bg-sandal-700 text-jyothi">
                🪔
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-lg tracking-tight text-content-primary">
                    Vallalar Matrimony
                  </span>
                </div>
                <p className="text-[11px] font-tamil leading-tight mt-0.5 text-sandal-600">
                  அருட்பெருஞ்ஜோதி ஜீவகாருண்ய திருமண சேவை
                </p>
              </div>
            </div>

            {/* Middle Nav: Active only for logged-in Members */}
            {authSession?.role === 'member' && (
              <nav className="hidden md:flex items-center space-x-1">
                {[
                  { id: 'matches', label: `Approved Matches (${approvedProfiles.length})`, icon: Sparkles },
                  { id: 'search', label: 'Search by District', icon: Search },
                  { id: 'kundli', label: 'Jaatagam & 36 Gunas', icon: Moon },
                  { id: 'chat', label: 'Messages', icon: MessageCircle },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={`relative flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-semibold transition ${
                        isActive
                          ? 'bg-sandal-700 text-white shadow-xs'
                          : 'text-content-secondary hover:text-content-primary hover:bg-sandal-100'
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
              
              {/* If NOT LOGGED IN: nothing in right header */}
              {!authSession ? (
                <div />
              ) : (
                /* If LOGGED IN: Profile pill and Sign out */
                <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                    <span className="text-[10px] uppercase font-semibold text-content-muted block leading-none">
                      {authSession.role === 'admin' ? 'Administrator' : 'Verified Member'}
                    </span>
                    <span className="text-xs font-bold text-content-primary">
                      {authSession.name}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3 h-9 rounded-lg border border-line hover:border-red-200 bg-white hover:bg-red-50 text-content-secondary hover:text-red-700 font-medium text-xs transition"
                    title="Sign Out"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}

            </div>

          </div>

          {/* Mobile Nav Strip */}
          {authSession?.role === 'member' && (
            <nav className="md:hidden flex overflow-x-auto no-scrollbar gap-1 pb-2 pt-1 border-t border-line">
              {[
                { id: 'matches', label: `Matches`, icon: Sparkles },
                { id: 'search',  label: 'Search',  icon: Search },
                { id: 'kundli',  label: 'Jaatagam', icon: Moon },
                { id: 'chat',    label: 'Messages', icon: MessageCircle },
              ].map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`flex-shrink-0 flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-sm font-semibold transition ${
                      isActive
                        ? 'bg-sandal-700 text-white'
                        : 'text-content-secondary hover:bg-sandal-100'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* VIEW 1: FIRST / DEFAULT SCREEN IS LOGIN PAGE (When not authenticated) */}
        {!authSession ? (
          <LoginPage
            onLoginMember={handleLoginMember}
            onLoginAdmin={handleLoginAdmin}
            onRegisterNewAccount={handleRegisterSuccess}
            onOpenRegisterModal={() => setIsRegisterModalOpen(true)}
            onBackToBrowse={() => {
              showToast("Authentication required to view matrimonial profiles.");
            }}
          />
        ) : authSession.role === 'admin' ? (
          /* VIEW 2: LOGGED IN AS ADMIN -> ADMIN DASHBOARD */
          <div className="space-y-6">
            <div className="bg-white border border-line p-4 rounded-xl flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-sandal-700" />
                <span className="font-semibold text-content-primary">
                  Vadalur Central Verification Desk • {pendingProfiles.length} Profile(s) Awaiting Review
                </span>
              </div>
              <span className="text-content-secondary">
                Only approved profiles are made visible to customers.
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
        ) : (
          /* VIEW 3: LOGGED IN AS MEMBER -> APPROVED PROFILES DIRECTORY */
          <div className="space-y-6">
            {activeTab === 'matches' && (
              <DashboardMatches
                matches={approvedProfiles} // ONLY APPROVED PROFILES SHOWN!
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
                matches={approvedProfiles}
                onViewProfile={(p) => setSelectedProfileForModal(p)}
                onOpenKundli={handleOpenKundli}
                onSendMessage={handleSendMessage}
                onSendInterest={handleSendInterest}
                onToggleShortlist={handleToggleShortlist}
              />
            )}

            {activeTab === 'kundli' && (
              <KundliView
                profile={kundliProfile || approvedProfiles[0]}
                currentUser={mockCurrentUser}
                allMatches={approvedProfiles}
                onSelectMatch={(m) => setKundliProfile(m)}
              />
            )}

            {activeTab === 'chat' && (
              <MessagesView
                currentUser={mockCurrentUser}
                initialChatPartner={chatPartner || approvedProfiles[0]}
              />
            )}
          </div>
        )}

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

      {/* ================= FOOTER: INSTITUTIONAL INFORMATION =================
          Institutional details moved from header to clean, professional footer
      ====================================================================== */}
      <footer className="bg-white border-t border-line text-content-secondary py-10 text-xs mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pb-8">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-start gap-x-10 gap-y-8">
            
            {/* Col 1: Brand */}
            <div className="space-y-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xl">🪔</span>
                <span className="font-bold text-content-primary text-sm">
                  Vallalar Matrimony
                </span>
              </div>
              <p className="text-xs text-content-secondary leading-relaxed">
                Samarasa Suddha Sanmarga Sathya Sangam Matrimonial Alliance. Grounded in Jeeva Karunyam and universal brotherhood.
              </p>
            </div>

            {/* Col 2: Core Principles */}
            <div>
              <h4 className="font-semibold text-content-primary uppercase tracking-wider text-xs mb-3">
                Core Principles
              </h4>
              <ul className="space-y-1.5 text-content-secondary text-xs">
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Pure Vegetarianism (Jeeva Karunyam)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Casteless Universal Fellowship</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Arutperunjothi Prayer & Annadhanam</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Simple, Ethical Family Alliance</span>
                </li>
              </ul>
            </div>

            {/* Col 3: Institutional Centers */}
            <div>
              <h4 className="font-semibold text-content-primary uppercase tracking-wider text-xs mb-3">
                Institutional Centers
              </h4>
              <ul className="space-y-1.5 text-content-secondary text-xs">
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Vadalur Head Office & Dharma Salai</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Cuddalore / Chidambaram</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-content-muted mt-1.5 flex-shrink-0" />
                  <span>Chennai & Coimbatore Desks</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Social media */}
            <div>
              <h4 className="font-semibold text-content-primary uppercase tracking-wider text-xs mb-3">
                Follow Us
              </h4>
              <div className="space-y-2.5 text-content-secondary text-xs">
                <a href="https://www.instagram.com/peruveli_ragasiyam/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-content-primary transition">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                  <span>@peruveli_ragasiyam</span>
                </a>
                <a href="https://www.youtube.com/@pugazhenthis8663" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-content-primary transition">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                  <span>pugazhenthis8663</span>
                </a>
                <a href="https://www.facebook.com/p/peruveli-ragasiyam-61566912755990/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-content-primary transition">
                  <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                  <span>peruveli-ragasiyam</span>
                </a>
              </div>
            </div>

          </div>

          {/* Address & Contact — full-width strip */}
          <div className="border-t border-line pt-6 pb-2 grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-4 items-center text-xs text-content-secondary">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 text-content-muted" />
              <p className="font-tamil leading-relaxed">
                அருள்ஜோதி அன்ன ஆலயம் (Aruljothi Anna Alayam), எண்: 33, மெயின் ரோடு, கென்னடி சதுக்கம் (Kennady Square), திரு.வி.க நகர், பெரம்பூர், சென்னை - 600011, தமிழ்நாடு.
              </p>
            </div>
            <div className="flex items-center gap-2 sm:pl-6 sm:border-l sm:border-line whitespace-nowrap">
              <Phone className="w-3.5 h-3.5 text-content-muted flex-shrink-0" />
              <span>044 2557 0770 / 99405 03056</span>
            </div>
          </div>

          <div className="border-t border-line pt-5 pb-2 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-content-muted">
            <p>© 2026 Vallalar Matrimony. Samarasa Suddha Sanmarga Sathya Sangam.</p>
            <div className="flex gap-5">
              <a href="#" className="hover:text-content-secondary transition">Jeeva Karunyam Charter</a>
              <a href="#" className="hover:text-content-secondary transition">Verification Policy</a>
              <a href="#" className="hover:text-content-secondary transition">Confidentiality</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
