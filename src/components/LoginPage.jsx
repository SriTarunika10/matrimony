import React, { useState } from 'react';
import { 
  User, 
  ShieldCheck, 
  KeyRound, 
  Eye, 
  EyeOff, 
  ArrowRight,
  Upload,
  CheckCircle2,
  AlertCircle,
  Check,
  Flame
} from 'lucide-react';
import { VALLALAR_MOTTO, VALLALAR_MAHAMANTHIRAM } from '../data/mockProfiles';
import { useLanguage } from '../context/LanguageContext';
import { api } from '../services/api';

export default function LoginPage({ 
  onLoginMember, 
  onLoginAdmin, 
  onRegisterNewAccount,
  onOpenRegisterModal,
  onBackToBrowse 
}) {
  const { lang, t } = useLanguage();
  const [authMode, setAuthMode] = useState('login');
  const [loginRole, setLoginRole] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const [adminEmail, setAdminEmail] = useState('admin@vallalarmatrimony.com');
  const [adminPassword, setAdminPassword] = useState('vadalur@2026');
  const [memberId, setMemberId] = useState('VM-801');
  const [memberPassword, setMemberPassword] = useState('password123');
  const [rememberMe, setRememberMe] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    if (loginRole === 'admin') {
      if (!adminEmail.trim() || !adminPassword.trim()) {
        setErrorMessage('Please enter your Admin Email/ID and Passkey.');
        return;
      }
      setErrorMessage('');
      setIsSubmitting(true);
      try {
        const res = await api.login(adminEmail.trim(), adminPassword.trim());
        if (res.role !== 'admin') {
          setErrorMessage('This account does not have Admin privileges.');
          setIsSubmitting(false);
          return;
        }
        onLoginAdmin(res);
      } catch (err) {
        setErrorMessage(err.message || 'Invalid Admin credentials.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      if (!memberId.trim() || !memberPassword.trim()) {
        setErrorMessage('Please enter your Matrimony ID / Mobile Number and Password.');
        return;
      }
      setErrorMessage('');
      setIsSubmitting(true);
      try {
        const res = await api.login(memberId.trim(), memberPassword.trim());
        onLoginMember({ id: res.member_id || memberId.trim(), name: res.name, gender: res.gender });
      } catch (err) {
        setErrorMessage(err.message || 'Invalid Matrimony ID or Password.');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-140px)] flex items-center justify-center py-6 px-4 sm:px-6">

      <div className="w-full max-w-4xl bg-white rounded-xl shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12" style={{border: '1px solid #EAE1D3'}}>

        {/* ===== LEFT PANEL ===== */}
        <div className="hidden lg:flex lg:col-span-5 p-8 flex-col justify-between border-r border-line" style={{backgroundColor: '#FAF4EB'}}>

          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <img 
                src="/images/vallalar-logo.jpg" 
                alt="Vallalar Matrimony" 
                className="w-12 h-12 rounded-full object-cover shadow-xs border border-line"
              />
              <div>
                <h1 className="text-base font-bold leading-tight text-content-primary">
                  {t('brandName')}
                </h1>
                <p className="text-xs font-medium text-sandal-600">
                  {t('brandTagline')}
                </p>
              </div>
            </div>
            <p className="text-xs mt-5 leading-relaxed text-content-secondary">
              {t('loginHeroDesc')}
            </p>
          </div>

          {/* Creed card */}
          <div className="my-6 p-5 bg-white rounded-lg shadow-2xs border border-line">
            <blockquote className="font-tamil text-sm font-semibold leading-relaxed text-content-primary">
              "{VALLALAR_MOTTO}"
            </blockquote>
            <p className="text-[11px] mt-2 font-medium text-content-muted">
              {t('vallalarAuthor')}
            </p>
            <p className="text-[10px] font-tamil text-sandal-600 mt-2 pt-2 border-t border-line/60">
              {VALLALAR_MAHAMANTHIRAM}
            </p>
          </div>

          {/* Bottom */}
          <div className="pt-4 flex items-center gap-2 text-xs border-t border-line text-content-secondary">
            <ShieldCheck className="w-4 h-4 flex-shrink-0 text-sandal-600" />
            <span>{t('loginVerifiedFooter')}</span>
          </div>
        </div>

        {/* ===== RIGHT PANEL ===== */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white">
          <div className="max-w-md mx-auto w-full space-y-5">

            {/* Mobile brand header */}
            <div className="lg:hidden flex items-center justify-between mb-4 pb-3 border-b border-line">
              <div className="flex items-center gap-2.5">
                <img src="/images/vallalar-logo.jpg" alt="Vallalar" className="w-9 h-9 rounded-full object-cover border border-line" />
                <div>
                  <h1 className="text-sm font-bold text-content-primary">Vallalar Matrimony</h1>
                  <p className="text-[11px] font-tamil text-sandal-600">அருட்பெருஞ்ஜோதி தனிப்பெருங்கருணை</p>
                </div>
              </div>
              <div className="w-4 h-3 rounded-xs overflow-hidden flex flex-col border border-slate-300">
                <div className="h-1.5 w-full bg-jyothi" />
                <div className="h-1.5 w-full bg-white" />
              </div>
            </div>

            {/* Heading */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-content-primary">
                {t('welcomeBack')}
              </h2>
              <div className="flex items-center gap-1.5 text-xs mt-1.5 text-content-secondary">
                <span>{t('newToPortal')}</span>
                <button
                  type="button"
                  onClick={() => { if (onOpenRegisterModal) onOpenRegisterModal(); }}
                  className="font-semibold underline cursor-pointer hover:opacity-80 transition text-sandal-700"
                >
                  {t('registerLink')}
                </button>
              </div>
            </div>

            {/* Error */}
            {errorMessage && (
              <div className="p-3 rounded-lg text-sm font-semibold flex items-center gap-2 bg-red-50 border border-red-200 text-red-700">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* ===== UNIFIED LOGIN FORM ===== */}
            <form onSubmit={handleLoginSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-content-primary">
                  {loginRole === 'admin' ? t('adminEmailLabel') : t('memberIdLabel')}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={loginRole === 'admin' ? adminEmail : memberId}
                    onChange={(e) => {
                      const val = e.target.value;
                      if (val.includes('@')) { setLoginRole('admin'); setAdminEmail(val); }
                      else { setLoginRole('member'); setMemberId(val); }
                    }}
                    placeholder={t('memberIdPlaceholder')}
                    className="w-full h-11 pl-10 pr-3.5 rounded-lg text-sm bg-white text-content-primary border border-line focus:outline-none focus:ring-2 focus:ring-sandal-600/30 focus:border-sandal-600 transition"
                    autoFocus
                  />
                  <User className="w-4 h-4 absolute left-3.5 top-3.5 text-content-muted" />
                </div>
                <p className="text-[11px] mt-1 text-content-muted">
                  {t('signInSubtitle')}
                </p>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-1.5 text-content-primary">
                  {t('passwordLabel')}
                </label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginRole === 'admin' ? adminPassword : memberPassword}
                    onChange={(e) => {
                      if (loginRole === 'admin') setAdminPassword(e.target.value);
                      else setMemberPassword(e.target.value);
                    }}
                    placeholder="••••••••"
                    className="w-full h-11 pl-10 pr-10 rounded-lg text-sm bg-white text-content-primary border border-line focus:outline-none focus:ring-2 focus:ring-sandal-600/30 focus:border-sandal-600 transition"
                  />
                  <KeyRound className="w-4 h-4 absolute left-3.5 top-3.5 text-content-muted" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600 cursor-pointer"
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none text-content-secondary">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded border-slate-300"
                  />
                  <span>{t('keepSignedIn')}</span>
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setLoginRole('member')}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold transition ${loginRole === 'member' ? 'bg-amber-100 text-amber-900' : 'text-content-muted'}`}
                  >
                    {t('tabMember')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoginRole('admin')}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold transition ${loginRole === 'admin' ? 'bg-amber-100 text-amber-900' : 'text-content-muted'}`}
                  >
                    {t('tabAdmin')}
                  </button>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full h-11 rounded-lg text-sm font-semibold text-white transition flex items-center justify-center gap-2 cursor-pointer shadow-sm hover:opacity-90"
                  style={{backgroundColor: '#874812'}}
                >
                  <span>{loginRole === 'admin' ? t('signInAdminBtn') : t('signInMemberBtn')}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[11px] text-center pt-2 text-content-muted">
                Secured by 256-bit Institutional Encryption • Vadalur Central Registry
              </p>

            </form>

          </div>
        </div>

      </div>
    </div>
  );
}
