// Replace /images/vallalar.jpg with the actual uploaded image path
export const VALLALAR_PHOTO_URL = '/images/vallalar.jpg';

// Vallalar Matrimony - Dedicated Suddha Sanmarga Profile Database
export const INITIAL_PROFILES = [
  {
    id: "VM-801",
    name: "S. Kaveena Devi",
    gender: "Female",
    role: "Bride",
    age: 26,
    dob: "12 May 1999",
    height: "5' 5\" (165 cm)",
    photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=80",
    religion: "Samarasa Suddha Sanmarga (Hindu)",
    caste: "Sanmarga Follower (Casteless Creed)",
    motherTongue: "Tamil",
    job: "Senior Quality Assurance Engineer",
    employedIn: "Zoho Corporation, Chennai",
    salary: "₹14 - 18 Lakhs P.A.",
    education: "B.Tech Computer Science, Anna University",
    phone: "+91 98401 24567",
    parentPhone: "+91 94432 18902",
    contactPerson: "Father (Prof. R. Shanmugam)",
    contactTiming: "9:00 AM - 8:30 PM",
    
    // Address Details
    address: {
      doorNo: "Plot No. 42, Thiru Arutpa Illam",
      street: "Sanmarga Nagar, 3rd Street",
      city: "Cuddalore / Vadalur",
      district: "Cuddalore",
      state: "Tamil Nadu",
      pincode: "607303"
    },
    
    // Vallalar & Jeeva Karunyam Devotion
    vallalarFollowYears: 12,
    vallalarExperience: "Born into a dedicated Sanmarga family. Practicing Arutperunjothi meditation and Agaval parayanam daily. Regular visitor to Vadalur Sathya Gnana Sabai.",
    eatNonVeg: "No",
    nonVegFollowYears: "Born strict vegetarian (Lifelong Jeeva Karunyam)",
    
    // Jaatagam / Horoscope
    jaatagamUploaded: true,
    jaatagamFileName: "Kaveena_Jaatagam_Chart.pdf",
    jaatagamPreviewUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    raasi: "Kanni (Virgo)",
    nakshatram: "Uthiram",
    lagnam: "Thulam",
    dosham: "No Dosham / Suddha Jathagam",
    
    // Admin Approval Status
    status: "approved", // 'approved' | 'pending' | 'rejected'
    approvedAt: "18 Nov 2026",
    approvedBy: "Admin - Vadalur Head Office",
    submittedAt: "17 Nov 2026",
    rejectionReason: "",

    about: "Namaste. Guided by the divine compassion of Vallalar. We believe in Jeeva Karunyam, hunger relief (Annadhanam), and inner light worship. Looking for a virtuous, vegetarian Sanmarga life partner with shared principles.",
    family: {
      father: "Retd. Tamil Professor & Sanmarga Sangam Trustee",
      mother: "Carnatic Vocalist & Homemaker",
      siblings: "1 Elder Brother (Married, Architect in Madurai)"
    }
  },
  {
    id: "VM-802",
    name: "R. Saravanan Sanmarga",
    gender: "Male",
    role: "Groom",
    age: 29,
    dob: "24 Aug 1996",
    height: "5' 11\" (180 cm)",
    photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80",
    religion: "Samarasa Suddha Sanmarga",
    caste: "No Caste (Vallalar Sanmarga)",
    motherTongue: "Tamil",
    job: "Assistant Professor in Mechanical Engineering",
    employedIn: "PSG College of Technology, Coimbatore",
    salary: "₹12 - 15 Lakhs P.A.",
    education: "M.E. Thermal Engineering, CEG Guindy",
    phone: "+91 94443 89012",
    parentPhone: "+91 94431 67234",
    contactPerson: "Father (R. Radhakrishnan)",
    contactTiming: "10:00 AM - 9:00 PM",
    
    // Address Details
    address: {
      doorNo: "No. 18-B, Jyothi Nilayam",
      street: "Bharathi Road, Ramnagar",
      city: "Coimbatore",
      district: "Coimbatore",
      state: "Tamil Nadu",
      pincode: "641009"
    },
    
    // Vallalar & Jeeva Karunyam Devotion
    vallalarFollowYears: 9,
    vallalarExperience: "Following Vallalar teachings since college days after reading Jeevakarunya Ozhukkam. Actively volunteering in daily Annadhanam and Jyothi Dharisanam.",
    eatNonVeg: "No",
    nonVegFollowYears: "Strict Vegetarian for past 9 years (Renounced non-veg upon adopting Sanmarga)",
    
    // Jaatagam / Horoscope
    jaatagamUploaded: true,
    jaatagamFileName: "Saravanan_Horoscope_Vadalur.jpg",
    jaatagamPreviewUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    raasi: "Dhanusu (Sagittarius)",
    nakshatram: "Moolam",
    lagnam: "Mesham",
    dosham: "No Dosham / Auspicious",
    
    // Admin Approval Status
    status: "approved",
    approvedAt: "16 Nov 2026",
    approvedBy: "Admin - Coimbatore Regional Desk",
    submittedAt: "15 Nov 2026",
    rejectionReason: "",

    about: "Peace-loving, spiritual and disciplined life. Deeply fond of Thiru Arutpa songs. Seeking a humble, educated Sanmarga partner who respects parents and practices Jeeva Karunyam.",
    family: {
      father: "Executive Officer, Cooperative Bank",
      mother: "Headmistress, Govt Girls High School",
      siblings: "1 Younger Sister (Pursuing M.Sc Agriculture)"
    }
  },
  {
    id: "VM-803",
    name: "Dr. M. Deepa Priyadarshini",
    gender: "Female",
    role: "Bride",
    age: 28,
    dob: "03 Feb 1997",
    height: "5' 4\" (163 cm)",
    photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=700&q=80",
    religion: "Samarasa Suddha Sanmarga",
    caste: "Universal Brotherhood (Sanmargam)",
    motherTongue: "Tamil",
    job: "Medical Doctor / General Physician & Siddha Practitioner",
    employedIn: "Government Hospital & Free Sanmarga Clinic",
    salary: "₹18 - 22 Lakhs P.A.",
    education: "MBBS, BSMS (Siddha)",
    phone: "+91 97910 45678",
    parentPhone: "+91 98424 56789",
    contactPerson: "Father (M. Murugesan CA)",
    contactTiming: "8:00 AM - 8:00 PM",
    
    // Address Details
    address: {
      doorNo: "Old No. 7, New No. 14, Arutchelvi Illam",
      street: "Gandhi Nagar Main Road",
      city: "Tiruchirappalli",
      district: "Trichy",
      state: "Tamil Nadu",
      pincode: "620001"
    },
    
    // Vallalar & Jeeva Karunyam Devotion
    vallalarFollowYears: 15,
    vallalarExperience: "Parents are senior coordinators at Vadalur Dharma Salai. Serving needy patients through medical camps as part of Vallalar's Jeeva Karunyam service.",
    eatNonVeg: "No",
    nonVegFollowYears: "Lifelong Pure Vegetarian",
    
    // Jaatagam / Horoscope
    jaatagamUploaded: true,
    jaatagamFileName: "Deepa_Jaatagam_Certified.pdf",
    jaatagamPreviewUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    raasi: "Rishabam (Taurus)",
    nakshatram: "Rohini",
    lagnam: "Kanni",
    dosham: "Non-Manglik / Suddha",
    
    // Admin Approval Status
    status: "approved",
    approvedAt: "18 Nov 2026",
    approvedBy: "Admin - Vadalur Head Office",
    submittedAt: "17 Nov 2026",
    rejectionReason: "",

    about: "Dedicated to holistic healthcare and Vallalar's sublime message: 'Vaadiya Payirai Kandapothellam Vaadinen'. Looking for a compassionate partner with noble character.",
    family: {
      father: "Chartered Accountant & Sanmarga Author",
      mother: "Homemaker",
      siblings: "None (Single Child)"
    }
  },
  {
    id: "VM-804",
    name: "K. Vigneshwaran",
    gender: "Male",
    role: "Groom",
    age: 30,
    dob: "19 Nov 1995",
    height: "5' 10\" (178 cm)",
    photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80",
    religion: "Samarasa Suddha Sanmarga",
    caste: "Sanmarga",
    motherTongue: "Tamil",
    job: "Lead Software Architect",
    employedIn: "TCS Siruseri, Chennai",
    salary: "₹25 - 30 Lakhs P.A.",
    education: "M.Tech Software Engineering, BITS Pilani",
    phone: "+91 98408 91234",
    parentPhone: "+91 94440 23456",
    contactPerson: "Parents (K. Kannan)",
    contactTiming: "9:30 AM - 8:30 PM",
    
    // Address Details
    address: {
      doorNo: "Flat 4B, Shanthi Vihar",
      street: "Velachery Main Road",
      city: "Chennai",
      district: "Chennai",
      state: "Tamil Nadu",
      pincode: "600042"
    },
    
    // Vallalar & Jeeva Karunyam Devotion
    vallalarFollowYears: 7,
    vallalarExperience: "Inspired by Vallalar's universal spiritual harmony. Daily Thiru Arutpa reader and contributor to Vadalur Annadhanam trust fund.",
    eatNonVeg: "No",
    nonVegFollowYears: "7 years strictly vegetarian after taking Sanmarga Deeksha",
    
    // Jaatagam / Horoscope
    jaatagamUploaded: true,
    jaatagamFileName: "Vigneshwaran_Jaatagam_Kanni.pdf",
    jaatagamPreviewUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    raasi: "Simham (Leo)",
    nakshatram: "Magham",
    lagnam: "Dhanusu",
    dosham: "No Dosham",
    
    // Admin Approval Status
    status: "approved",
    approvedAt: "17 Nov 2026",
    approvedBy: "Admin - Chennai Office",
    submittedAt: "16 Nov 2026",
    rejectionReason: "",

    about: "Tech professional grounded in spiritual values. I appreciate clean living, family warmth, nature, and service to living beings.",
    family: {
      father: "Senior Manager, Southern Railway (Retd.)",
      mother: "Teacher",
      siblings: "1 Brother (Civil Engineer in Salem)"
    }
  },

  // PENDING REGISTRATIONS (Awaiting Admin Review in Professional Dashboard!)
  {
    id: "VM-805",
    name: "Arun Kumar S.",
    gender: "Male",
    role: "Groom",
    age: 28,
    dob: "08 Oct 1997",
    height: "5' 9\" (175 cm)",
    photo: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=700&q=80",
    religion: "Samarasa Suddha Sanmarga",
    caste: "No Caste",
    motherTongue: "Tamil",
    job: "Data Scientist",
    employedIn: "Paytm / One97, Bangalore",
    salary: "₹22 - 26 Lakhs P.A.",
    education: "B.E. (Computer Science), PSG Tech",
    phone: "+91 97890 12345",
    parentPhone: "+91 94433 78901",
    contactPerson: "Father (S. Sundaram HM)",
    contactTiming: "10:00 AM - 7:30 PM",
    
    // Address Details
    address: {
      doorNo: "Door 34, Arulagam",
      street: "South Car Street, Chidambaram",
      city: "Chidambaram",
      district: "Cuddalore",
      state: "Tamil Nadu",
      pincode: "608001"
    },
    
    // Vallalar & Jeeva Karunyam Devotion
    vallalarFollowYears: 5,
    vallalarExperience: "Practicing Arutperunjothi Agaval chanting and Annadhanam on Poosam days. Highly committed to Jeeva Karunyam.",
    eatNonVeg: "No",
    nonVegFollowYears: "Vegetarian for 5 years since embracing Sanmarga",
    
    // Jaatagam / Horoscope
    jaatagamUploaded: true,
    jaatagamFileName: "Arunkumar_Jaatagam_Scanned.pdf",
    jaatagamPreviewUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    raasi: "Thulam (Libra)",
    nakshatram: "Swathi",
    lagnam: "Kumbam",
    dosham: "Non-Manglik",
    
    // Admin Approval Status: PENDING
    status: "pending",
    submittedAt: "19 Nov 2026 (Today, 10:15 AM)",
    approvedAt: null,
    approvedBy: null,
    rejectionReason: "",

    about: "Recently registered member. Eager to connect with a Sanmarga family who believes in Arutperunjothi and mutual respect.",
    family: {
      father: "Govt High School Headmaster (Retd.)",
      mother: "Homemaker",
      siblings: "1 Sister (Married in Madurai)"
    }
  },
  {
    id: "VM-806",
    name: "S. Meenakshi Sundaram",
    gender: "Female",
    role: "Bride",
    age: 25,
    dob: "14 Jul 2000",
    height: "5' 3\" (160 cm)",
    photo: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=700&q=80",
    religion: "Samarasa Suddha Sanmarga",
    caste: "Sanmarga",
    motherTongue: "Tamil",
    job: "Chartered Accountant (Junior Partner)",
    employedIn: "KPMG Global Delivery Services",
    salary: "₹15 - 18 Lakhs P.A.",
    education: "ACA, B.Com (Loyola College, Chennai)",
    phone: "+91 99401 23456",
    parentPhone: "+91 94432 99887",
    contactPerson: "Father (S. Swaminathan)",
    contactTiming: "9:00 AM - 8:00 PM",
    
    // Address Details
    address: {
      doorNo: "No. 12, Suddha Sanmarga Salai",
      street: "Near Sathya Gnana Sabai",
      city: "Vadalur",
      district: "Cuddalore",
      state: "Tamil Nadu",
      pincode: "607303"
    },
    
    // Vallalar & Jeeva Karunyam Devotion
    vallalarFollowYears: 10,
    vallalarExperience: "Native of Vadalur. Brought up under the direct guidance of Sanmarga elders with daily prayer and vegetarian food service.",
    eatNonVeg: "No",
    nonVegFollowYears: "Lifelong strict vegetarian",
    
    // Jaatagam / Horoscope
    jaatagamUploaded: true,
    jaatagamFileName: "Meenakshi_Jaatagam_Full.pdf",
    jaatagamPreviewUrl: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=800&q=80",
    raasi: "Mesham (Aries)",
    nakshatram: "Aswini",
    lagnam: "Simham",
    dosham: "No Dosham",
    
    // Admin Approval Status: PENDING
    status: "pending",
    submittedAt: "19 Nov 2026 (Today, 11:30 AM)",
    approvedAt: null,
    approvedBy: null,
    rejectionReason: "",

    about: "Professional CA who balances career with rich Sanmarga heritage. Believes in love towards all living souls and righteous family life.",
    family: {
      father: "Vadalur Sanmarga Sabai Treasurer",
      mother: "Homemaker",
      siblings: "1 Elder Brother (Software Architect in Chennai)"
    }
  },

  // REJECTED PROFILE SAMPLE (For Admin Dashboard testing)
  {
    id: "VM-807",
    name: "D. Ramesh",
    gender: "Male",
    role: "Groom",
    age: 32,
    dob: "05 Apr 1993",
    height: "5' 8\" (173 cm)",
    photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80",
    religion: "Other",
    caste: "General",
    motherTongue: "Tamil",
    job: "Contractor",
    employedIn: "Private Firm",
    salary: "₹6 - 8 Lakhs P.A.",
    education: "Diploma",
    phone: "+91 98421 11223",
    parentPhone: "+91 94421 33445",
    contactPerson: "Self",
    contactTiming: "10:00 AM - 6:00 PM",
    
    address: {
      doorNo: "Old door 2",
      street: "Main bazaar",
      city: "Salem",
      district: "Salem",
      state: "Tamil Nadu",
      pincode: "636001"
    },
    
    vallalarFollowYears: 0,
    vallalarExperience: "Not familiar with Vallalar teachings yet.",
    eatNonVeg: "Yes",
    nonVegFollowYears: "Eats non-veg weekly; not practicing Jeeva Karunyam.",
    
    jaatagamUploaded: false,
    jaatagamFileName: "",
    jaatagamPreviewUrl: "",
    raasi: "Unknown",
    nakshatram: "Unknown",
    lagnam: "Unknown",
    dosham: "Not verified",
    
    status: "rejected",
    submittedAt: "16 Nov 2026",
    approvedAt: null,
    approvedBy: "Admin",
    rejectionReason: "Does not follow Vallalar Jeeva Karunyam principles (eats non-vegetarian) and did not upload valid Jaatagam document.",

    about: "Looking for marriage.",
    family: {
      father: "Business",
      mother: "Homemaker",
      siblings: "1 Brother"
    }
  }
];

export const VALLALAR_MAHAMANTHIRAM = "அருட்பெருஞ்ஜோதி அருட்பெருஞ்ஜோதி தனிப்பெருங்கருணை அருட்பெருஞ்ஜோதி";
export const VALLALAR_MOTTO = "எல்லா உயிர்களும் இன்புற்று வாழ்க - ஜீவகாருண்யமே மோட்ச வீட்டின் திறவுகோல்";


export const MOCK_CHATS = [
  {
    id: "chat-1",
    partnerId: "VM-801",
    partnerName: "S. Kaveena Devi",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    role: "Senior QA Engineer, Zoho",
    online: true,
    unread: 1,
    messages: [
      { id: "m1", sender: "them", text: "வணக்கம்! எங்கள் குடும்பம் உங்கள் சுயவிவரத்தையும் ஜாதகத்தையும் பார்த்தோம். மிக்க மகிழ்ச்சி.", time: "10:15 AM" },
      { id: "m2", sender: "me", text: "வணக்கம். அருட்பெருஞ்ஜோதி. எங்கள் குடும்பமும் உங்கள் வள்ளலார் கொள்கைகளை அறிந்து மகிழ்ந்தோம்.", time: "10:22 AM" },
      { id: "m3", sender: "them", text: "இந்த ஞாயிறு வடலூர் தைப்பூச தரிசனம் குறித்து இரு குடும்பத்தினரும் தொலைபேசியில் பேசலாமா?", time: "10:30 AM" }
    ]
  },
  {
    id: "chat-2",
    partnerId: "VM-802",
    partnerName: "R. Saravanan Sanmarga",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
    role: "Asst Professor, PSG Tech",
    online: false,
    unread: 0,
    messages: [
      { id: "m1", sender: "me", text: "வணக்கம் சரவணன், உங்கள் ஜாதக பொருத்தம் மிகவும் நன்றாக உள்ளது.", time: "நேற்று" },
      { id: "m2", sender: "them", text: "வணக்கம்! ஆமாம், இரு குடும்ப பெரியவர்களும் பேசி திருமண முடிவை எடுக்கலாம்.", time: "நேற்று" }
    ]
  }
];


export const MEMBERSHIP_PLANS = [
  {
    id: "free",
    name: "Sanmarga Seva (Free)",
    price: "₹0",
    period: "No Fee / Dharma",
    badge: "Sanmarga Service",
    description: "Browse approved Vallalar matrimonial profiles",
    features: [
      "Create profile with Jaatagam & address details",
      "Admin verification & certificate badge",
      "Browse all approved bride & groom profiles",
      "Receive interest invitations from members",
      "Basic Jaatagam compatibility review"
    ],
    highlight: false,
    buttonText: "Registered Plan"
  },
  {
    id: "patron",
    name: "Dharma Salai Patron",
    price: "₹1,000",
    period: "Annadhanam Donation",
    badge: "Most Auspicious",
    description: "Supports Vadalur Annadhanam hunger relief + direct parent contact",
    features: [
      "100% donated towards Vadalur poor feeding (Annadhanam)",
      "View verified parent contact numbers & residential address",
      "Direct chat & phone conversation coordination",
      "Full 10 Porutham & 36 Guna Milan report",
      "Priority verification at Admin desk"
    ],
    highlight: true,
    buttonText: "Support Annadhanam & Connect"
  }
];
