import type { Language } from '../types/site';

export const UI_LABELS: Record<
  Language,
  {
    nav: {
      home: string;
      services: string;
      about: string;
      news: string;
      branches: string;
      contact: string;
      adminStudio: string;
    };
    calculator: {
      eyebrow: string;
      heading: string;
      subheading: string;
      loanType: string;
      amount: string;
      tenure: string;
      months: string;
      interestRate: string;
      monthlyInstallment: string;
      principal: string;
      totalInterest: string;
      totalPayable: string;
      disclaimer: string;
      applyWithPlan: string;
    };
    services: {
      eyebrow: string;
      heading: string;
      subheading: string;
      rangeLabel: string;
      termLabel: string;
      highlightsTitle: string;
      docsTitle: string;
      inquireBtn: string;
      whyTitle: string;
    };
    offers: {
      eyebrow: string;
      heading: string;
    };
    about: {
      eyebrow: string;
      heading: string;
      missionTitle: string;
      visionTitle: string;
    };
    news: {
      eyebrow: string;
      heading: string;
      readMore: string;
      viewAll: string;
      showLess: string;
      close: string;
    };
    branches: {
      eyebrow: string;
      heading: string;
      subheading: string;
      headOffice: string;
      callBranch: string;
      directions: string;
      trustBadges: [string, string, string];
    };
    directors: {
      eyebrow: string;
      heading: string;
      subheading: string;
      navLabel: string;
    };
    managers: {
      eyebrow: string;
      heading: string;
      subheading: string;
      navLabel: string;
    };
    contact: {
      eyebrow: string;
      heading: string;
      subheading: string;
      callCard: string;
      whatsappCard: string;
      emailCard: string;
      hoursTitle: string;
      formTitle: string;
      nameLabel: string;
      phoneLabel: string;
      emailLabel: string;
      branchLabel: string;
      loanNoteLabel: string;
      messageLabel: string;
      submitBtn: string;
      successTitle: string;
      successBody: string;
      sendAnother: string;
    };
    footer: {
      rights: string;
      privacy: string;
      terms: string;
      scamPolicy: string;
      customizeHint: string;
    };
  }
> = {
  en: {
    nav: {
      home: 'Home',
      services: 'Loans',
      about: 'About',
      news: 'News',
      branches: 'Branches',
      contact: 'Contact',
      adminStudio: 'Customize & Upload',
    },
    calculator: {
      eyebrow: 'Smart EMI Estimator',
      heading: 'Plan Your Loan Repayment in LKR',
      subheading: 'Adjust your loan amount, repayment period, and indicative rate to preview your monthly installment before visiting a branch.',
      loanType: 'Loan Product',
      amount: 'Loan Amount (LKR)',
      tenure: 'Repayment Period',
      months: 'Months',
      interestRate: 'Indicative Annual Rate',
      monthlyInstallment: 'Estimated Monthly Installment',
      principal: 'Loan Principal',
      totalInterest: 'Estimated Interest',
      totalPayable: 'Total Repayment',
      disclaimer: '* Indicative estimate only. Final rates & terms are confirmed in person at your Smart Loan branch upon collateral valuation.',
      applyWithPlan: 'Request Callback for This Plan',
    },
    services: {
      eyebrow: 'Our Loan Products',
      heading: 'Tailored Collateral Financing',
      subheading: 'Clear loan ranges, transparent terms, and an upfront document checklist so your branch visit is quick and stress-free.',
      rangeLabel: 'Amount Range',
      termLabel: 'Repayment Term',
      highlightsTitle: 'Key Features',
      docsTitle: 'Required Documents Checklist',
      inquireBtn: 'Book Visit for This Loan',
      whyTitle: 'Why Sri Lankans Choose Smart Loan',
    },
    offers: {
      eyebrow: 'Featured Highlights',
      heading: 'Current Branch Offers & Notices',
    },
    about: {
      eyebrow: 'Who We Are',
      heading: 'Built on Trust & Local Relationships',
      missionTitle: 'Our Mission',
      visionTitle: 'Our Vision',
    },
    news: {
      eyebrow: 'News & Milestones',
      heading: 'Latest Updates from Smart Loan',
      readMore: 'Read Full Story',
      viewAll: 'View All Updates',
      showLess: 'Show Fewer',
      close: 'Close',
    },
    branches: {
      eyebrow: 'Our Branch Network',
      heading: 'Visit a Smart Loan Branch Near You',
      subheading: 'All loan assessments and disbursements happen safely in person with our branch officers.',
      headOffice: 'Head Office',
      callBranch: 'Call Branch',
      directions: 'Directions',
      trustBadges: ['No Appointment Needed', '24–48 Hr Processing', 'Verified Branch Officers'],
    },
    directors: {
      eyebrow: 'Leadership Team',
      heading: 'Our Board of Directors',
      subheading: 'Meet the experienced leadership guiding SMART LOAN with integrity, transparency, and community trust.',
      navLabel: 'Board of Directors',
    },
    managers: {
      eyebrow: 'Management Team',
      heading: 'Our Managers',
      subheading: 'Dedicated branch, recovery, and operations managers serving our customers every day.',
      navLabel: 'Our Managers',
    },
    contact: {
      eyebrow: 'Get in Touch',
      heading: 'Request a Callback or Branch Visit',
      subheading: 'Prefer to speak first? Send your inquiry or message us directly on WhatsApp or phone.',
      callCard: 'Call Hotline',
      whatsappCard: 'WhatsApp Us',
      emailCard: 'Email Us',
      hoursTitle: 'Business Hours',
      formTitle: 'Branch Visit & Callback Request',
      nameLabel: 'Full Name *',
      phoneLabel: 'Phone Number *',
      emailLabel: 'Email Address (Optional)',
      branchLabel: 'Preferred Branch',
      loanNoteLabel: 'Loan Type / Requirement (Optional)',
      messageLabel: 'Your Message / Inquiry *',
      submitBtn: 'Submit Request',
      successTitle: 'Inquiry Ready!',
      successBody: 'Thank you! Your inquiry details have been recorded. You can also send this directly via WhatsApp or call your chosen branch for immediate assistance.',
      sendAnother: 'Send Another Request',
    },
    footer: {
      rights: 'All rights reserved.',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      scamPolicy: 'Anti-Scam Policy',
      customizeHint: 'Admin Portal',
    },
  },
  si: {
    nav: {
      home: 'මුල් පිටුව',
      services: 'ණය සේවා',
      about: 'අප ගැන',
      news: 'පුවත්',
      branches: 'ශාඛා',
      contact: 'සම්බන්ධ වන්න',
      adminStudio: 'වෙනස් කරන්න',
    },
    calculator: {
      eyebrow: 'ස්මාර්ට් වාරික ගණනය',
      heading: 'රුපියල් වලින් ඔබේ ණය වාරිකය ගණනය කරන්න',
      subheading: 'ශාඛාවට පැමිණීමට පෙර ඔබේ ණය මුදල, කාලසීමාව සහ පොලී අනුපාතය තෝරා මාසික වාරිකය පරීක්ෂා කරන්න.',
      loanType: 'ණය වර්ගය',
      amount: 'ණය මුදල (LKR)',
      tenure: 'ආපසු ගෙවීමේ කාලය',
      months: 'මාස',
      interestRate: 'ඇස්තමේන්තු වාර්ෂික අනුපාතය',
      monthlyInstallment: 'ඇස්තමේන්තු මාසික වාරිකය',
      principal: 'මූලික ණය මුදල',
      totalInterest: 'ඇස්තමේන්තු පොලිය',
      totalPayable: 'මුළු ආපසු ගෙවීම',
      disclaimer: '* මෙය ඇස්තමේන්තු අගයක් පමණි. අවසන් අනුපාත සහ කොන්දේසි ශාඛාවේදී ඇපකර තක්සේරුවෙන් පසු තහවුරු කෙරේ.',
      applyWithPlan: 'මෙම සැලැස්ම සඳහා ඇමතුමක් ඉල්ලන්න',
    },
    services: {
      eyebrow: 'අපගේ ණය සේවා',
      heading: 'ඔබේ අවශ්‍යතාවයට ගැලපෙන ණය විසඳුම්',
      subheading: 'ශාඛා පැමිණීම ඉක්මන් සහ පහසු කිරීම සඳහා පැහැදිලි ණය සීමාවන් සහ අවශ්‍ය ලියකියවිලි ලැයිස්තුව.',
      rangeLabel: 'ණය සීමාව',
      termLabel: 'ගෙවීමේ කාලය',
      highlightsTitle: 'ප්‍රධාන ප්‍රතිලාභ',
      docsTitle: 'අවශ්‍ය ලියකියවිලි',
      inquireBtn: 'මෙම ණය සඳහා විමසන්න',
      whyTitle: 'SMART LOAN තෝරාගත යුත්තේ ඇයි?',
    },
    offers: {
      eyebrow: 'විශේෂ පහසුකම්',
      heading: 'විශේෂ දීමනා සහ දැනුම්දීම්',
    },
    about: {
      eyebrow: 'අප ගැන',
      heading: 'විශ්වාසය සහ දේශීය සබඳතා මත ගොඩනැගුණු සේවාව',
      missionTitle: 'අපගේ මෙහෙවර',
      visionTitle: 'අපගේ දැක්ම',
    },
    news: {
      eyebrow: 'පුවත් සහ සිදුවීම්',
      heading: 'SMART LOAN නවතම තොරතුරු',
      readMore: 'වැඩි විස්තර',
      viewAll: 'සියලුම පුවත් බලන්න',
      showLess: 'අඩුවෙන් පෙන්වන්න',
      close: 'වසන්න',
    },
    branches: {
      eyebrow: 'අපගේ ශාඛා ජාලය',
      heading: 'ඔබට ළඟම SMART LOAN ශාඛාවට පිවිසෙන්න',
      subheading: 'සියලුම ණය ඇගයීම් සහ ගනුදෙනු අපගේ ශාඛා නිලධාරීන් හරහා ආරක්ෂිතව සිදු කෙරේ.',
      headOffice: 'ප්‍රධාන ශාඛාව',
      callBranch: 'අමතන්න',
      directions: 'මාර්ග සිතියම',
      trustBadges: ['පූර්ව වෙන්කිරීම් අනවශ්‍යයි', 'පැය 24–48 කඩිනම් සේවාව', 'නිල ශාඛා නියෝජිතයින්'],
    },
    directors: {
      eyebrow: 'නායකත්ව මණ්ඩලය',
      heading: 'අපගේ අධ්‍යක්ෂ මණ්ඩලය',
      subheading: 'විනිවිදභාවය, විශ්වාසය සහ වගකීමෙන් යුතුව SMART LOAN මෙහෙයවන අධ්‍යක්ෂ මණ්ඩලය.',
      navLabel: 'අධ්‍යක්ෂ මණ්ඩලය',
    },
    managers: {
      eyebrow: 'කළමනාකාරීත්වය',
      heading: 'අපගේ කළමනාකරුවන්',
      subheading: 'ඔබට සුහදශීලී හා කාර්යක්ෂම සේවාවක් සපයන අපගේ ශාඛා, අයකිරීම් සහ මෙහෙයුම් කළමනාකරුවන්.',
      navLabel: 'අපගේ කළමනාකරුවන්',
    },
    contact: {
      eyebrow: 'සම්බන්ධ වන්න',
      heading: 'ඇමතුමක් හෝ ශාඛා හමුවක් ඉල්ලන්න',
      subheading: 'පළමුව කතා කිරීමට කැමතිද? ඔබගේ විස්තර යොමු කරන්න හෝ WhatsApp / දුරකථන මගින් අමතන්න.',
      callCard: 'දුරකථන ඇමතුම්',
      whatsappCard: 'WhatsApp පණිවිඩ',
      emailCard: 'විද්‍යුත් තැපෑල',
      hoursTitle: 'විවෘත වේලාවන්',
      formTitle: 'විමසීම් සහ ශාඛා හමු ඉල්ලුම්පත',
      nameLabel: 'සම්පූර්ණ නම *',
      phoneLabel: 'දුරකථන අංකය *',
      emailLabel: 'විද්‍යුත් තැපෑල (අත්‍යවශ්‍ය නොවේ)',
      branchLabel: 'කැමති ශාඛාව',
      loanNoteLabel: 'තෝරාගත් ණය පහසුකම (අත්‍යවශ්‍ය නොවේ)',
      messageLabel: 'පණිවිඩය *',
      submitBtn: 'විමසීම යොමු කරන්න',
      successTitle: 'විමසීම සූදානම්!',
      successBody: 'ස්තූතියි! ඔබගේ තොරතුරු සටහන් කර ගන්නා ලදී. ක්ෂණික සහය සඳහා ඔබට එය WhatsApp හරහා යැවීමට හෝ තෝරාගත් ශාඛාව ඇමතීමට හැකිය.',
      sendAnother: 'තවත් විමසීමක් යවන්න',
    },
    footer: {
      rights: 'සියලුම හිමිකම් ඇවිරිණි.',
      privacy: 'පෞද්ගලිකත්ව ප්‍රතිපත්තිය',
      terms: 'නියමයන් සහ කොන්දේසි',
      scamPolicy: 'වංචා වැළැක්වීමේ ප්‍රතිපත්තිය',
      customizeHint: 'පරිපාලක පිවිසුම (Admin)',
    },
  },
  ta: {
    nav: {
      home: 'முகப்பு',
      services: 'கடன்கள்',
      about: 'எம்மை பற்றி',
      news: 'செய்திகள்',
      branches: 'கிளைகள்',
      contact: 'தொடர்பு',
      adminStudio: 'தனிப்பயனாக்கு',
    },
    calculator: {
      eyebrow: 'ஸ்மார்ட் தவணை கணிப்பான்',
      heading: 'உங்கள் கடன் தவணையை LKR இல் கணக்கிடுங்கள்',
      subheading: 'கிளைக்குச் செல்வதற்கு முன் உங்கள் கடன் தொகை, காலம் மற்றும் வட்டி விகிதத்தை சரிசெய்து மாதாந்திர தவணையைப் பாருங்கள்.',
      loanType: 'கடன் வகை',
      amount: 'கடன் தொகை (LKR)',
      tenure: 'திரும்பச் செலுத்தும் காலம்',
      months: 'மாதங்கள்',
      interestRate: 'மதிப்பிடப்பட்ட வருடாந்திர வட்டி',
      monthlyInstallment: 'மதிப்பிடப்பட்ட மாதாந்திர தவணை',
      principal: 'கடன் அசல்',
      totalInterest: 'மதிப்பிடப்பட்ட வட்டி',
      totalPayable: 'மொத்தத் தொகை',
      disclaimer: '* இது மதிப்பீடு மட்டுமே. இறுதி விகிதங்கள் கிளையில் பிணை மதிப்பீட்டின் பின் உறுதி செய்யப்படும்.',
      applyWithPlan: 'இந்தத் திட்டத்திற்கு அழைப்பைக் கோருங்கள்',
    },
    services: {
      eyebrow: 'எமது கடன் சேவைகள்',
      heading: 'உங்கள் தேவைக்கேற்ற நிதித் தீர்வுகள்',
      subheading: 'தெளிவான கடன் வரம்புகள் மற்றும் தேவையான ஆவணங்களின் பட்டியல்.',
      rangeLabel: 'தொகை வரம்பு',
      termLabel: 'கால அளவு',
      highlightsTitle: 'முக்கிய அம்சங்கள்',
      docsTitle: 'தேவையான ஆவணங்கள்',
      inquireBtn: 'இந்த கடனுக்கு விசாரிக்கவும்',
      whyTitle: 'ஏன் SMART LOAN ஐ தேர்வு செய்ய வேண்டும்?',
    },
    offers: {
      eyebrow: 'சிறப்புத் தகவல்கள்',
      heading: 'தற்போதைய சலுகைகள் மற்றும் அறிவிப்புகள்',
    },
    about: {
      eyebrow: 'எம்மை பற்றி',
      heading: 'நம்பிக்கை மற்றும் உள்ளூர் உறவுகளின் அடித்தளம்',
      missionTitle: 'எமது நோக்கம்',
      visionTitle: 'எமது தொலைநோக்கு',
    },
    news: {
      eyebrow: 'செய்திகள் & நிகழ்வுகள்',
      heading: 'SMART LOAN சமீபத்திய தகவல்கள்',
      readMore: 'மேலும் படிக்க',
      viewAll: 'அனைத்தையும் காண்க',
      showLess: 'குறைவாகக் காட்டு',
      close: 'மூடு',
    },
    branches: {
      eyebrow: 'எமது கிளைகள்',
      heading: 'உங்களுக்கு அருகிலுள்ள கிளைக்கு வருகை தாருங்கள்',
      subheading: 'அனைத்து கடன் மதிப்பீடுகளும் கிளை அதிகாரிகள் மூலம் பாதுகாப்பாக நேரடியாக நடைபெறும்.',
      headOffice: 'தலைமை அலுவலகம்',
      callBranch: 'அழைக்கவும்',
      directions: 'வழிகாட்டி',
      trustBadges: ['முன்பதிவு தேவையில்லை', '24–48 மணி நேர சேவை', 'அங்கீகரிக்கப்பட்ட அதிகாரிகள்'],
    },
    directors: {
      eyebrow: 'தலைமைத்துவம்',
      heading: 'எமது இயக்குநர்கள் குழு',
      subheading: 'நம்பிக்கை மற்றும் வெளிப்படைத்தன்மையுடன் SMART LOAN ஐ வழிநடத்தும் எமது இயக்குநர்கள்.',
      navLabel: 'இயக்குநர்கள் குழு',
    },
    managers: {
      eyebrow: 'முகாமைத்துவ குழு',
      heading: 'எமது மேலாளர்கள்',
      subheading: 'கிளை, வசூல் மற்றும் செயல்பாட்டு சேவைகளை வழிநடத்தும் எமது அர்ப்பணிப்புள்ள மேலாளர்கள்.',
      navLabel: 'எமது மேலாளர்கள்',
    },
    contact: {
      eyebrow: 'தொடர்பு கொள்ள',
      heading: 'அழைப்பு அல்லது கிளை சந்திப்பைக் கோருங்கள்',
      subheading: 'உங்கள் விவரங்களை அனுப்புங்கள் அல்லது WhatsApp / தொலைபேசி மூலம் நேரடியாகத் தொடர்பு கொள்ளுங்கள்.',
      callCard: 'தொலைபேசி',
      whatsappCard: 'WhatsApp',
      emailCard: 'மின்னஞ்சல்',
      hoursTitle: 'அலுவலக நேரம்',
      formTitle: 'விசாரணை மற்றும் கிளை சந்திப்பு படிவம்',
      nameLabel: 'முழுப் பெயர் *',
      phoneLabel: 'தொலைபேசி எண் *',
      emailLabel: 'மின்னஞ்சல் (விருப்பமானது)',
      branchLabel: 'விருப்பமான கிளை',
      loanNoteLabel: 'தேர்ந்தெடுக்கப்பட்ட கடன் வகை (விருப்பமானது)',
      messageLabel: 'உங்கள் செய்தி *',
      submitBtn: 'விண்ணப்பத்தை அனுப்பு',
      successTitle: 'விவரம் தயார்!',
      successBody: 'நன்றி! உங்கள் விசாரணை விவரங்கள் பதிவு செய்யப்பட்டுள்ளன. உடனடி உதவிக்கு WhatsApp மூலம் அனுப்பலாம் அல்லது கிளையை அழைக்கலாம்.',
      sendAnother: 'மற்றொரு விண்ணப்பம் அனுப்பு',
    },
    footer: {
      rights: 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
      privacy: 'தனியுரிமைக் கொள்கை',
      terms: 'விதிமுறைகள்',
      scamPolicy: 'மோசடி தடுப்பு கொள்கை',
      customizeHint: 'நிர்வாகி உள்நுழைவு',
    },
  },
};
