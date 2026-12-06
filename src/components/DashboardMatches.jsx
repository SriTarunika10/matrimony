import React, { useState } from 'react';
import {
  Sparkles,
  Star,
  UserPlus
} from 'lucide-react';
import ProfileCard from './ProfileCard';
import { useLanguage } from '../context/LanguageContext';

const S = {
  brown: '#874812',
  brownLight: '#FAF4EB',
  brownBorder: '#EAE1D3',
  textDark: '#2B2118',
  textMid: '#66574A',
  textLight: '#8F7F72',
  gold: '#A46116',
};

export default function DashboardMatches({
  matches, // ONLY approved profiles passed here!
  onViewProfile,
  onOpenKundli,
  onToggleShortlist,
  shortlistedProfiles = [],
  onOpenRegisterModal
}) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSubTab, setActiveSubTab] = useState('curated'); // 'curated' | 'shortlisted'

  // Filter approved matches
  const filteredMatches = matches.filter(profile => {
    if (activeSubTab === 'shortlisted') {
      return shortlistedProfiles.some(sp => sp.id === profile.id);
    }
    if (activeFilter === 'all') return true;
    if (activeFilter === 'vadalur') return profile.address?.district.toLowerCase().includes('cuddalore') || profile.address?.city.toLowerCase().includes('vadalur');
    if (activeFilter === 'pure-veg') return profile.eatNonVeg === 'No';
    if (activeFilter === 'long-devotee') return profile.vallalarFollowYears >= 10;
    return true;
  });

  return (
    <div className="space-y-5">

      {/* Sub-Tabs & Category Filtering Bar */}
      <div
        className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-3"
        style={{ borderColor: S.brownBorder }}
      >

        {/* Sub-Tabs */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('curated')}
            className="h-9 px-3.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
            style={{
              backgroundColor: activeSubTab === 'curated' ? S.brown : 'transparent',
              color: activeSubTab === 'curated' ? '#fff' : S.textMid,
              border: activeSubTab === 'curated' ? `1px solid ${S.brown}` : `1px solid ${S.brownBorder}`,
            }}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('approvedProfilesTab', { count: matches.length })}</span>
          </button>

          <button
            onClick={() => setActiveSubTab('shortlisted')}
            className="h-9 px-3.5 rounded-lg text-xs font-semibold transition flex items-center gap-1.5"
            style={{
              backgroundColor: activeSubTab === 'shortlisted' ? S.brown : 'transparent',
              color: activeSubTab === 'shortlisted' ? '#fff' : S.textMid,
              border: activeSubTab === 'shortlisted' ? `1px solid ${S.brown}` : `1px solid ${S.brownBorder}`,
            }}
          >
            <Star className="w-3.5 h-3.5" />
            <span>{t('shortlistTab', { count: shortlistedProfiles.length })}</span>
          </button>
        </div>

        <button
          onClick={onOpenRegisterModal}
          className="text-xs font-semibold h-9 px-3.5 rounded-lg border transition flex items-center gap-1.5 self-start sm:self-auto hover:bg-[#FAF4EB]"
          style={{ borderColor: S.brownBorder, color: S.textDark }}
        >
          <UserPlus className="w-3.5 h-3.5" style={{ color: S.brown }} />
          <span>{t('registerNewBtn')}</span>
        </button>

      </div>

      {/* Filter Category Chips */}
      {activeSubTab === 'curated' && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {[
            { id: 'all', label: t('filterAll') },
            { id: 'pure-veg', label: t('filterPureVeg') },
            { id: 'vadalur', label: t('filterVadalur') },
            { id: 'long-devotee', label: t('filterLongDevotee') },
          ].map((chip) => {
            const isActive = activeFilter === chip.id;
            return (
              <button
                key={chip.id}
                onClick={() => setActiveFilter(chip.id)}
                className="h-8 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition border"
                style={{
                  backgroundColor: isActive ? S.brown : '#fff',
                  color: isActive ? '#fff' : S.textMid,
                  borderColor: isActive ? S.brown : S.brownBorder,
                }}
              >
                {chip.label}
              </button>
            );
          })}
        </div>
      )}

      {/* Approved Matches Grid */}
      {filteredMatches.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredMatches.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onViewProfile={onViewProfile}
              onOpenKundli={onOpenKundli}
              onToggleShortlist={onToggleShortlist}
              isShortlisted={shortlistedProfiles.some(p => p.id === profile.id)}
            />
          ))}
        </div>
      ) : (
        <div
          className="bg-white rounded-xl p-10 text-center border"
          style={{ borderColor: S.brownBorder }}
        >
          <Star className="w-8 h-8 mx-auto mb-2" style={{ color: S.textLight }} />
          <h3 className="font-semibold text-sm" style={{ color: S.textDark }}>
            {activeSubTab === 'shortlisted' ? t('noShortlistTitle') : t('noCategoryTitle')}
          </h3>
          <p className="text-xs mt-1 mb-4" style={{ color: S.textLight }}>
            {activeSubTab === 'shortlisted' ? t('noShortlistDesc') : t('noCategoryDesc')}
          </p>
          <button
            onClick={() => { setActiveFilter('all'); setActiveSubTab('curated'); }}
            className="h-9 px-4 rounded-lg text-xs font-semibold text-white transition hover:opacity-90"
            style={{ backgroundColor: S.brown }}
          >
            {t('showAllApprovedBtn')}
          </button>
        </div>
      )}

    </div>
  );
}
