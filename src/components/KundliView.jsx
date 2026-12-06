import React, { useState } from 'react';
import {
  Moon,
  Sparkles,
  CheckCircle2,
  ShieldCheck
} from 'lucide-react';

export default function KundliView({
  profile,
  currentUser,
  allMatches = [],
  onSelectMatch
}) {
  const currentMatch = profile || allMatches[0];
  const [selectedCandidateId, setSelectedCandidateId] = useState(currentMatch?.id);

  const activeMatch = allMatches.find(m => m.id === selectedCandidateId) || currentMatch;

  const gunasData = [
    {
      koota: "Varna (வர்ணம்)",
      max: 1,
      obtained: 1,
      meaning: "Spiritual Ego & Mental Alignment",
      status: "Uthamam",
      detail: "Both individuals have compatible spiritual orientation and ego balance."
    },
    {
      koota: "Vashya (வசியம்)",
      max: 2,
      obtained: 2,
      meaning: "Mutual Attraction & Harmony",
      status: "Uthamam",
      detail: "Strong mutual devotion and supportive influence on each other."
    },
    {
      koota: "Tara (தினம் / தாரா)",
      max: 3,
      obtained: 3,
      meaning: "Destiny, Longevity & Health Luck",
      status: "Sampat Tara",
      detail: "Favorable nakshatra distance ensuring good health and prosperity."
    },
    {
      koota: "Yoni (யோனி)",
      max: 4,
      obtained: 3,
      meaning: "Biological Harmony & Intimacy",
      status: "Friendly Yoni",
      detail: "Physical intimacy and natural archetype compatibility."
    },
    {
      koota: "Graha Maitri (ராசி அதிபதி)",
      max: 5,
      obtained: 5,
      meaning: "Mental Friendship & Planetary Harmony",
      status: "Mitra",
      detail: "Moon sign planetary lords are planetary friends, ensuring lifelong communication."
    },
    {
      koota: "Gana (கணம்)",
      max: 6,
      obtained: 6,
      meaning: "Temperament & Behavioral Nature",
      status: "Deva Gana",
      detail: "Gentle, charitable and righteous life outlook aligned with Vallalar's path."
    },
    {
      koota: "Bhakoot (ராசிப் பொருத்தம்)",
      max: 7,
      obtained: 7,
      meaning: "Family Prosperity & Emotional Bonding",
      status: "Subham",
      detail: "Harmonious Moon sign distance bringing peace and financial growth."
    },
    {
      koota: "Nadi (நாடிப் பொருத்தம்)",
      max: 8,
      obtained: 8,
      meaning: "Genetic Health & Lineage Progeny",
      status: "Cleared",
      detail: "Different Nadis eliminate genetic collision, blessing healthy future offspring."
    }
  ];

  const totalScore = gunasData.reduce((acc, item) => acc + item.obtained, 0);

  return (
    <div className="space-y-6">

      {/* Top Banner */}
      <div className="bg-white rounded-xl p-6 border border-line shadow-xs">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-evergreen-light text-evergreen text-xs font-semibold">
            <Moon className="w-3.5 h-3.5" />
            <span>Vedic Jaatagam & Ashtakoota Analysis</span>
          </div>
          <h2 className="text-xl font-bold text-content-primary">
            Horoscope Alignment for Sanmarga Alliances
          </h2>
          <p className="text-xs text-content-secondary leading-relaxed">
            In our matrimonial tradition, birth charts (Jaatagam) are verified to ensure longevity, mutual spiritual devotion, and harmonious family life.
          </p>
        </div>
      </div>

      {/* Candidate Selector */}
      <div className="bg-white p-4 rounded-xl border border-line shadow-xs flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-content-secondary">Candidate:</span>
          <span className="text-xs bg-surface-secondary text-content-primary font-semibold px-2.5 py-1 rounded border border-line">
            {activeMatch.name} ({activeMatch.raasi} - {activeMatch.nakshatram})
          </span>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-xs text-content-muted">Switch Match:</label>
          <select
            value={selectedCandidateId}
            onChange={(e) => {
              setSelectedCandidateId(e.target.value);
              const m = allMatches.find(x => x.id === e.target.value);
              if (onSelectMatch && m) onSelectMatch(m);
            }}
            className="h-8 text-xs font-medium text-content-primary bg-white border border-line rounded-lg px-2.5 focus:border-line-active"
          >
            {allMatches.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.raasi} - {m.nakshatram})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Kundli Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

        {/* Left Score Gauge */}
        <div className="lg:col-span-4 bg-white rounded-xl p-5 border border-line shadow-xs flex flex-col justify-between">
          <div>
            <div className="text-center mb-5">
              <span className="text-xs font-medium text-content-muted">Total Score</span>
              <div className="mt-3 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold text-content-primary">{totalScore}</span>
                <span className="text-xs text-content-secondary">out of 36 Gunas</span>
                <span className="mt-2 px-2.5 py-0.5 bg-evergreen-light text-evergreen text-xs font-semibold rounded">
                  Auspicious Match
                </span>
              </div>
            </div>

            <div className="space-y-2.5 bg-surface-secondary p-3.5 rounded-lg border border-line text-xs">
              <div className="flex justify-between items-center pb-2 border-b border-line">
                <span className="text-content-secondary">Candidate Raasi:</span>
                <span className="font-semibold text-content-primary">{activeMatch.raasi}</span>
              </div>
              <div className="flex justify-between items-center pb-2 border-b border-line">
                <span className="text-content-secondary">Nakshatram:</span>
                <span className="font-semibold text-content-primary">{activeMatch.nakshatram}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-content-secondary">Dosham / Sevvai:</span>
                <span className="font-semibold text-evergreen">{activeMatch.dosham || 'No Dosham'}</span>
              </div>
            </div>
          </div>

          <div className="mt-5 p-3.5 rounded-lg bg-surface-secondary border border-line text-xs text-content-secondary">
            <div className="flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-evergreen-muted mt-0.5 flex-shrink-0" />
              <span>Institutional verification confirms birth chart accuracy.</span>
            </div>
          </div>
        </div>

        {/* Right Ashtakoota Breakdown Table */}
        <div className="lg:col-span-8 bg-white rounded-xl p-5 border border-line shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-content-primary text-sm flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-evergreen-muted" />
              10 Poruthams & 36 Gunas Compatibility
            </h3>
            <span className="text-xs text-content-muted">Vedic Benchmark: 18+ Required</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-line text-content-muted font-semibold uppercase text-[10px]">
                  <th className="py-2.5 px-3">Koota</th>
                  <th className="py-2.5 px-3">Significance</th>
                  <th className="py-2.5 px-3 text-center">Score</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line/60">
                {gunasData.map((item, idx) => (
                  <tr key={idx} className="hover:bg-surface-secondary/50 transition">
                    <td className="py-2.5 px-3 font-semibold text-content-primary whitespace-nowrap">
                      {item.koota}
                    </td>
                    <td className="py-2.5 px-3 text-content-secondary">
                      <div>{item.meaning}</div>
                    </td>
                    <td className="py-2.5 px-3 text-center font-bold text-content-primary whitespace-nowrap">
                      {item.obtained} / {item.max}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <span className="text-evergreen font-medium text-xs">
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  );
}
