import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  Home, 
  User,
  ArrowRight,
  ArrowLeft,
  Briefcase,
  Flame,
  Check,
  Calendar,
  MapPin,
  Save,
  Clock,
  Sparkles,
  HelpCircle,
  AlertCircle
} from 'lucide-react';
import { VALLALAR_MAHAMANTHIRAM, VALLALAR_MOTTO } from '../data/mockProfiles';

export default function RegistrationModal({ isOpen, onClose, onRegisterSuccess }) {
  if (!isOpen) return null;

  // Question step tracker (1 to 8: 7 questions + 1 final review)
  const [currentStep, setCurrentStep] = useState(1);
  const totalQuestions = 7;

  // Form Fields State
  const [formData, setFormData] = useState({
    // Question 1: Name & Gender
    name: 'Sri Tarunika',
    gender: 'Female',
    age: '26',
    dob: '1999-05-12',
    height: "5' 5\" (165 cm)",
    motherTongue: 'Tamil',
    phone: '9840123456',
    
    // Question 2: Residential Address
    doorNo: '3/134, VKV Nagar',
    street: 'Sanmarga Salai',
    city: 'Coimbatore',
    district: 'Coimbatore',
    state: 'Tamil Nadu',
    pincode: '641022',

    // Question 3: Religion & Faith Tradition
    religion: 'Samarasa Suddha Sanmarga',
    casteTradition: 'Sanmarga Universal Fellowship (No Caste Barrier)',
    spiritualInitiation: 'Follower of Arutperunjothi and Vadalur Dharma Salai teachings',

    // Question 4: Job & Salary
    job: 'Senior AI/ML Engineer',
    employedIn: 'Leading Technology Firm',
    salary: '₹12 - 18 Lakhs P.A.',
    education: 'B.Tech / M.S. Information Technology',

    // Question 5: How many years following Vallalar
    vallalarFollowYears: '5',
    vallalarExperience: 'Daily Arutperunjothi Agaval recitation and active in Sanmarga Annadhanam service.',

    // Question 6: Do you eat Non-veg?
    eatNonVeg: 'No', // 'No' or 'Yes'
    nonVegFollowYears: '', // Required if eatNonVeg === 'Yes'
    willingToTransition: 'Yes',

    // Question 7: Jaatagam / Horoscope Upload
    jaatagamUploaded: true,
    jaatagamFileName: 'Jathagam_Chart_Scan.jpg',
    raasi: 'Kanni (Virgo)',
    nakshatram: 'Uthiram',
    lagnam: 'Thulam',
    dosham: 'No Dosham / Suddha Jathagam',

    about: 'Dedicated to Vallalar Sanmarga, Jeeva Karunyam, and compassionate family life.'
  });

  const [draftSavedTime, setDraftSavedTime] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [stepError, setStepError] = useState('');

  const districts = [
    'Cuddalore (Vadalur)', 'Chennai', 'Coimbatore', 'Tiruchirappalli (Trichy)', 
    'Madurai', 'Salem', 'Thanjavur', 'Kanchipuram', 'Vellore', 'Erode', 
    'Tirunelveli', 'Dindigul', 'Villupuram', 'Other'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setStepError('');
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({ 
        ...prev, 
        jaatagamFileName: file.name,
        jaatagamUploaded: true 
      }));
    }
  };

  // Explicit Save Draft action
  const handleSaveDraft = () => {
    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setDraftSavedTime(timeStr);
    setTimeout(() => setDraftSavedTime(null), 3000);
  };

  // Step Validation before progressing
  const validateAndNext = () => {
    if (currentStep === 1) {
      if (!formData.name.trim()) {
        setStepError('Please enter candidate full name.');
        return;
      }
      if (!formData.age || parseInt(formData.age, 10) < 18) {
        setStepError('Please enter a valid age (18 or older).');
        return;
      }
    } else if (currentStep === 2) {
      if (!formData.city.trim()) {
        setStepError('Please enter your City / Town.');
        return;
      }
    } else if (currentStep === 3) {
      if (!formData.religion.trim()) {
        setStepError('Please specify religion / spiritual tradition.');
        return;
      }
    } else if (currentStep === 4) {
      if (!formData.job.trim()) {
        setStepError('Please enter candidate profession / job.');
        return;
      }
    } else if (currentStep === 5) {
      if (!formData.vallalarFollowYears) {
        setStepError('Please select how many years you are following Vallalar.');
        return;
      }
    } else if (currentStep === 6) {
      if (formData.eatNonVeg === 'Yes' && !formData.nonVegFollowYears.trim()) {
        setStepError('Please specify how many years you have followed non-veg diet.');
        return;
      }
    } else if (currentStep === 7) {
      if (!formData.jaatagamUploaded) {
        setStepError('Please upload your Jaatagam chart scan or document.');
        return;
      }
    }
    
    setStepError('');
    setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setStepError('');
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleFinalSubmit = () => {
    const newProfile = {
      id: `VM-${Math.floor(100 + Math.random() * 900)}`,
      name: formData.name,
      gender: formData.gender,
      role: formData.gender === 'Female' ? 'Bride' : 'Groom',
      age: parseInt(formData.age, 10) || 26,
      dob: formData.dob,
      height: formData.height,
      photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80',
      religion: formData.religion,
      caste: "Samarasa Suddha Sanmarga",
      motherTongue: formData.motherTongue,
      job: formData.job,
      employedIn: formData.employedIn || 'Institution / Corporate',
      salary: formData.salary,
      education: formData.education || 'Graduate Degree',
      
      address: {
        doorNo: formData.doorNo || 'Illam',
        street: formData.street || 'Sanmarga Salai',
        city: formData.city,
        district: formData.district,
        state: 'Tamil Nadu',
        pincode: formData.pincode || '607303'
      },

      vallalarFollowYears: parseInt(formData.vallalarFollowYears, 10) || 1,
      vallalarExperience: formData.vallalarExperience,
      eatNonVeg: formData.eatNonVeg,
      nonVegFollowYears: formData.eatNonVeg === 'Yes' 
        ? formData.nonVegFollowYears 
        : 'Pure Vegetarian (Jeeva Karunyam Practitioner)',

      jaatagamUploaded: formData.jaatagamUploaded,
      jaatagamFileName: formData.jaatagamFileName || 'Candidate_Jaatagam.pdf',
      jaatagamPreviewUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      raasi: formData.raasi,
      nakshatram: formData.nakshatram,
      lagnam: formData.lagnam,
      dosham: formData.dosham,

      status: 'pending',
      submittedAt: 'Just now (New Registration)',
      approvedAt: null,
      approvedBy: null,
      rejectionReason: '',
      about: formData.about,
      family: {
        father: 'Sanmarga Devotee',
        mother: 'Homemaker',
        siblings: '1 Sibling'
      }
    };

    onRegisterSuccess(newProfile);
    setSubmitted(true);
  };

  const questionTitles = [
    "Candidate Full Name & Gender",
    "Residential Address",
    "Religion & Spiritual Tradition",
    "Profession & Annual Salary",
    "Years Following Vallalar Sanmarga",
    "Non-Veg Dietary Assessment",
    "Jaatagam (Horoscope) Upload",
    "Review & Submit for Admin Approval"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
      
      {/* Modal Container (White & Sandal Theme) */}
      <div className="relative w-full max-w-2xl bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col my-auto border border-line">
        
        {/* ================= MODAL TOP HEADER ================= */}
        <div className="p-5 flex items-center justify-between border-b border-line bg-white">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shadow-2xs bg-sandal-700 text-jyothi">
              🪔
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-bold text-sm leading-tight text-content-primary">
                  Vallalar Matrimony Registration
                </h2>
                
                {/* Sanmarga Flag Pill Indicator */}
                <div className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-sandal-100 border border-line">
                  <div className="w-3.5 h-2.5 rounded-xs overflow-hidden flex flex-col border border-slate-300">
                    <div className="h-1.5 w-full bg-jyothi" />
                    <div className="h-1 w-full bg-white" />
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-sandal-600">
                    Sanmarga
                  </span>
                </div>

                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-sandal-100 text-sandal-700">
                  Step {currentStep} of {currentStep <= totalQuestions ? totalQuestions : 'Review'}
                </span>
              </div>
              <p className="text-[11px] mt-0.5 text-content-secondary">
                {submitted ? 'Completed' : questionTitles[currentStep - 1]}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Draft Saved Feedback Toast */}
            {draftSavedTime && (
              <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 animate-in fade-in">
                <Check className="w-3 h-3 text-amber-600" />
                Draft saved at {draftSavedTime}
              </span>
            )}

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition cursor-pointer"
              title="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Linear Progress Bar (Sandal & Gold) */}
        {!submitted && (
          <div className="w-full bg-sandal-100 h-1.5 border-b border-line">
            <div 
              className="h-1.5 bg-sandal-700 transition-all duration-300"
              style={{ width: `${(Math.min(currentStep, totalQuestions) / totalQuestions) * 100}%` }}
            />
          </div>
        )}

        {/* ================= MODAL BODY ================= */}
        <div className="p-6 sm:p-8 text-xs text-content-primary" style={{ minHeight: '380px' }}>
          
          {submitted ? (
            /* ================= SUBMISSION SUCCESS STATE ================= */
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-sm bg-sandal-100 text-sandal-700">
                <CheckCircle2 className="w-10 h-10 text-sandal-700" />
              </div>

              <div className="space-y-1">
                <h3 className="text-lg font-bold text-content-primary">
                  Account Submitted for Admin Verification
                </h3>
                <p className="text-xs max-w-md mx-auto leading-relaxed text-content-secondary">
                  Your details and Jaatagam file have been forwarded to the <strong>Vadalur Central Administrative Desk</strong>.
                </p>
              </div>

              <div className="p-4 rounded-xl text-left text-xs max-w-md mx-auto space-y-2 bg-sandal-100 border border-line">
                <div className="flex justify-between items-center pb-2 border-b border-line">
                  <span className="text-content-secondary">Application Status:</span>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-amber-100 text-amber-900 border border-amber-300">
                    Pending Admin Approval
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-content-secondary">Candidate:</span>
                  <strong className="text-content-primary">{formData.name} ({formData.gender})</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-content-secondary">Years Following Vallalar:</span>
                  <strong className="text-content-primary">{formData.vallalarFollowYears} Years</strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-content-secondary">Jeeva Karunyam:</span>
                  <strong className="text-sandal-700">
                    {formData.eatNonVeg === 'No' ? 'Pure Vegetarian (ஜீவகாருண்யம்)' : `Non-veg (${formData.nonVegFollowYears})`}
                  </strong>
                </div>
                <div className="flex justify-between">
                  <span className="text-content-secondary">Uploaded Jaatagam:</span>
                  <strong className="text-content-primary">{formData.jaatagamFileName}</strong>
                </div>
              </div>

              <p className="text-xs max-w-md mx-auto leading-relaxed text-content-muted">
                Note: As per Samarasa Suddha Sanmarga rules, profiles are made public to other members <strong>only after official review and approval</strong> by the Admin.
              </p>

              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="h-11 px-8 rounded-lg text-xs font-semibold text-white transition shadow-sm cursor-pointer bg-sandal-700"
                >
                  Close & Return to Sign In
                </button>
              </div>
            </div>
          ) : (
            /* ================= SINGLE QUESTION AT A TIME ================= */
            <div className="space-y-6">
              
              {/* Step Error Notice */}
              {stepError && (
                <div className="p-3 rounded-lg text-xs font-semibold flex items-center gap-2 bg-red-50 border border-red-200 text-red-700">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{stepError}</span>
                </div>
              )}

              {/* ================= QUESTION 1 OF 7: CANDIDATE NAME & GENDER ================= */}
              {currentStep === 1 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 1 of 7 • Candidate Identity
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      What is the candidate's full name and gender?
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Please provide the official legal name and alliance details for matrimonial records.
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Candidate Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Sri Tarunika / R. Saravanan"
                        className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        autoFocus
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Alliance (Gender) *
                        </label>
                        <select
                          name="gender"
                          value={formData.gender}
                          onChange={handleInputChange}
                          className="w-full h-11 px-3.5 rounded-lg text-xs bg-white border border-line"
                        >
                          <option value="Female">Bride (பெண்)</option>
                          <option value="Male">Groom (ஆண்)</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Age & Date of Birth *
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleInputChange}
                            placeholder="Age (e.g. 26)"
                            className="w-full h-11 px-3 rounded-lg text-xs border border-line bg-white"
                          />
                          <input
                            type="date"
                            name="dob"
                            value={formData.dob}
                            onChange={handleInputChange}
                            className="w-full h-11 px-2.5 rounded-lg text-xs border border-line bg-white"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Height
                        </label>
                        <input
                          type="text"
                          name="height"
                          value={formData.height}
                          onChange={handleInputChange}
                          placeholder="e.g. 5' 5&quot; (165 cm)"
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Contact Phone Number *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          placeholder="e.g. 9840123456"
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= QUESTION 2 OF 7: RESIDENTIAL ADDRESS ================= */}
              {currentStep === 2 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 2 of 7 • Residential Address
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      What is your complete residential address?
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Residential details are required for institutional verification and family communication.
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Door No / House Name *
                        </label>
                        <input
                          type="text"
                          name="doorNo"
                          value={formData.doorNo}
                          onChange={handleInputChange}
                          placeholder="e.g. 3/134, VKV Nagar, Arul Illam"
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                          autoFocus
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Street / Locality
                        </label>
                        <input
                          type="text"
                          name="street"
                          value={formData.street}
                          onChange={handleInputChange}
                          placeholder="e.g. Sanmarga Salai, 2nd Cross"
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          City / Town *
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          placeholder="e.g. Coimbatore / Vadalur"
                          required
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          District *
                        </label>
                        <select
                          name="district"
                          value={formData.district}
                          onChange={handleInputChange}
                          className="w-full h-11 px-3.5 rounded-lg text-xs bg-white border border-line"
                        >
                          {districts.map((d, i) => (
                            <option key={i} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Postal Pincode *
                        </label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          placeholder="e.g. 641022"
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          State
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          readOnly
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-sandal-100 text-content-secondary"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= QUESTION 3 OF 7: RELIGION ================= */}
              {currentStep === 3 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 3 of 7 • Spiritual Tradition
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      What is your religion and faith tradition?
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Vallalar Matrimony is dedicated to Samarasa Suddha Sanmarga universal fellowship.
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Religion / Spiritual Path *
                      </label>
                      <input
                        type="text"
                        name="religion"
                        value={formData.religion}
                        onChange={handleInputChange}
                        className="w-full h-11 px-3.5 rounded-lg text-xs font-semibold border border-line bg-white text-sandal-700"
                        autoFocus
                      />
                      <p className="text-[11px] mt-1 text-slate-500">
                        Default: Samarasa Suddha Sanmarga Sathya Sangam (All Sanmarga & Arutperunjothi followers are welcome).
                      </p>
                    </div>

                    <div className="p-4 rounded-xl space-y-2 bg-sandal-100 border border-line">
                      <span className="font-semibold text-xs block text-content-primary">
                        Casteless Brotherhood Principle (சாதி மத பேதமற்ற சன்மார்க்கம்)
                      </span>
                      <p className="text-xs leading-relaxed text-content-secondary">
                        In accordance with Thiru Arutprakasa Vallalar's divine precept, our platform unites souls on the foundation of <em>Jeeva Karunyam</em> (universal compassion to all life) and truth without caste divisions.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Mother Tongue
                      </label>
                      <input
                        type="text"
                        name="motherTongue"
                        value={formData.motherTongue}
                        onChange={handleInputChange}
                        className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= QUESTION 4 OF 7: JOB & SALARY ================= */}
              {currentStep === 4 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 4 of 7 • Profession & Income
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      What is your job and annual salary?
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Specify the candidate's career designation, employer, and annual compensation range.
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Job / Profession *
                      </label>
                      <input
                        type="text"
                        name="job"
                        value={formData.job}
                        onChange={handleInputChange}
                        placeholder="e.g. Senior AI/ML Engineer / Doctor / Professor / Business"
                        required
                        className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        autoFocus
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Employer / Institution / Firm
                        </label>
                        <input
                          type="text"
                          name="employedIn"
                          value={formData.employedIn}
                          onChange={handleInputChange}
                          placeholder="e.g. Leading Technology Firm"
                          className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                          Annual Salary Range *
                        </label>
                        <select
                          name="salary"
                          value={formData.salary}
                          onChange={handleInputChange}
                          className="w-full h-11 px-3.5 rounded-lg text-xs bg-white border border-line"
                        >
                          <option value="₹3 - 5 Lakhs P.A.">₹3 - 5 Lakhs P.A.</option>
                          <option value="₹5 - 8 Lakhs P.A.">₹5 - 8 Lakhs P.A.</option>
                          <option value="₹8 - 12 Lakhs P.A.">₹8 - 12 Lakhs P.A.</option>
                          <option value="₹12 - 18 Lakhs P.A.">₹12 - 18 Lakhs P.A.</option>
                          <option value="₹18 - 25 Lakhs P.A.">₹18 - 25 Lakhs P.A.</option>
                          <option value="₹25 - 40 Lakhs P.A.">₹25 - 40 Lakhs P.A.</option>
                          <option value="₹40 Lakhs+ P.A.">₹40 Lakhs+ P.A.</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Highest Educational Qualification
                      </label>
                      <input
                        type="text"
                        name="education"
                        value={formData.education}
                        onChange={handleInputChange}
                        placeholder="e.g. B.Tech / M.S. Information Technology"
                        className="w-full h-11 px-3.5 rounded-lg text-xs border border-line bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= QUESTION 5 OF 7: YEARS FOLLOWING VALLALAR ================= */}
              {currentStep === 5 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 5 of 7 • Sanmarga Association
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      How many years have you been following Vallalar?
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Indicate how long you and your family have embraced Thiru Arutprakasa Vallalar's path.
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Years of Following Vallalar *
                      </label>
                      <select
                        name="vallalarFollowYears"
                        value={formData.vallalarFollowYears}
                        onChange={handleInputChange}
                        className="w-full h-11 px-3.5 rounded-lg text-xs bg-white border border-line"
                        autoFocus
                      >
                        <option value="1">1 - 2 Years (Recent Practitioner)</option>
                        <option value="3">3 - 5 Years (Active Devotee)</option>
                        <option value="7">6 - 9 Years (Committed Follower)</option>
                        <option value="10">10+ Years (Senior Sanmarga Practitioner)</option>
                        <option value="20">Since Childhood / Born into Sanmarga Family</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold mb-1.5 text-content-primary">
                        Daily Prayer & Sanmarga Service Details
                      </label>
                      <textarea
                        rows={3}
                        name="vallalarExperience"
                        value={formData.vallalarExperience}
                        onChange={handleInputChange}
                        placeholder="e.g. Daily Arutperunjothi Agaval recitation, Vadalur Thai Poosam pilgrimage, and participation in Sanmarga Annadhanam service."
                        className="w-full p-3.5 rounded-lg text-xs border border-line bg-white"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* ================= QUESTION 6 OF 7: DO YOU EAT NON-VEG? ================= */}
              {currentStep === 6 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 6 of 7 • Jeeva Karunyam Assessment
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      Do you eat Non-veg?
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Vallalar proclaimed: <em>"ஜீவகாருண்யமே மோட்ச வீட்டின் திறவுகோல்"</em> (Compassion to all life is the key to liberation).
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    {/* Radio Options */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <label 
                        className={`p-4 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                          formData.eatNonVeg === 'No' 
                            ? 'border-sandal-700 bg-sandal-100 shadow-xs' 
                            : 'border-line hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="eatNonVeg"
                          value="No"
                          checked={formData.eatNonVeg === 'No'}
                          onChange={handleInputChange}
                          className="mt-1 w-4 h-4 text-sandal-700"
                        />
                        <div>
                          <span className="font-bold text-xs block text-sandal-700">
                            No — Pure Vegetarian
                          </span>
                          <span className="text-[11px] text-content-secondary">
                            Strict Jeeva Karunyam practitioner (no meat, fish, or egg).
                          </span>
                        </div>
                      </label>

                      <label 
                        className={`p-4 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                          formData.eatNonVeg === 'Yes' 
                            ? 'border-amber-500 bg-amber-50/50 shadow-xs' 
                            : 'border-line hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="eatNonVeg"
                          value="Yes"
                          checked={formData.eatNonVeg === 'Yes'}
                          onChange={handleInputChange}
                          className="mt-1 w-4 h-4 text-amber-600"
                        />
                        <div>
                          <span className="font-bold text-xs block" style={{ color: '#854D0E' }}>
                            Yes — Currently Consume Non-veg
                          </span>
                          <span className="text-[11px] text-content-secondary">
                            Requires declaring duration and transition willingness.
                          </span>
                        </div>
                      </label>
                    </div>

                    {/* CONDITIONAL SUB-QUESTION: IF YES, ASK HOW MANY YEARS */}
                    {formData.eatNonVeg === 'Yes' && (
                      <div 
                        className="p-5 rounded-xl space-y-3.5 animate-in slide-in-from-top-2 duration-200"
                        style={{ backgroundColor: '#FEF9C3', border: '1px solid #FDE047' }}
                      >
                        <div className="flex items-center gap-2">
                          <AlertCircle className="w-4 h-4 text-amber-700 flex-shrink-0" />
                          <h4 className="font-bold text-xs text-amber-900">
                            Required Follow-up: How many years have you followed a Non-veg diet?
                          </h4>
                        </div>
                        
                        <div>
                          <label className="block text-[11px] font-semibold text-amber-800 mb-1">
                            Duration & Diet Details *
                          </label>
                          <input
                            type="text"
                            name="nonVegFollowYears"
                            value={formData.nonVegFollowYears}
                            onChange={handleInputChange}
                            placeholder="e.g. Following non-veg for 4 years; strictly willing to transition to vegetarianism."
                            className="w-full h-11 px-3.5 rounded-lg text-xs bg-white"
                            style={{ border: '1px solid #EAB308' }}
                            autoFocus
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] font-semibold text-amber-800 mb-1">
                            Willingness to transition to Sanmarga Pure Vegetarianism upon marriage:
                          </label>
                          <select
                            name="willingToTransition"
                            value={formData.willingToTransition}
                            onChange={handleInputChange}
                            className="w-full h-10 px-3 rounded-lg text-xs bg-white"
                            style={{ border: '1px solid #EAB308' }}
                          >
                            <option value="Yes">Yes — Fully willing to embrace strict vegetarianism</option>
                            <option value="Gradual">Gradual — Transitioning over the next few months</option>
                            <option value="Discussion">Open to discuss with alliance family</option>
                          </select>
                        </div>
                        
                        <p className="text-[11px] text-amber-700">
                          ⚠️ Notice: The Administrative Verification Desk evaluates dietary declarations prior to profile approval.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ================= QUESTION 7 OF 7: UPLOAD JAATAGAM ================= */}
              {currentStep === 7 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Question 7 of 7 • Horoscope Verification
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      Please upload your Jaatagam (Horoscope Chart)
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Upload a legible scan of the birth chart for astrological matching and administrative verification.
                    </p>
                  </div>

                  <div className="space-y-4 pt-1">
                    {/* File Upload Box */}
                    <div className="border-2 border-dashed border-sandal-600 rounded-xl p-6 text-center cursor-pointer transition relative bg-sandal-100">
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                      />
                      <Upload className="w-8 h-8 mx-auto mb-2 text-sandal-700" />
                      <p className="font-bold text-xs text-content-primary">
                        {formData.jaatagamFileName || 'Click to select or drag Jaatagam file (PDF / Image)'}
                      </p>
                      <p className="text-[11px] mt-1 text-content-secondary">
                        Supported formats: JPG, PNG, PDF (Max size: 10 MB). Clear scan of Raasi and Navamsa chart.
                      </p>
                      {formData.jaatagamUploaded && (
                        <span className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-100 text-amber-900 border border-amber-300">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          File Attached: {formData.jaatagamFileName}
                        </span>
                      )}
                    </div>

                    {/* Astrological Parameters */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div>
                        <label className="block text-xs font-semibold mb-1 text-content-primary">
                          Raasi (Moon Sign)
                        </label>
                        <input
                          type="text"
                          name="raasi"
                          value={formData.raasi}
                          onChange={handleInputChange}
                          placeholder="e.g. Kanni (Virgo)"
                          className="w-full h-10 px-3 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1 text-content-primary">
                          Nakshatram (Birth Star)
                        </label>
                        <input
                          type="text"
                          name="nakshatram"
                          value={formData.nakshatram}
                          onChange={handleInputChange}
                          placeholder="e.g. Uthiram / Hastham"
                          className="w-full h-10 px-3 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-semibold mb-1 text-content-primary">
                          Lagnam
                        </label>
                        <input
                          type="text"
                          name="lagnam"
                          value={formData.lagnam}
                          onChange={handleInputChange}
                          placeholder="e.g. Thulam"
                          className="w-full h-10 px-3 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold mb-1 text-content-primary">
                          Dosham Status
                        </label>
                        <input
                          type="text"
                          name="dosham"
                          value={formData.dosham}
                          onChange={handleInputChange}
                          placeholder="e.g. No Dosham / Suddha Jathagam"
                          className="w-full h-10 px-3 rounded-lg text-xs border border-line bg-white"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= STEP 8: REVIEW & SUBMIT FOR ADMIN APPROVAL ================= */}
              {currentStep === 8 && (
                <div className="space-y-5 animate-in fade-in duration-150">
                  <div className="space-y-1.5 pb-2 border-b border-line">
                    <span className="text-[11px] font-bold uppercase tracking-wider block text-sandal-600">
                      Step 8 • Final Review & Admin Gate
                    </span>
                    <h3 className="text-lg font-bold text-content-primary">
                      Review your responses before submitting
                    </h3>
                    <p className="text-xs text-content-secondary">
                      Ensure all details are accurate. Submissions are queued for verification by the Vadalur Admin Desk.
                    </p>
                  </div>

                  <div className="p-5 rounded-xl space-y-3 text-xs bg-sandal-100 border border-line">
                    <div className="flex justify-between py-1.5 border-b border-line">
                      <span className="text-content-secondary">Q1. Candidate Name:</span>
                      <strong className="text-content-primary">{formData.name} ({formData.gender}, {formData.age} yrs)</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-line">
                      <span className="text-content-secondary">Q2. Address:</span>
                      <strong className="text-content-primary">{formData.doorNo}, {formData.city}, {formData.district}</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-line">
                      <span className="text-content-secondary">Q3. Religion:</span>
                      <strong className="text-content-primary">{formData.religion}</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-line">
                      <span className="text-content-secondary">Q4. Job & Salary:</span>
                      <strong className="text-content-primary">{formData.job} ({formData.salary})</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-line">
                      <span className="text-content-secondary">Q5. Following Vallalar:</span>
                      <strong className="text-content-primary">{formData.vallalarFollowYears} Years</strong>
                    </div>

                    <div className="flex justify-between py-1.5 border-b border-line">
                      <span className="text-content-secondary">Q6. Non-Veg Diet:</span>
                      <strong className="text-sandal-700">
                        {formData.eatNonVeg === 'No' ? 'No (Pure Vegetarian / ஜீவகாருண்யம்)' : `Yes (${formData.nonVegFollowYears})`}
                      </strong>
                    </div>

                    <div className="flex justify-between py-1.5">
                      <span className="text-content-secondary">Q7. Uploaded Jaatagam:</span>
                      <strong className="text-content-primary">{formData.jaatagamFileName} ({formData.raasi} / {formData.nakshatram})</strong>
                    </div>
                  </div>

                  {/* Admin Publishing Gate Reminder */}
                  <div 
                    className="p-4 rounded-xl flex items-start gap-3"
                    style={{ backgroundColor: '#FFFBEB', border: '1px solid #FCD34D' }}
                  >
                    <ShieldCheck className="w-5 h-5 flex-shrink-0 mt-0.5 text-sandal-700" />
                    <p className="text-xs leading-relaxed text-sandal-700">
                      <strong>Strict Admin Verification Policy:</strong> After you click Submit, your profile will be queued as <em>"Pending Approval"</em>. It will <strong>only become visible to other customers</strong> after the Administrative Desk verifies your credentials and approves the submission.
                    </p>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* ================= MODAL FOOTER CONTROLS ================= */}
        {!submitted && (
          <div className="p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white border-t border-line">
            {/* Left: Previous Question / Cancel */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              {currentStep > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="w-full sm:w-auto px-4 h-11 rounded-lg border border-line text-xs font-semibold text-content-secondary hover:text-content-primary hover:bg-sandal-100 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 h-11 rounded-lg border border-line text-xs font-semibold text-content-secondary hover:text-content-primary hover:bg-sandal-100 transition cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>

            {/* Right: Save Draft & Save & Continue Buttons */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              
              {/* EXPLICIT SAVE DRAFT BUTTON (Always accessible) */}
              <button
                type="button"
                onClick={handleSaveDraft}
                className="px-4 h-11 rounded-lg border border-line text-xs font-semibold text-content-secondary hover:text-content-primary hover:bg-sandal-100 transition flex items-center justify-center gap-1.5 cursor-pointer"
                title="Save current progress as draft"
              >
                <Save className="w-4 h-4 text-content-muted" />
                <span>Save Draft</span>
              </button>

              {/* SAVE & CONTINUE / SUBMIT BUTTON (Deep Sandalwood) */}
              {currentStep <= totalQuestions ? (
                <button
                  type="button"
                  onClick={validateAndNext}
                  className="px-6 h-11 rounded-lg text-xs font-semibold text-white shadow-sm transition flex items-center justify-center gap-2 cursor-pointer flex-1 sm:flex-none bg-sandal-700"
                >
                  <span>Save & Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalSubmit}
                  className="px-7 h-11 rounded-lg text-xs font-semibold text-white shadow-sm transition flex items-center justify-center gap-2 cursor-pointer flex-1 sm:flex-none bg-sandal-700"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Submit for Admin Approval</span>
                </button>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}
