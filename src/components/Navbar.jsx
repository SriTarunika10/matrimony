import React from 'react';
import { 
  Heart, 
  Search, 
  MessageCircle, 
  ShieldCheck, 
  Moon, 
  UserCheck, 
  UserPlus, 
  Lock, 
  Flame, 
  Sparkles,
  LogIn,
  Home
} from 'lucide-react';
import { VALLALAR_MAHAMANTHIRAM } from '../data/mockProfiles';

export default function Navbar({ 
  activeTab, 
  setActiveTab, 
  onOpenRegisterModal,
  pendingApprovalsCount = 0,
  approvedMatchesCount = 0,
  isAdminView = false,
  onGoToLogin,
  isLoginPage = false,
  currentLoggedInUser,
  onLogout
}) {
  const customerNavItems = [
    { id: 'matches', label: `Approved Matches (${approvedMatchesCount})`, icon: Sparkles },
    { id: 'search', label: 'Search by District & Star', icon: Search },
    { id: 'kundli', label: 'Jaatagam & 36 Guna Milan', icon: Moon },
    { id: 'chat', label: 'Messages / Family Call', icon: MessageCircle },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-sandal-200 shadow-xs">
      
      {/* Top Mahamanthiram bar (White & Sandal spiritual header) */}
      <div className="bg-gradient-to-r from-sandal-100 via-sandal-50 to-sandal-100 text-sandal-950 text-xs py-1.5 px-4 sm:px-8 border-b border-sandal-200/80">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2 font-medium">
            <span className="text-sm">🪔</span>
            <span className="font-serif italic font-semibold text-sandal-900 tracking-wide">
              {VALLALAR_MAHAMANTHIRAM}
            </span>
          </div>

          <div className="flex items-center space-x-3 text-[11px] text-sandal-800">
            <span className="hidden md:inline font-medium">
              🌿 Samarasa Suddha Sanmarga Sathya Sangam Matrimonial Alliance
            </span>
            <span className="hidden md:inline text-sandal-400">|</span>
            <span className="text-sandal-900 font-bold">Vadalur Head Office</span>
          </div>
        </div>
      </div>

      {/* Main navigation bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 sm:h-20">
          
          {/* Logo & Brand: Vallalar Matrimony */}
          <div 
            onClick={() => setActiveTab('matches')} 
            className="flex items-center gap-3 cursor-pointer group select-none"
          >
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-sandal-100 via-sandal-200 to-sandal-400 border-2 border-sandal-500/80 flex items-center justify-center shadow-sm group-hover:scale-105 transition">
              <span className="text-2xl">🪔</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-sandal-950">
                  Vallalar<span className="text-sandal-700 font-sans font-semibold"> Matrimony</span>
                </span>
                <span className="bg-sandal-200/80 text-sandal-900 text-[10px] font-extrabold px-2 py-0.5 rounded uppercase tracking-wider border border-sandal-300">
                  Sanmarga
                </span>
              </div>
              <p className="text-[11px] text-sandal-800 font-medium tracking-wide">
                அருட்பெருஞ்ஜோதி ஜீவகாருண்ய திருமண சேவை
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links (When in Customer View) */}
          {!isAdminView && !isLoginPage && (
            <nav className="hidden lg:flex items-center space-x-1">
              {customerNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-sandal-100 text-sandal-950 border border-sandal-300 font-bold shadow-2xs'
                        : 'text-slate-700 hover:text-sandal-950 hover:bg-sandal-50'
                    }`}
                  >
                    <Icon className={`w-4 h-4 ${isActive ? 'text-sandal-700' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          )}

          {/* Right Action Buttons */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Create Account / Register Button */}
            <button
              onClick={onOpenRegisterModal}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-sandal-100 hover:bg-sandal-200 text-sandal-950 font-bold text-xs border border-sandal-300 shadow-2xs transition"
              title="Register a new bride or groom account"
            >
              <UserPlus className="w-4 h-4 text-sandal-700" />
              <span className="hidden sm:inline">Create Account</span>
              <span className="sm:hidden">Register</span>
            </button>

            {/* Dedicated Login Page Button */}
            <button
              onClick={onGoToLogin}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs transition shadow-sm border ${
                isLoginPage
                  ? 'bg-sandal-900 text-white border-sandal-900'
                  : 'bg-white hover:bg-sandal-50 text-sandal-950 border-sandal-300'
              }`}
              title="Open Login Page"
            >
              <LogIn className="w-3.5 h-3.5 text-sandal-700" />
              <span>Login</span>
            </button>

            {/* Professional Login (Admin Desk) Direct Button */}
            <button
              onClick={() => onGoToLogin('admin')}
              className={`inline-flex items-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl font-bold text-xs transition shadow-sm border ${
                isAdminView
                  ? 'bg-emerald-800 text-white border-emerald-700'
                  : 'bg-gradient-to-r from-sandal-800 to-sandal-950 hover:from-sandal-900 hover:to-black text-white border-sandal-800'
              }`}
              title="Professional Login for Admin Verification"
            >
              <Lock className="w-3.5 h-3.5 text-amber-300" />
              <span className="hidden md:inline">Professional Login</span>
              <span className="md:hidden">Admin</span>
              
              {pendingApprovalsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-400 text-amber-950 text-[10px] flex items-center justify-center font-extrabold ml-0.5 animate-pulse">
                  {pendingApprovalsCount}
                </span>
              )}
            </button>

          </div>
        </div>

        {/* Mobile secondary navigation */}
        {!isAdminView && !isLoginPage && (
          <div className="lg:hidden flex items-center justify-around py-2 border-t border-sandal-100 overflow-x-auto no-scrollbar">
            {customerNavItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center py-1 px-2 text-[11px] font-medium whitespace-nowrap ${
                    isActive ? 'text-sandal-950 font-bold' : 'text-slate-500'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-0.5 ${isActive ? 'text-sandal-700' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        )}

      </div>
    </header>
  );
}
