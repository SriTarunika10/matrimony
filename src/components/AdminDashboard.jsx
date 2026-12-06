import React, { useState } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  XCircle,
  Clock,
  FileText,
  MapPin,
  ArrowLeft,
  Check,
  X,
  AlertTriangle
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function AdminDashboard({
  profiles,
  onApproveProfile,
  onRejectProfile,
  onBackToCustomerView
}) {
  const [activeTab, setActiveTab] = useState('pending'); // 'pending' | 'approved' | 'rejected'
  const [rejectionNote, setRejectionNote] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [profileToReject, setProfileToReject] = useState(null);
  const [previewJaatagam, setPreviewJaatagam] = useState(null);

  const pendingList = profiles.filter(p => p.status === 'pending');
  const approvedList = profiles.filter(p => p.status === 'approved');
  const rejectedList = profiles.filter(p => p.status === 'rejected');

  const displayedList =
    activeTab === 'pending' ? pendingList :
      activeTab === 'approved' ? approvedList : rejectedList;

  const handleApprove = (profile) => {
    onApproveProfile(profile.id);
  };

  const openRejectModal = (profile) => {
    setProfileToReject(profile);
    setRejectionNote('');
    setShowRejectModal(true);
  };

  const confirmReject = () => {
    if (!profileToReject) return;
    onRejectProfile(profileToReject.id, rejectionNote || 'Does not meet Sanmarga or Jaatagam verification standards.');
    setShowRejectModal(false);
    setProfileToReject(null);
  };

  return (
    <div className="space-y-6">

      {/* Admin Portal Header Banner */}
      <div className="bg-white border border-line rounded-xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-evergreen-light text-evergreen text-xs font-semibold mb-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              Administrative Verification Desk
            </div>
            <h1 className="text-xl font-bold text-content-primary">
              Vallalar Matrimony — Central Verification Management
            </h1>
            <p className="text-xs text-content-secondary mt-1">
              Review new account submissions. Only profiles marked as <strong className="text-evergreen font-semibold">Approved</strong> are published to the member directory.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onBackToCustomerView}
              className="h-10 px-4 bg-surface-secondary hover:bg-line border border-line text-content-primary rounded-lg text-xs font-semibold transition flex items-center gap-2"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Preview Customer View</span>
            </button>
          </div>
        </div>

        {/* Quick Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-6">
          <div
            onClick={() => setActiveTab('pending')}
            className={`p-4 rounded-lg border cursor-pointer transition ${activeTab === 'pending'
              ? 'bg-evergreen-light border-evergreen/40 shadow-xs'
              : 'bg-surface-secondary border-line hover:border-line-active'
              }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-content-secondary">Pending Approvals</span>
              <Clock className="w-4 h-4 text-brass" />
            </div>
            <span className="text-2xl font-bold text-content-primary mt-1 block">
              {pendingList.length}
            </span>
            <span className="text-[11px] text-content-muted">Awaiting administrative check</span>
          </div>

          <div
            onClick={() => setActiveTab('approved')}
            className={`p-4 rounded-lg border cursor-pointer transition ${activeTab === 'approved'
              ? 'bg-evergreen-light border-evergreen/40 shadow-xs'
              : 'bg-surface-secondary border-line hover:border-line-active'
              }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-content-secondary">Approved & Live</span>
              <CheckCircle2 className="w-4 h-4 text-evergreen" />
            </div>
            <span className="text-2xl font-bold text-content-primary mt-1 block">
              {approvedList.length}
            </span>
            <span className="text-[11px] text-content-muted">Visible to all registered members</span>
          </div>

          <div
            onClick={() => setActiveTab('rejected')}
            className={`p-4 rounded-lg border cursor-pointer transition ${activeTab === 'rejected'
              ? 'bg-red-50 border-red-300 shadow-xs'
              : 'bg-surface-secondary border-line hover:border-line-active'
              }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-content-secondary">Rejected Applications</span>
              <XCircle className="w-4 h-4 text-red-500" />
            </div>
            <span className="text-2xl font-bold text-content-primary mt-1 block">
              {rejectedList.length}
            </span>
            <span className="text-[11px] text-content-muted">Hidden from public directory</span>
          </div>
        </div>
      </div>

      {/* Tabs navigation */}
      <div className="flex items-center gap-2 border-b border-line pb-2">
        <button
          onClick={() => setActiveTab('pending')}
          className={`h-9 px-4 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${activeTab === 'pending'
            ? 'bg-evergreen text-white shadow-xs'
            : 'text-content-secondary hover:text-content-primary hover:bg-surface-secondary'
            }`}
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Pending Approvals ({pendingList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('approved')}
          className={`h-9 px-4 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${activeTab === 'approved'
            ? 'bg-evergreen text-white shadow-xs'
            : 'text-content-secondary hover:text-content-primary hover:bg-surface-secondary'
            }`}
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Approved Profiles ({approvedList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('rejected')}
          className={`h-9 px-4 rounded-lg text-xs font-semibold transition flex items-center gap-1.5 ${activeTab === 'rejected'
            ? 'bg-evergreen text-white shadow-xs'
            : 'text-content-secondary hover:text-content-primary hover:bg-surface-secondary'
            }`}
        >
          <XCircle className="w-3.5 h-3.5" />
          <span>Rejected ({rejectedList.length})</span>
        </button>
      </div>

      {/* Profiles Review List */}
      <div className="space-y-3">
        {displayedList.length === 0 ? (
          <div className="bg-white rounded-xl p-10 text-center border border-line">
            <ShieldCheck className="w-10 h-10 text-content-muted mx-auto mb-2.5" />
            <h3 className="text-sm font-semibold text-content-primary">
              No profiles in {activeTab} queue
            </h3>
            <p className="text-xs text-content-muted mt-1">
              Newly submitted registrations will automatically appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3">
            {displayedList.map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl p-4 sm:p-5 border border-line transition flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                {/* Left: Avatar, Name, Basic details */}
                <div className="flex items-start gap-3.5">
                  <img
                    src={p.photo}
                    alt={p.name}
                    className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover border border-line flex-shrink-0"
                  />

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-sm text-content-primary">{p.name}</h3>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-surface-secondary text-content-secondary font-semibold border border-line">
                        {p.role} • {p.age} Yrs
                      </span>
                      <span className="text-[10px] text-content-muted font-mono">ID: {p.id}</span>

                      {p.status === 'pending' && (
                        <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200">
                          Pending Review
                        </span>
                      )}
                      {p.status === 'approved' && (
                        <span className="px-2 py-0.5 rounded bg-evergreen-light text-evergreen text-[10px] font-semibold">
                          Live to Members
                        </span>
                      )}
                      {p.status === 'rejected' && (
                        <span className="px-2 py-0.5 rounded bg-red-50 text-red-700 text-[10px] font-semibold border border-red-200">
                          Rejected
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-content-secondary">
                      {p.job} • {p.salary} • {p.education}
                    </p>

                    <p className="text-xs text-content-secondary flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-content-muted flex-shrink-0" />
                      <span>
                        {p.address?.doorNo}, {p.address?.street}, {p.address?.city}, {p.address?.district} - {p.address?.pincode}
                      </span>
                    </p>

                    <p className="text-[10px] text-content-muted">
                      Submitted: {p.submittedAt}
                    </p>
                  </div>
                </div>

                {/* Center: Key Vallalar & Non-Veg Criteria */}
                <div className="bg-surface-secondary p-3 rounded-lg border border-line text-xs space-y-1 min-w-[260px]">
                  <div className="flex items-center justify-between">
                    <span className="text-content-secondary">Religion:</span>
                    <strong className="text-content-primary">{p.religion}</strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-content-secondary">Vallalar Follower:</span>
                    <strong className="text-content-primary">{p.vallalarFollowYears} Years</strong>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-content-secondary">Eats Non-Veg?:</span>
                    <strong className={p.eatNonVeg === 'No' ? 'text-evergreen' : 'text-amber-800'}>
                      {p.eatNonVeg === 'No' ? 'No (Pure Vegetarian)' : 'Yes'}
                    </strong>
                  </div>

                  {p.eatNonVeg === 'Yes' && (
                    <div className="text-[10px] text-amber-900 bg-amber-50 p-1.5 rounded border border-amber-200">
                      <strong>Note:</strong> {p.nonVegFollowYears}
                    </div>
                  )}

                  <div className="pt-1 flex items-center justify-between border-t border-line/60">
                    <span className="text-content-secondary">Jaatagam:</span>
                    <button
                      onClick={() => setPreviewJaatagam(p)}
                      className="text-xs font-semibold text-evergreen hover:underline flex items-center gap-1"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      View Chart ({p.raasi})
                    </button>
                  </div>
                </div>

                {/* Right: Actions (Approve / Reject) */}
                <div className="flex sm:flex-col items-center justify-end gap-2 min-w-[150px]">
                  {p.status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleApprove(p)}
                        className="w-full h-8 px-3 rounded-lg bg-evergreen hover:bg-evergreen-dark text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>Approve</span>
                      </button>

                      <button
                        onClick={() => openRejectModal(p)}
                        className="w-full h-8 px-3 rounded-lg bg-white hover:bg-red-50 text-red-700 border border-line font-medium text-xs flex items-center justify-center gap-1.5 transition"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>Reject</span>
                      </button>
                    </>
                  )}

                  {p.status === 'approved' && (
                    <div className="text-center space-y-1 w-full">
                      <span className="inline-flex items-center gap-1 text-evergreen font-semibold text-xs">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Active in Directory
                      </span>
                      <button
                        onClick={() => openRejectModal(p)}
                        className="w-full text-[10px] text-content-muted hover:text-red-700 transition"
                      >
                        Revoke Approval
                      </button>
                    </div>
                  )}

                  {p.status === 'rejected' && (
                    <div className="text-center space-y-1 w-full">
                      <p className="text-[10px] text-red-700">
                        {p.rejectionReason || 'Rejected by Admin'}
                      </p>
                      <button
                        onClick={() => handleApprove(p)}
                        className="w-full h-7 bg-surface-secondary text-content-primary border border-line rounded text-xs font-medium hover:bg-line"
                      >
                        Re-Approve
                      </button>
                    </div>
                  )}
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      {/* Reject Modal */}
      {showRejectModal && profileToReject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white rounded-xl p-6 shadow-xl border border-line">
            <h3 className="font-bold text-base text-content-primary mb-1">
              Reject Registration: {profileToReject.name}
            </h3>
            <p className="text-xs text-content-secondary mb-4">
              State the reason why this profile cannot be approved for publication.
            </p>

            <div className="space-y-3 mb-4 text-xs">
              <div>
                <label className="block font-medium text-content-primary mb-1">Reason for Rejection *</label>
                <textarea
                  rows="3"
                  value={rejectionNote}
                  onChange={(e) => setRejectionNote(e.target.value)}
                  placeholder="e.g. Incomplete Jaatagam scan / Non-veg consumption does not comply with institutional policy."
                  className="w-full p-2.5 rounded-lg border border-line focus:outline-none focus:border-line-active text-xs"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setShowRejectModal(false)}
                className="h-9 px-4 text-xs font-medium text-content-secondary hover:text-content-primary rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={confirmReject}
                className="h-9 px-4 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-semibold transition"
              >
                Confirm Rejection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Jaatagam Inspection Modal */}
      {previewJaatagam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-xl bg-white rounded-xl p-6 shadow-xl border border-line">
            <div className="flex items-center justify-between pb-3 border-b border-line mb-4">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-evergreen-muted" />
                <h3 className="font-bold text-sm text-content-primary">
                  Jaatagam Verification: {previewJaatagam.name}
                </h3>
              </div>
              <button
                onClick={() => setPreviewJaatagam(null)}
                className="p-1 rounded text-content-muted hover:text-content-primary"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-2 bg-surface-secondary p-3 rounded-lg border border-line text-xs mb-4">
              <div>
                <span className="text-content-muted block text-[10px]">Raasi</span>
                <strong className="text-content-primary">{previewJaatagam.raasi}</strong>
              </div>
              <div>
                <span className="text-content-muted block text-[10px]">Nakshatram</span>
                <strong className="text-content-primary">{previewJaatagam.nakshatram}</strong>
              </div>
              <div>
                <span className="text-content-muted block text-[10px]">Lagnam</span>
                <strong className="text-content-primary">{previewJaatagam.lagnam || 'Thulam'}</strong>
              </div>
              <div>
                <span className="text-content-muted block text-[10px]">Dosham</span>
                <strong className="text-evergreen">{previewJaatagam.dosham}</strong>
              </div>
            </div>

            {/* Clean Vedic Kundli Chart */}
            <div className="border border-line rounded-lg p-3 bg-white text-center mb-4">
              <span className="text-xs font-semibold text-content-primary block mb-2 font-tamil">
                ராசி சக்கரம் (Verified Horoscope)
              </span>
              <div className="max-w-xs mx-auto grid grid-cols-4 grid-rows-4 h-48 border border-line text-[10px] font-medium bg-white">
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">மீனம்</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">மேஷம்</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">ரிஷபம்</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">மிதுனம்</div>

                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">கும்பம்</div>
                <div className="col-span-2 row-span-2 border border-line bg-surface-secondary flex flex-col items-center justify-center">
                  <span className="text-xs font-bold text-content-primary font-tamil">ராசி</span>
                  <span className="text-[10px] text-content-secondary">{previewJaatagam.raasi}</span>
                  <span className="text-[9px] text-evergreen font-semibold mt-0.5">சுத்த ஜாதகம்</span>
                </div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">கடகம்</div>

                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">மகரம்</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">சிம்மம்</div>

                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">தனுசு</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">விருச்சிகம்</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil bg-evergreen-light text-evergreen font-bold">துலாம்</div>
                <div className="border border-line/60 p-1 flex items-center justify-center font-tamil">கன்னி</div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => setPreviewJaatagam(null)}
                className="h-9 px-4 bg-evergreen text-white rounded-lg text-xs font-semibold hover:bg-evergreen-dark transition"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
