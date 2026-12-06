import React, { useState } from 'react';
import {
  Search,
  RotateCcw,
  SlidersHorizontal
} from 'lucide-react';
import ProfileCard from './ProfileCard';
import { useLanguage } from '../context/LanguageContext';

export default function SearchFilterView({
  matches,
  onViewProfile,
  onOpenKundli,
  onToggleShortlist
}) {
  const { t } = useLanguage();
  const [district, setDistrict] = useState('All');
  const [minYearsVallalar, setMinYearsVallalar] = useState('All');
  const [pureVegOnly, setPureVegOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [raasiFilter, setRaasiFilter] = useState('All');

  const resetFilters = () => {
    setDistrict('All');
    setMinYearsVallalar('All');
    setPureVegOnly(false);
    setSearchQuery('');
    setRaasiFilter('All');
  };

  const filteredMatches = matches.filter((p) => {
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchText = `${p.name} ${p.job} ${p.education} ${p.address?.city} ${p.address?.district} ${p.raasi} ${p.nakshatram}`.toLowerCase();
      if (!matchText.includes(q)) return false;
    }
    if (district !== 'All' && !p.address?.district.toLowerCase().includes(district.toLowerCase())) return false;
    if (raasiFilter !== 'All' && !p.raasi.toLowerCase().includes(raasiFilter.toLowerCase())) return false;
    if (pureVegOnly && p.eatNonVeg !== 'No') return false;
    if (minYearsVallalar !== 'All') {
      const minYears = parseInt(minYearsVallalar, 10);
      if (p.vallalarFollowYears < minYears) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">

      {/* Search Header Banner */}
      <div className="bg-white rounded-xl p-6 border border-line shadow-xs">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-content-primary">
              {t('searchTitle')}
            </h2>
            <p className="text-xs text-content-secondary mt-1">
              {t('searchSubtitle')}
            </p>
          </div>

          <div className="w-full md:w-80 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('keywordPlaceholder')}
              className="w-full h-10 pl-9 pr-4 rounded-lg border border-line text-xs bg-white focus:border-line-active focus:outline-none"
            />
            <Search className="w-4 h-4 text-content-muted absolute left-3 top-3" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Filter Sidebar */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-line shadow-xs space-y-4 h-fit">
          <div className="flex items-center justify-between pb-3 border-b border-line">
            <span className="font-semibold text-content-primary text-xs flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-evergreen-muted" />
              {t('filtersTitle')}
            </span>
            <button
              onClick={resetFilters}
              className="text-xs text-evergreen hover:underline font-medium flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              {t('resetBtn')}
            </button>
          </div>

          {/* District Filter */}
          <div>
            <label className="block text-xs font-medium text-content-primary mb-1">{t('districtLabel')}</label>
            <select
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              className="w-full h-9 text-xs px-2.5 rounded-lg border border-line bg-white focus:border-line-active focus:outline-none"
            >
              <option value="All">{t('allDistricts')}</option>
              <option value="Cuddalore">Cuddalore / Vadalur</option>
              <option value="Chennai">Chennai</option>
              <option value="Coimbatore">Coimbatore</option>
              <option value="Trichy">Tiruchirappalli (Trichy)</option>
              <option value="Madurai">Madurai</option>
              <option value="Salem">Salem</option>
            </select>
          </div>

          {/* Years Following Vallalar */}
          <div>
            <label className="block text-xs font-medium text-content-primary mb-1">
              {t('minDevotionLabel')}
            </label>
            <select
              value={minYearsVallalar}
              onChange={(e) => setMinYearsVallalar(e.target.value)}
              className="w-full h-9 text-xs px-2.5 rounded-lg border border-line bg-white focus:border-line-active focus:outline-none"
            >
              <option value="All">{t('anyDuration')}</option>
              <option value="3">{t('yearsPlus', { y: 3 })}</option>
              <option value="5">{t('yearsPlus', { y: 5 })}</option>
              <option value="10">{t('yearsPlus', { y: 10 })}</option>
            </select>
          </div>

          {/* Raasi (Moon Sign) */}
          <div>
            <label className="block text-xs font-medium text-content-primary mb-1">{t('raasiLabel')}</label>
            <select
              value={raasiFilter}
              onChange={(e) => setRaasiFilter(e.target.value)}
              className="w-full h-9 text-xs px-2.5 rounded-lg border border-line bg-white focus:border-line-active focus:outline-none"
            >
              <option value="All">{t('allRaasis')}</option>
              <option value="Mesham">மேஷம் (Aries)</option>
              <option value="Rishabam">ரிஷபம் (Taurus)</option>
              <option value="Kanni">கன்னி (Virgo)</option>
              <option value="Thulam">துலாம் (Libra)</option>
              <option value="Dhanusu">தனுசு (Sagittarius)</option>
              <option value="Simham">சிம்மம் (Leo)</option>
            </select>
          </div>

          {/* Pure Vegetarian Checkbox */}
          <div className="pt-2 border-t border-line">
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-content-primary">
              <input
                type="checkbox"
                checked={pureVegOnly}
                onChange={(e) => setPureVegOnly(e.target.checked)}
                className="rounded border-line text-evergreen w-4 h-4"
              />
              <span>{t('pureVegOnly')}</span>
            </label>
          </div>
        </div>

        {/* Right Matches List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg border border-line text-xs">
            <span className="font-semibold text-content-primary">
              {t('showingProfiles', { count: filteredMatches.length })}
            </span>
            <span className="text-content-muted">{t('recordsCertified')}</span>
          </div>

          {filteredMatches.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredMatches.map((profile) => (
                <ProfileCard
                  key={profile.id}
                  profile={profile}
                  onViewProfile={onViewProfile}
                  onOpenKundli={onOpenKundli}
                  onToggleShortlist={onToggleShortlist}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl p-10 text-center border border-line">
              <h3 className="font-semibold text-sm text-content-primary">{t('noMatchingTitle')}</h3>
              <p className="text-xs text-content-muted mt-1 mb-4">
                {t('noMatchingDesc')}
              </p>
              <button
                onClick={resetFilters}
                className="h-9 px-4 bg-evergreen text-white rounded-lg text-xs font-semibold hover:bg-evergreen-dark transition"
              >
                {t('resetFiltersBtn')}
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
