import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  MapPin,
  Phone,
  Printer,
  Check,
  FileText,
  Copy,
  Users,
  Clock,
  ShieldCheck,
  Moon,
  Briefcase,
  GraduationCap
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const S = {
  brown: '#874812',
  brownDark: '#6e380b',
  brownLight: '#FAF4EB',
  brownBorder: '#EAE1D3',
  textDark: '#2B2118',
  textMid: '#66574A',
  textLight: '#8F7F72',
  gold: '#A46116',
  green: '#166534',
  greenBg: '#F0FDF4',
  greenBorder: '#BBF7D0',
};

export default function ProfileDetailModal({
  profile,
  onClose,
  onOpenKundli
}) {
  const { t } = useLanguage();
  const [showJaatagamChart, setShowJaatagamChart] = useState(false);
  const [copiedType, setCopiedType] = useState(null);

  if (!profile) return null;

  const candidatePhone = profile.phone || '+91 98401 24567';
  const parentPhone = profile.parentPhone || '+91 94432 18902';
  const contactPerson = profile.contactPerson || 'Parents (Father)';
  const contactTiming = profile.contactTiming || '9:00 AM - 8:30 PM';

  const handleCopy = (text, type) => {
    navigator.clipboard?.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs overflow-y-auto">

      <div
        className="relative w-full max-w-3xl bg-white rounded-xl shadow-xl overflow-hidden flex flex-col my-auto max-h-[90vh] border"
        style={{ borderColor: S.brownBorder }}
      >

        {/* Header */}
        <div
          className="px-5 py-3.5 flex items-center justify-between border-b flex-shrink-0"
          style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
        >
          <div className="flex items-center gap-2.5">
            <span className="text-xl">🪔</span>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-bold" style={{ color: S.textDark }}>
                  {profile.name}
                </span>
                <span
                  className="font-mono text-xs font-bold px-2 py-0.5 rounded border"
                  style={{ backgroundColor: '#fff', color: S.brown, borderColor: S.brownBorder }}
                >
                  {profile.id}
                </span>
                <span
                  className="flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded border"
                  style={{ backgroundColor: S.greenBg, color: S.green, borderColor: S.greenBorder }}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  {t('verified100')}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-1.5 rounded transition border hover:bg-white"
              style={{ borderColor: S.brownBorder, color: S.textMid }}
              title={t('printBioTitle')}
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded transition hover:bg-white"
              style={{ color: S.textMid }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-5 text-xs">

          {/* Top Profile Summary */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">

            <div className="md:col-span-4 flex flex-col items-center">
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-full aspect-[4/5] rounded-lg object-cover border shadow-xs"
                style={{ borderColor: S.brownBorder }}
              />
              <div className="mt-2.5 flex flex-wrap gap-1.5 justify-center">
                <span
                  className="text-[11px] font-semibold px-2.5 py-1 rounded border"
                  style={{ backgroundColor: S.brownLight, color: S.brown, borderColor: S.brownBorder }}
                >
                  🪔 {t('yrsDevotee', { years: profile.vallalarFollowYears })}
                </span>
                <span
                  className="text-[11px] font-semibold px-2.5 py-1 rounded border"
                  style={{
                    backgroundColor: profile.eatNonVeg === 'No' ? S.greenBg : '#fffbeb',
                    color: profile.eatNonVeg === 'No' ? S.green : '#92400e',
                    borderColor: profile.eatNonVeg === 'No' ? S.greenBorder : '#fde68a'
                  }}
                >
                  {profile.eatNonVeg === 'No' ? t('pureVegBadge') : t('nonVegBadge')}
                </span>
              </div>
            </div>

            <div className="md:col-span-8 space-y-3">
              <div>
                <h2 className="text-xl font-bold" style={{ color: S.textDark }}>{profile.name}</h2>
                <p className="text-xs font-medium mt-0.5" style={{ color: S.textMid }}>
                  {profile.role === 'Bride' ? t('brideLabel') : t('groomLabel')} · {profile.age} {t('yrs')} ({profile.height}) · {t('bornLabel')}: {profile.dob}
                </p>
                <p className="text-xs flex items-center gap-1 mt-1" style={{ color: S.textLight }}>
                  <MapPin className="w-3.5 h-3.5" style={{ color: S.brown }} />
                  <span>
                    {profile.address?.doorNo}, {profile.address?.street}, {profile.address?.city}, {profile.address?.district} - {profile.address?.pincode}
                  </span>
                </p>
              </div>

              {/* Sanmarga Details Box */}
              <div
                className="p-3 rounded-lg border space-y-1.5 text-xs"
                style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
              >
                <div className="flex justify-between items-center pb-1.5 border-b" style={{ borderColor: S.brownBorder }}>
                  <span className="font-medium" style={{ color: S.textMid }}>{t('jeevaKarunyamStatus')}</span>
                  <strong style={{ color: profile.eatNonVeg === 'No' ? S.green : '#92400e' }}>
                    {profile.eatNonVeg === 'No' ? t('pureVegLifelong') : profile.nonVegFollowYears}
                  </strong>
                </div>
                <div>
                  <span className="font-medium block mb-0.5" style={{ color: S.textMid }}>{t('vallalarDevotionExp')}</span>
                  <span className="leading-relaxed" style={{ color: S.textDark }}>{profile.vallalarExperience}</span>
                </div>
              </div>

              {/* Jaatagam Record */}
              <div
                className="p-3 bg-white rounded-lg border flex items-center justify-between"
                style={{ borderColor: S.brownBorder }}
              >
                <div>
                  <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('certifiedJaatagam')}</span>
                  <span className="font-bold text-xs" style={{ color: S.textDark }}>
                    {profile.raasi} · {profile.nakshatram} ({profile.dosham})
                  </span>
                </div>
                <button
                  onClick={() => setShowJaatagamChart(!showJaatagamChart)}
                  className="h-8 px-3 rounded text-xs font-semibold text-white transition hover:opacity-90"
                  style={{ backgroundColor: S.brown }}
                >
                  {showJaatagamChart ? t('hideKundliBtn') : t('inspectKundliBtn')}
                </button>
              </div>

              {/* Personal Bio */}
              <p
                className="text-xs italic p-3 rounded-lg border leading-relaxed"
                style={{ backgroundColor: '#fff', borderColor: S.brownBorder, color: S.textMid }}
              >
                "{profile.about}"
              </p>
            </div>

          </div>

          {/* Horoscope Chart If Toggled */}
          {showJaatagamChart && (
            <div
              className="p-4 rounded-lg border space-y-2 animate-in fade-in"
              style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
            >
              <h4 className="font-bold text-xs flex items-center gap-1.5" style={{ color: S.brown }}>
                <FileText className="w-4 h-4" />
                Verified Kundli Chart: {profile.raasi} ({profile.dosham})
              </h4>
              <div className="max-w-xs mx-auto grid grid-cols-4 grid-rows-4 h-44 border text-[10px] font-medium bg-white text-center" style={{ borderColor: S.brownBorder }}>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>மீனம்</div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>மேஷம்</div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>ரிஷபம்</div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>மிதுனம்</div>

                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>கும்பம்</div>
                <div className="col-span-2 row-span-2 border flex flex-col items-center justify-center" style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}>
                  <span className="text-xs font-bold font-tamil" style={{ color: S.brown }}>ராசி</span>
                  <span className="text-[10px] font-semibold" style={{ color: S.textDark }}>{profile.raasi}</span>
                </div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>கடகம்</div>

                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>மகரம்</div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>சிம்மம்</div>

                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>தனுசு</div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>விருச்சிகம்</div>
                <div className="border p-1 flex items-center justify-center font-tamil font-bold" style={{ borderColor: S.brownBorder, color: S.brown }}>துலாம்</div>
                <div className="border p-1 flex items-center justify-center font-tamil" style={{ borderColor: S.brownBorder }}>கன்னி</div>
              </div>
            </div>
          )}

          {/* Education & Career Records */}
          <div>
            <h4 className="font-bold text-xs mb-2" style={{ color: S.textDark }}>
              {t('eduProfTitle')}
            </h4>
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg border"
              style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
            >
              <div>
                <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('degreeLabel')}</span>
                <strong style={{ color: S.textDark }}>{profile.education}</strong>
              </div>
              <div>
                <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('profCompanyLabel')}</span>
                <strong style={{ color: S.textDark }}>{profile.job}</strong>
                {profile.employedIn && <span className="block text-[10px]" style={{ color: S.textMid }}>{profile.employedIn}</span>}
              </div>
              <div>
                <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('annualSalaryLabel')}</span>
                <strong style={{ color: S.gold }}>{profile.salary}</strong>
              </div>
            </div>
          </div>

          {/* Family Background */}
          {profile.family && (
            <div>
              <h4 className="font-bold text-xs mb-2" style={{ color: S.textDark }}>
                {t('familyHeritageTitle')}
              </h4>
              <div
                className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-lg border text-xs"
                style={{ backgroundColor: '#fff', borderColor: S.brownBorder }}
              >
                <div>
                  <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('fatherLabel')}</span>
                  <strong style={{ color: S.textDark }}>{profile.family.father || 'Sanmarga Devotee'}</strong>
                </div>
                <div>
                  <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('motherLabel')}</span>
                  <strong style={{ color: S.textDark }}>{profile.family.mother || 'Homemaker'}</strong>
                </div>
                <div>
                  <span className="block text-[10px] font-medium" style={{ color: S.textLight }}>{t('siblingsLabel')}</span>
                  <strong style={{ color: S.textDark }}>{profile.family.siblings || 'None'}</strong>
                </div>
              </div>
            </div>
          )}

          {/* ── Verified Direct Contact Section (High Trust) ── */}
          <div
            className="p-4 rounded-xl border space-y-3"
            style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white"
                  style={{ backgroundColor: S.brown }}
                >
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <div>
                  <h4 className="font-bold text-xs" style={{ color: S.textDark }}>
                    {t('verifiedTeleContact')}
                  </h4>
                  <p className="text-[10px]" style={{ color: S.textLight }}>
                    {t('directCallingNote')}
                  </p>
                </div>
              </div>
              <span
                className="text-[10px] font-medium px-2 py-0.5 rounded border"
                style={{ backgroundColor: '#fff', color: S.textMid, borderColor: S.brownBorder }}
              >
                {t('availableLabel')}: {contactTiming}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Candidate Direct Phone */}
              <div
                className="p-3 bg-white rounded-lg border flex items-center justify-between"
                style={{ borderColor: S.brownBorder }}
              >
                <div>
                  <span className="text-[10px] block font-medium" style={{ color: S.textLight }}>{t('candidateDirectMobile')}</span>
                  <span className="font-mono text-sm font-bold" style={{ color: S.textDark }}>{candidatePhone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`tel:${candidatePhone}`}
                    className="h-8 px-3 rounded text-xs font-bold text-white flex items-center gap-1 transition hover:opacity-90"
                    style={{ backgroundColor: S.brown }}
                  >
                    <Phone className="w-3 h-3" /> {t('callBtn')}
                  </a>
                  <button
                    onClick={() => handleCopy(candidatePhone, 'candidate')}
                    className="h-8 w-8 rounded border flex items-center justify-center hover:bg-gray-50 transition"
                    style={{ borderColor: S.brownBorder, color: S.textMid }}
                    title="Copy Number"
                  >
                    {copiedType === 'candidate' ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Parent Phone */}
              <div
                className="p-3 bg-white rounded-lg border flex items-center justify-between"
                style={{ borderColor: S.brownBorder }}
              >
                <div>
                  <span className="text-[10px] block font-medium" style={{ color: S.textLight }}>{contactPerson}:</span>
                  <span className="font-mono text-sm font-bold" style={{ color: S.textDark }}>{parentPhone}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <a
                    href={`tel:${parentPhone}`}
                    className="h-8 px-3 rounded text-xs font-bold text-white flex items-center gap-1 transition hover:opacity-90"
                    style={{ backgroundColor: S.gold }}
                  >
                    <Phone className="w-3 h-3" /> {t('callBtn')}
                  </a>
                  <button
                    onClick={() => handleCopy(parentPhone, 'parent')}
                    className="h-8 w-8 rounded border flex items-center justify-center hover:bg-gray-50 transition"
                    style={{ borderColor: S.brownBorder, color: S.textMid }}
                    title="Copy Number"
                  >
                    {copiedType === 'parent' ? <Check className="w-3.5 h-3.5 text-green-700" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div
          className="p-3.5 bg-white border-t flex items-center justify-between gap-3 flex-shrink-0"
          style={{ borderColor: S.brownBorder }}
        >
          <div className="flex items-center gap-2">
            <span className="text-[11px]" style={{ color: S.textLight }}>
              {t('registeredServiceFooter')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onClose}
              className="h-9 px-4 rounded-lg border text-xs font-medium transition hover:bg-gray-50"
              style={{ borderColor: S.brownBorder, color: S.textMid }}
            >
              {t('closeBtn')}
            </button>
            <a
              href={`tel:${candidatePhone}`}
              className="h-9 px-4 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 transition shadow-xs hover:opacity-95"
              style={{ backgroundColor: S.brown }}
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t('callFullBtn', { phone: candidatePhone })}</span>
            </a>
          </div>
        </div>

      </div>

    </div>
  );
}

export { ProfileDetailModal };

