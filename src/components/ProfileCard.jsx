import React, { useState } from 'react';
import {
  Phone,
  Star,
  MapPin,
  GraduationCap,
  Briefcase,
  Moon,
  Eye,
  Copy,
  Check,
  ShieldCheck,
  Users,
  ChevronDown,
  ChevronUp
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

export default function ProfileCard({
  profile,
  onViewProfile,
  onOpenKundli,
  isShortlisted = false,
  onToggleShortlist
}) {
  const { t } = useLanguage();
  const [shortlisted, setShortlisted] = useState(isShortlisted);
  const [showContactDetails, setShowContactDetails] = useState(false);
  const [copiedType, setCopiedType] = useState(null);

  const handleShortlist = (e) => {
    e.stopPropagation();
    setShortlisted(!shortlisted);
    if (onToggleShortlist) onToggleShortlist(profile);
  };

  const handleCopy = (e, text, type) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(text);
    setCopiedType(type);
    setTimeout(() => setCopiedType(null), 2000);
  };

  const candidatePhone = profile.phone || '+91 98401 24567';
  const parentPhone = profile.parentPhone || '+91 94432 18902';
  const contactPerson = profile.contactPerson || 'Parents (Father)';
  const contactTiming = profile.contactTiming || '9:00 AM - 8:30 PM';

  return (
    <div
      onClick={() => onViewProfile(profile)}
      className="bg-white rounded-xl overflow-hidden flex flex-col group transition-all duration-200 hover:shadow-md cursor-pointer border"
      style={{ borderColor: S.brownBorder }}
    >
      {/* ── Top Header Bar (Admin Aligned) ── */}
      <div
        className="px-3.5 py-2.5 flex items-center justify-between border-b text-xs"
        style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
      >
        <div className="flex items-center gap-1.5">
          <span
            className="flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ backgroundColor: S.greenBg, color: S.green, border: `1px solid ${S.greenBorder}` }}
          >
            <ShieldCheck className="w-3 h-3 flex-shrink-0" />
            <span>{t('verifiedProfile')}</span>
          </span>
          <span
            className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded"
            style={{ backgroundColor: '#fff', color: S.brown, border: `1px solid ${S.brownBorder}` }}
          >
            {profile.id}
          </span>
        </div>

        {/* Shortlist Star */}
        <button
          onClick={handleShortlist}
          className="w-7 h-7 rounded-lg flex items-center justify-center transition border"
          style={{
            backgroundColor: shortlisted ? S.brownLight : '#fff',
            borderColor: shortlisted ? S.gold : S.brownBorder,
            color: shortlisted ? S.gold : S.textLight,
          }}
          title={shortlisted ? t('shortlistRemove') : t('shortlistAdd')}
        >
          <Star className="w-3.5 h-3.5" fill={shortlisted ? S.gold : 'none'} />
        </button>
      </div>

      {/* ── Photo Section (Clean Framed Portrait - No Face Blockers) ── */}
      <div className="p-3.5 pb-0">
        <div
          className="relative aspect-[4/3] rounded-lg overflow-hidden border"
          style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
        >
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
          />

          {/* Role Pill */}
          <div className="absolute top-2 left-2">
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded shadow-xs"
              style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                color: S.brown,
                border: `1px solid ${S.brownBorder}`
              }}
            >
              {profile.role === 'Bride' ? t('brideLabel') : t('groomLabel')}
            </span>
          </div>

          {/* Location Chip */}
          <div className="absolute bottom-2 left-2">
            <span className="flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded bg-black/60 text-white backdrop-blur-xs">
              <MapPin className="w-3 h-3" />
              <span>{profile.address?.city || profile.address?.district}</span>
            </span>
          </div>
        </div>
      </div>

      {/* ── Profile Information ── */}
      <div className="flex flex-col flex-1 p-3.5 gap-2.5">

        {/* Name & Basic Demographics */}
        <div>
          <h3
            className="font-bold text-base leading-tight group-hover:underline"
            style={{ color: S.textDark }}
          >
            {profile.name}
          </h3>
          <p className="text-xs mt-1 font-medium" style={{ color: S.textMid }}>
            {profile.age} {t('yrs')} · {profile.height} · {profile.address?.district}
          </p>
        </div>

        {/* Profession & Salary */}
        <div className="space-y-1 text-xs">
          <div className="flex items-start gap-1.5">
            <Briefcase className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" style={{ color: S.textLight }} />
            <div className="leading-snug">
              <span className="font-semibold" style={{ color: S.textDark }}>
                {profile.job}
              </span>
              {profile.employedIn && (
                <span style={{ color: S.textMid }}> · {profile.employedIn}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 pl-5">
            <span className="font-semibold text-[11px]" style={{ color: S.gold }}>
              {profile.salary}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <GraduationCap className="w-3.5 h-3.5 flex-shrink-0" style={{ color: S.textLight }} />
            <span className="truncate" style={{ color: S.textMid }}>{profile.education}</span>
          </div>
        </div>

        {/* ── Jaatagam / Horoscope Bar (Admin Aligned) ── */}
        <div
          className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs"
          style={{ backgroundColor: S.brownLight, border: `1px solid ${S.brownBorder}` }}
        >
          <div className="flex items-center gap-1.5" style={{ color: S.textDark }}>
            <Moon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: S.gold }} />
            <span className="font-medium">
              <strong>{profile.raasi}</strong> · {profile.nakshatram}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenKundli(profile);
            }}
            className="text-[11px] font-bold hover:underline flex items-center gap-0.5"
            style={{ color: S.brown }}
          >
            {t('kundliArrow')}
          </button>
        </div>

        {/* ── Vallalar Sanmarga Trust Badges ── */}
        <div className="flex flex-wrap gap-1.5">
          <span
            className="text-[10px] px-2 py-0.5 rounded font-semibold"
            style={{ backgroundColor: S.brownLight, color: S.brown, border: `1px solid ${S.brownBorder}` }}
          >
            🪔 {t('yrsDevotee', { years: profile.vallalarFollowYears })}
          </span>
          <span
            className="text-[10px] px-2 py-0.5 rounded font-semibold"
            style={{
              backgroundColor: profile.eatNonVeg === 'No' ? S.greenBg : '#fffbeb',
              color: profile.eatNonVeg === 'No' ? S.green : '#92400e',
              border: `1px solid ${profile.eatNonVeg === 'No' ? S.greenBorder : '#fde68a'}`
            }}
          >
            {profile.eatNonVeg === 'No' ? t('pureVegBadge') : t('nonVegBadge')}
          </span>
          {profile.dosham && (
            <span
              className="text-[10px] px-2 py-0.5 rounded font-medium"
              style={{ backgroundColor: S.brownLight, color: S.textMid, border: `1px solid ${S.brownBorder}` }}
            >
              {profile.dosham.includes('No') ? t('suddhaJathagam') : profile.dosham}
            </span>
          )}
        </div>

        {/* ── Expandable Direct Family Contact Panel ── */}
        {showContactDetails && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="p-3 rounded-lg border text-xs space-y-2 mt-1 animate-in fade-in duration-200"
            style={{ backgroundColor: S.brownLight, borderColor: S.brownBorder }}
          >
            <div className="flex items-center justify-between pb-1.5 border-b" style={{ borderColor: S.brownBorder }}>
              <span className="font-bold flex items-center gap-1" style={{ color: S.textDark }}>
                <Users className="w-3.5 h-3.5" style={{ color: S.brown }} />
                {t('verifiedFamilyContacts')}
              </span>
              <span className="text-[10px]" style={{ color: S.textLight }}>
                {t('availableLabel')}: {contactTiming}
              </span>
            </div>

            {/* Candidate Phone */}
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[10px] block" style={{ color: S.textLight }}>{t('candidateDirect')}:</span>
                <span className="font-mono font-bold" style={{ color: S.textDark }}>{candidatePhone}</span>
              </div>
              <div className="flex items-center gap-1">
                <a
                  href={`tel:${candidatePhone}`}
                  className="px-2 py-1 rounded text-[11px] font-semibold text-white flex items-center gap-1"
                  style={{ backgroundColor: S.brown }}
                >
                  <Phone className="w-3 h-3" /> {t('callBtn')}
                </a>
                <button
                  onClick={(e) => handleCopy(e, candidatePhone, 'candidate')}
                  className="p-1 rounded border hover:bg-white"
                  style={{ borderColor: S.brownBorder, color: S.textMid }}
                  title="Copy"
                >
                  {copiedType === 'candidate' ? <Check className="w-3 h-3 text-green-700" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>

            {/* Parent Phone */}
            <div className="flex items-center justify-between gap-2 pt-1 border-t" style={{ borderColor: S.brownBorder }}>
              <div>
                <span className="text-[10px] block" style={{ color: S.textLight }}>{contactPerson}:</span>
                <span className="font-mono font-bold" style={{ color: S.textDark }}>{parentPhone}</span>
              </div>
              <div className="flex items-center gap-1">
                <a
                  href={`tel:${parentPhone}`}
                  className="px-2 py-1 rounded text-[11px] font-semibold text-white flex items-center gap-1"
                  style={{ backgroundColor: S.gold }}
                >
                  <Phone className="w-3 h-3" /> {t('callBtn')}
                </a>
                <button
                  onClick={(e) => handleCopy(e, parentPhone, 'parent')}
                  className="p-1 rounded border hover:bg-white"
                  style={{ borderColor: S.brownBorder, color: S.textMid }}
                  title="Copy"
                >
                  {copiedType === 'parent' ? <Check className="w-3 h-3 text-green-700" /> : <Copy className="w-3 h-3" />}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ── Direct Telephone Action Bar ── */}
        <div
          className="flex items-center gap-2 pt-2 mt-auto border-t"
          style={{ borderColor: S.brownBorder }}
          onClick={(e) => e.stopPropagation()}
        >
          <a
            href={`tel:${candidatePhone}`}
            className="flex-1 h-9 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-xs hover:opacity-95"
            style={{ backgroundColor: S.brown, color: '#fff' }}
            title={t('callFullBtn', { phone: candidatePhone })}
          >
            <Phone className="w-3.5 h-3.5 fill-white/20" />
            <span>{t('callFullBtn', { phone: candidatePhone })}</span>
          </a>

          <button
            onClick={() => setShowContactDetails(!showContactDetails)}
            className="h-9 px-2.5 rounded-lg border flex items-center justify-center gap-1 transition text-xs font-medium"
            style={{
              borderColor: S.brownBorder,
              backgroundColor: showContactDetails ? S.brownLight : '#fff',
              color: S.brown
            }}
            title={t('viewFamilyNumbersTitle')}
          >
            <Users className="w-3.5 h-3.5" />
            {showContactDetails ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
          </button>

          <button
            onClick={() => onViewProfile(profile)}
            className="h-9 px-2.5 rounded-lg border flex items-center justify-center gap-1 transition hover:bg-gray-50 text-xs font-medium"
            style={{ borderColor: S.brownBorder, color: S.textMid }}
            title={t('viewFullBioTitle')}
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </div>
  );
}
