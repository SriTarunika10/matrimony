import React from 'react';
import { 
  Crown, 
  Check, 
  ShieldCheck, 
  Sparkles, 
  Phone, 
  Heart, 
  Users, 
  Award, 
  Clock, 
  Headphones 
} from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/mockProfiles';

export default function MembershipView() {
  return (
    <div className="space-y-10">
      
      {/* Header Banner */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold border border-amber-300">
          <Crown className="w-3.5 h-3.5 text-amber-600" />
          Transparent Matrimonial Membership Plans
        </div>
        <h2 className="text-2xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
          Invest in Your Sacred Journey Together
        </h2>
        <p className="text-sm text-slate-600">
          Connect directly with verified families, view phone numbers, and unlock in-depth 36-Guna Kundli reports.
        </p>
      </div>

      {/* Plans Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {MEMBERSHIP_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-3xl p-6 flex flex-col justify-between transition-all duration-300 relative ${
              plan.highlight
                ? 'bg-gradient-to-b from-rose-900 to-brand-950 text-white shadow-2xl scale-105 border-2 border-amber-400'
                : 'bg-white text-slate-800 border border-slate-200 shadow-sm hover:shadow-lg'
            }`}
          >
            {/* Highlight ribbon */}
            {plan.badge && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className={`px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider shadow ${
                  plan.highlight 
                    ? 'bg-amber-400 text-amber-950' 
                    : 'bg-rose-100 text-brand-800 border border-rose-200'
                }`}>
                  {plan.badge}
                </span>
              </div>
            )}

            <div>
              <div className="text-center pt-2 pb-4 border-b border-slate-100/20">
                <h3 className="font-serif font-bold text-xl mb-1">{plan.name}</h3>
                <p className={`text-xs ${plan.highlight ? 'text-rose-200' : 'text-slate-500'}`}>
                  {plan.description}
                </p>
                <div className="mt-4">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
                    {plan.price}
                  </span>
                  <span className={`text-xs ml-1 ${plan.highlight ? 'text-amber-200' : 'text-slate-400'}`}>
                    /{plan.period}
                  </span>
                </div>
              </div>

              {/* Feature Checklist */}
              <ul className="space-y-3 my-6 text-xs">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <div className={`p-0.5 rounded-full mt-0.5 flex-shrink-0 ${
                      plan.highlight ? 'bg-amber-400/20 text-amber-300' : 'bg-rose-50 text-brand-600'
                    }`}>
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </div>
                    <span className={plan.highlight ? 'text-rose-100' : 'text-slate-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Plan Action CTA */}
            <button
              onClick={() => alert(`Selected ${plan.name}! In production, this opens secure payment gateway.`)}
              className={`w-full py-3 rounded-2xl text-xs font-bold transition shadow-md ${
                plan.highlight
                  ? 'bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-amber-950 font-extrabold shadow-amber-500/30'
                  : 'bg-slate-900 hover:bg-slate-800 text-white'
              }`}
            >
              {plan.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="bg-gradient-to-r from-amber-50 via-rose-50 to-amber-50 rounded-3xl p-6 sm:p-8 border border-amber-200/80">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center mb-2">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">100% Verified Phone Numbers</h4>
            <p className="text-xs text-slate-600 mt-1">Every contact number is verified with OTP and manual family check.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-brand-700 flex items-center justify-center mb-2">
              <Heart className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">1.4 Million Happy Weddings</h4>
            <p className="text-xs text-slate-600 mt-1">Trusted by families across communities and global NRI circles.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center mb-2">
              <Headphones className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-sm">Personal Matrimony Advisor</h4>
            <p className="text-xs text-slate-600 mt-1">Assistance with family introductions and horoscope queries.</p>
          </div>
        </div>
      </div>

    </div>
  );
}
