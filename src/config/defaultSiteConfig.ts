import type { SiteConfig } from '../types/site';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  theme: {
    brandName: 'SMART LOAN',
    taglineSinhala: 'ඔබේ පැතුම් මාවත',
    templateId: 'royal-executive',
    logo3DStyle: 'coin',
    primaryColor: '#051636',
    accentColor: '#1d4ed8',
    secondaryAccent: '#0ea5e9',
    surfaceColor: '#f8fafc',
    headingFont: 'Outfit',
    bodyFont: 'Plus Jakarta Sans',
    borderRadius: 'rounded',
    logoDataUrl: '',
    animateLogo: true,
    showBrandTextWithLogo: false,
  },
  securityNotice: {
    enabled: true,
    title: {
      en: 'Official Anti-Scam & In-Branch Policy Notice',
      si: 'නිල ආරක්ෂිත දැනුම්දීම (වංචා වලින් ප්‍රවේශම් වන්න)',
      ta: 'அதிகாரப்பூர்வ பாதுகாப்பு அறிவிப்பு',
    },
    message: {
      en: 'SMART LOAN issues collateral-backed loans strictly in person through our authorized branch agents. We do NOT issue or disburse loans online or ask for advance transfer fees.',
      si: 'අප ආයතනයේ සියලුම ගනුදෙනු අපගේ නිල ශාඛා මගින් ඇපකරයක් මත නියෝජිතයෙක් හරහා පමණක් සිදු කරනු ලබන අතර කිසිදු ආකාරයකින් මාර්ගස්ථ ක්‍රමයට (ONLINE) ණය ලබා නොදෙන බව කාරුණිකව දන්වා සිටිමු.',
      ta: 'SMART LOAN அனைத்து கடன்களையும் எமது அதிகாரப்பூர்வ கிளை முகவர்கள் மூலம் பிணையின் அடிப்படையில் நேரடியாக மட்டுமே வழங்குகிறது. ஆன்லைன் வழியாக எவ்வித கடன்களும் வழங்கப்படுவதில்லை.',
    },
    posterImageUrl: '',
  },
  hero: {
    badge: {
      en: 'Trusted Collateral Lending Across Sri Lanka Since 2019',
      si: '2019 සිට ශ්‍රී ලංකාව පුරා විශ්වාසනීය මූල්‍ය සේවාව',
      ta: '2019 முதல் இலங்கையில் நம்பகமான நிதி சேவை',
    },
    headline: {
      en: 'Fast, Transparent Loans for Your Vehicle & Business',
      si: 'ඔබේ වාහන සහ ව්‍යාපාර සිහින වෙනුවෙන් වේගවත් හා විශ්වාසනීය ණය පහසුකම්',
      ta: 'உங்கள் வாகனம் மற்றும் வணிக தேவைகளுக்கு விரைவான, வெளிப்படையான கடன்கள்',
    },
    subheadline: {
      en: 'Explore our vehicle and business loan options, check the exact documents needed, and visit your nearest Smart Loan branch for 24–48 hour approval with zero hidden fees.',
      si: 'අපගේ වාහන සහ ව්‍යාපාරික ණය පහසුකම් පරීක්ෂා කර, අවශ්‍ය ලියකියවිලි දැනගෙන, සැඟවුණු ගාස්තු නොමැතිව පැය 24-48 කින් අනුමැතිය ලබාගැනීමට ළඟම ඇති ශාඛාවට පිවිසෙන්න.',
      ta: 'எமது வாகன மற்றும் வணிகக் கடன் வசதிகளைப் பார்வையிட்டு, தேவையான ஆவணங்களைச் சரிபார்த்து, மறைமுக கட்டணங்கள் இன்றி 24–48 மணி நேரத்தில் அனுமதி பெற அருகிலுள்ள கிளையை அணுகவும்.',
    },
    primaryCta: {
      en: 'Explore Loan Services',
      si: 'ණය සේවා බලන්න',
      ta: 'கடன் சேவைகளைப் பார்க்க',
    },
    secondaryCta: {
      en: 'Book Branch Visit',
      si: 'ශාඛා හමුවක් වෙන්කරන්න',
      ta: 'கிளை சந்திப்பை முன்பதிவு செய்க',
    },
    heroImageUrl: '',
    stats: [
      {
        id: 'est',
        value: '2019',
        label: {
          en: 'Established',
          si: 'ආරම්භය',
          ta: 'நிறுவப்பட்டது',
        },
      },
      {
        id: 'customers',
        value: '1,000+',
        label: {
          en: 'Happy Customers',
          si: 'සතුටුදායක පාරිභෝගිකයින්',
          ta: 'மகிழ்ச்சியான வாடிக்கையாளர்கள்',
        },
      },
      {
        id: 'branches',
        value: '4+',
        label: {
          en: 'Branch Locations',
          si: 'ශාඛා ජාලය',
          ta: 'கிளைகள்',
        },
      },
      {
        id: 'approval',
        value: '24–48 hrs',
        label: {
          en: 'Quick Approval',
          si: 'වේගවත් අනුමැතිය',
          ta: 'விரைவான அனுமதி',
        },
      },
    ],
  },
  loanProducts: [
    {
      id: 'vehicle-loans',
      icon: 'car',
      title: {
        en: 'Vehicle Loans & Leasing Alternatives',
        si: 'වාහන ණය පහසුකම්',
        ta: 'வாகனக் கடன்கள்',
      },
      summary: {
        en: 'Flexible collateral-backed financing for brand-new vehicles, registered used cars, upgrades, commercial vehicles, and motorbikes with low upfront requirements.',
        si: 'නව වාහන, පාවිච්චි කළ වාහන, වාහන වැඩිදියුණු කිරීම්, ව්‍යාපාරික වාහන සහ යතුරුපැදි සඳහා අවම මූලික ගෙවීම් යටතේ නම්‍යශීලී ණය පහසුකම්.',
        ta: 'புதிய மற்றும் பயன்படுத்தப்பட்ட வாகனங்கள், வணிக வாகனங்கள் மற்றும் மோட்டார் சைக்கிள்களுக்கு குறைந்த முன்பணத்துடன் கூடிய நெகிழ்வான கடன் வசதிகள்.',
      },
      minAmountLkr: 100000,
      maxAmountLkr: 5000000,
      minMonths: 6,
      maxMonths: 48,
      defaultRateAnnual: 18,
      highlights: [
        {
          en: 'First-time buyers, brand-new & registered used vehicles',
          si: 'පළමු ගැනුම්කරුවන්, නව හා ලියාපදිංචි වාහන සඳහා',
          ta: 'முதல் முறை வாங்குபவர்கள், புதிய மற்றும் பதிவு செய்யப்பட்ட வாகனங்கள்',
        },
        {
          en: 'Business vehicles & motorbike financing',
          si: 'ව්‍යාපාරික වාහන සහ යතුරුපැදි සඳහා පහසුකම්',
          ta: 'வணிக வாகனங்கள் மற்றும் மோட்டார் சைக்கிள் கடன்கள்',
        },
        {
          en: 'Short to mid-term repayment plans with no hidden fees',
          si: 'සැඟවුණු ගාස්තු නොමැති කෙටි හා මධ්‍යකාලීන ගෙවීමේ සැලසුම්',
          ta: 'மறைமுக கட்டணங்கள் இல்லாத குறுகிய மற்றும் நடுத்தர கால திட்டங்கள்',
        },
      ],
      requiredDocuments: [
        {
          en: 'Valid National Identity Card (NIC) or Passport',
          si: 'වලංගු ජාතික හැඳුනුම්පත (NIC) හෝ විදේශ ගමන් බලපත්‍රය',
          ta: 'செல்லுபடியாகும் தேசிய அடையாள அட்டை (NIC)',
        },
        {
          en: 'Original Vehicle Registration Certificate (CR) & Revenue License',
          si: 'වාහනයේ මුල් ලියාපදිංචි සහතිකය (CR) සහ ආදායම් බලපත්‍රය',
          ta: 'வாகன பதிவுச் சான்றிதழ் (CR) மற்றும் வருமான உரிமம்',
        },
        {
          en: 'Recent Billing Proof / Grama Niladhari Residency Verification',
          si: 'පදිංචිය තහවුරු කිරීමේ බිල්පතක් හෝ ග්‍රාම නිලධාරී සහතිකය',
          ta: 'வசிப்பிட முகவரி உறுதிப்படுத்தும் பில் அல்லது கிராம சேவகர் சான்றிதழ்',
        },
        {
          en: 'Income Proof / Bank Statements (last 3 months)',
          si: 'ආදායම් තහවුරු කිරීම් / මාස 3ක බැංකු ප්‍රකාශන',
          ta: 'வருமானச் சான்று / கடந்த 3 மாத வங்கி அறிக்கைகள்',
        },
      ],
    },
    {
      id: 'business-loans',
      icon: 'briefcase',
      title: {
        en: 'Business & Working Capital Loans',
        si: 'ව්‍යාපාරික ණය පහසුකම්',
        ta: 'வணிக மற்றும் மூலதனக் கடன்கள்',
      },
      summary: {
        en: 'Empowering Sri Lankan SMEs, shops, and entrepreneurs with fast working capital, inventory & equipment financing, or loans against existing vehicle documents.',
        si: 'සුළු හා මධ්‍ය පරිමාණ ව්‍යාපාරිකයින්ට තොග මිලදී ගැනීම්, උපකරණ, ව්‍යාපාර පුළුල් කිරීම් හෝ ඔබේ වාහන ලියකියවිලි මත කඩිනම් මූල්‍ය පහසුකම්.',
        ta: 'சிறு மற்றும் நடுத்தர வணிகர்களுக்கு சரக்கு கொள்முதல், உபகரணங்கள், விரிவாக்கம் அல்லது வாகன ஆவணங்களின் அடிப்படையில் விரைவான நிதியுதவி.',
      },
      minAmountLkr: 150000,
      maxAmountLkr: 7500000,
      minMonths: 6,
      maxMonths: 36,
      defaultRateAnnual: 19,
      highlights: [
        {
          en: 'Inventory purchase, seasonal stock & shop renovation',
          si: 'තොග මිලදී ගැනීම, කාලීන තොග සහ වෙළඳසැල් නවීකරණය',
          ta: 'சரக்கு கொள்முதல் மற்றும் கடை புதுப்பித்தல்',
        },
        {
          en: 'Loans against existing vehicle documents with minimal paperwork',
          si: 'පවතින වාහන ලියකියවිලි මත අවම ලිපි ලේඛන සහිතව ණය',
          ta: 'தற்போதைய வாகன ஆவணங்களின் அடிப்படையில் எளிய கடன்',
        },
        {
          en: '24–48 hour in-branch processing & tailored repayment schedules',
          si: 'පැය 24-48 කින් අනුමැතිය සහ නම්‍යශීලී ආපසු ගෙවීමේ ක්‍රම',
          ta: '24–48 மணி நேரத்தில் அனுமதி மற்றும் நெகிழ்வான தவணைகள்',
        },
      ],
      requiredDocuments: [
        {
          en: 'Business Registration (BR) Certificate (if registered)',
          si: 'ව්‍යාපාර ලියාපදිංචි සහතිකය (තිබේ නම්)',
          ta: 'வணிகப் பதிவு சான்றிதழ் (இருப்பின்)',
        },
        {
          en: 'Applicant NIC & Proof of Business/Residential Address',
          si: 'අයදුම්කරුගේ ජාතික හැඳුනුම්පත සහ ලිපිනය තහවුරු කිරීම',
          ta: 'விண்ணப்பதாரரின் NIC மற்றும் வணிக முகவரிச் சான்று',
        },
        {
          en: 'Collateral Documents (Vehicle CR or Property / Guarantor details)',
          si: 'ඇපකර ලියකියවිලි (වාහන CR හෝ අදාළ ඇපකර විස්තර)',
          ta: 'பிணை ஆவணங்கள் (வாகன CR அல்லது உத்தரவாத விவரங்கள்)',
        },
        {
          en: 'Business Cash Flow / Bank Statements (last 3–6 months)',
          si: 'ව්‍යාපාරික ආදායම් වාර්තා / මාස 3-6 ක බැංකු ප්‍රකාශන',
          ta: 'வணிக பணப்புழக்க / வங்கி அறிக்கைகள் (3–6 மாதங்கள்)',
        },
      ],
    },
  ],
  offers: [
    {
      id: 'offer-fast-vehicle',
      title: {
        en: 'Same-Day Vehicle Inspection & Fast Approval',
        si: 'එදිනම වාහන පරීක්ෂාව සහ කඩිනම් අනුමැතිය',
        ta: 'ஒரே நாளில் வாகன ஆய்வு மற்றும் விரைவான அனுமதி',
      },
      description: {
        en: 'Bring your vehicle documents to Gampaha, Kirindiwela, Nittambuwa, or Kadawatha for an on-the-spot assessment.',
        si: 'ගම්පහ, කිරිඳිවැල, නිට්ටඹුව හෝ කඩවත ශාඛා වෙත ඔබේ වාහන ලියකියවිලි රැගෙන එන්න — එදිනම තක්සේරු සේවාව.',
        ta: 'உங்கள் வாகன ஆவணங்களுடன் கம்பஹா, கிரிந்திவெல, நிட்டம்புவ அல்லது கடவத்தை கிளைக்கு வருகை தாருங்கள்.',
      },
      badge: {
        en: 'Priority Processing',
        si: 'ප්‍රමුඛතා සේවාව',
        ta: 'முன்னுரிமை சேவை',
      },
      imageUrl: '',
      active: true,
    },
    {
      id: 'offer-sme-boost',
      title: {
        en: 'SME Working Capital Against Vehicle Documents',
        si: 'ඔබේ වාහන ලියකියවිලි මත ව්‍යාපාරික ප්‍රාග්ධන ණය',
        ta: 'வாகன ஆவணங்கள் மூலம் வணிக மூலதனக் கடன்',
      },
      description: {
        en: 'Keep driving your vehicle while unlocking working capital to grow your shop, stock, or enterprise.',
        si: 'ඔබේ වාහනය තවදුරටත් භාවිතා කරමින්ම ව්‍යාපාරය දියුණු කිරීමට අවශ්‍ය මුදල් පහසුකම් ලබාගන්න.',
        ta: 'உங்கள் வாகனத்தைத் தொடர்ந்து பயன்படுத்திக்கொண்டே வணிக வளர்ச்சிக்கான நிதியைப் பெறுங்கள்.',
      },
      badge: {
        en: 'Business Boost',
        si: 'ව්‍යාපාර දිරිගැන්වීම',
        ta: 'வணிக வளர்ச்சி',
      },
      imageUrl: '',
      active: true,
    },
  ],
  about: {
    intro: {
      en: 'Founded in 2019, SMART LOAN empowers Sri Lankan individuals, vehicle owners, and small business owners with fast, respectful, and transparent financial solutions backed by local branch expertise.',
      si: '2019 වසරේදී ආරම්භ කරන ලද SMART LOAN ආයතනය, ශ්‍රී ලංකාවේ පුද්ගලයින්ට, වාහන හිමියන්ට සහ සුළු ව්‍යාපාරිකයින්ට විනිවිදභාවයෙන් යුතු කඩිනම් මූල්‍ය විසඳුම් ලබා දෙමින් විශ්වාසය දිනා ඇත.',
      ta: '2019 இல் நிறுவப்பட்ட SMART LOAN, இலங்கை தனிநபர்கள், வாகன உரிமையாளர்கள் மற்றும் சிறு வணிகர்களுக்கு விரைவான மற்றும் வெளிப்படையான நிதித் தீர்வுகளை வழங்கி வருகிறது.',
    },
    mission: {
      en: 'Smart mission is to deliver tailored financial solutions with integrity, and exceptional service. We strive to simplify complexity, foster long-term relationships, and drive prosperity for our clients, employees, and communities.',
      si: 'SMART මෙහෙවර වන්නේ අඛණ්ඩතාවයෙන් සහ සුවිශේෂී සේවාවක් සහිතව සකස් කළ මූල්‍ය විසඳුම් ලබා දීමයි. අපි සංකීර්ණත්වය සරල කිරීමට, දිගුකාලීන සබඳතා වර්ධනය කිරීමට සහ අපගේ සේවාදායකයින්, සේවකයින් සහ ප්‍රජාවන් සඳහා සමෘද්ධිය ගෙන ඒමට උත්සාහ කරමු.',
      ta: 'ஒவ்வொரு இல்லமும் வணிகமும் நம்பிக்கையுடன் முன்னேற விரைவான, எளிதில் அணுகக்கூடிய மற்றும் நியாயமான நிதித் தீர்வுகளை வழங்குவதே எமது நோக்கமாகும்.',
    },
    vision: {
      en: 'To be the most trusted and innovative financial partner, empowering individuals and businesses to achieve sustainable growth and financial freedom.',
      si: 'SMART දැක්ම වන්නේ තිරසාර වර්ධනයක් සහ මූල්‍ය නිදහසක් අත්කර ගැනීම සඳහා පුද්ගලයන් සහ ව්‍යාපාර බලගන්වමින්, වඩාත්ම විශ්වාසදායක සහ නව්‍ය මූල්‍ය සහකරු වීමයි.',
      ta: 'நேர்மை, தனிப்பட்ட சேவை மற்றும் தெளிவான விதிமுறைகளுக்கு பெயர் பெற்ற இலங்கையின் மிகவும் நம்பகமான நிதிப் பங்காளராகத் திகழ்வதே எமது தொலைநோக்காகும்.',
    },
    whyChoose: [
      {
        id: 'fast',
        title: {
          en: 'Lightning-Fast Approval',
          si: 'පැය 24–48 කඩිනම් අනුමැතිය',
          ta: '24–48 மணி நேரத்தில் அனுமதி',
        },
        desc: {
          en: 'Streamlined branch verification with minimal paperwork so you receive funds when opportunities cannot wait.',
          si: 'අනවශ්‍ය ප්‍රමාදයන්ගෙන් තොරව අවම ලියකියවිලි මගින් කඩිනම් අනුමැතිය.',
          ta: 'குறைந்த ஆவணங்களுடன் தாமதமின்றி விரைவான கிளை சரிபார்ப்பு மற்றும் அனுமதி.',
        },
      },
      {
        id: 'transparent',
        title: {
          en: '100% Transparent Terms',
          si: 'සැඟවුණු ගාස්තු නොමැත',
          ta: '100% வெளிப்படையான விதிமுறைகள்',
        },
        desc: {
          en: 'Every fee, installment, and repayment date is explained clearly in writing before you sign.',
          si: 'අත්සන් කිරීමට පෙර සියලුම වාරික, පොලී අනුපාත සහ ගාස්තු පැහැදිලිව පැහැදිලි කර දෙනු ලැබේ.',
          ta: 'கையெழுத்திடுவதற்கு முன் அனைத்து கட்டணங்களும் தவணை விவரங்களும் தெளிவாக விளக்கப்படும்.',
        },
      },
      {
        id: 'personal',
        title: {
          en: 'Dedicated Local Agents',
          si: 'සුහදශීලී පෞද්ගලික සේවාව',
          ta: 'நட்பான உள்ளூர் கிளை சேவை',
        },
        desc: {
          en: 'Meet real branch advisors in Gampaha, Kirindiwela, Nittambuwa, or Kadawatha—no automated bots or call queues.',
          si: 'ගම්පහ, කිරිඳිවැල, නිට්ටඹුව හෝ කඩවත ශාඛා වලදී අපගේ පළපුරුදු නියෝජිතයින්ගෙන් සෘජු සහය ලබාගන්න.',
          ta: 'எமது கிளை ஆலோசகர்களை நேரில் சந்தித்து உங்கள் தேவைக்கு ஏற்ப ஆலோசனை பெறுங்கள்.',
        },
      },
    ],
  },
  news: [
    {
      id: 'kadawatha-opening',
      category: { en: 'Branch Opening', si: 'නව ශාඛා විවෘත කිරීම', ta: 'கிளை திறப்பு' },
      date: '2025-06-04',
      title: {
        en: 'Grand Opening of Kadawatha Branch',
        si: 'කඩවත නව ශාඛාව උත්සවාකාරයෙන් විවෘත කෙරේ',
        ta: 'கடவத்தை கிளை திறப்பு விழா',
      },
      excerpt: {
        en: 'Expanding closer to Colombo and Gampaha commuters along Kandy Road with full vehicle and business loan services.',
        si: 'නුවර පාරේ ගමන් ගන්නා පාරිභෝගිකයින්ට වඩාත් පහසු සේවාවක් සැලසීමට කඩවත නව ශාඛාව විවෘත කරන ලදී.',
        ta: 'கண்டி வீதியில் உள்ள வாடிக்கையாளர்களுக்கு விரைவான சேவையை வழங்க கடவத்தை கிளை திறக்கப்பட்டது.',
      },
      fullText: {
        en: 'SMART LOAN officially opened its Kadawatha branch at 155/1/C/1, Kandy Road, Ihala Biyanwila on June 4, 2025. Customers in the Kadawatha, Ragama, and Kiribathgoda areas can now walk in for same-day vehicle document evaluations and SME working capital consultations.',
        si: '2025 ජූනි 4 වන දින කඩවත ඉහළ බියන්විල නුවර පාරේ අංක 155/1/C/1 දරන ස්ථානයේදී SMART LOAN නව ශාඛාව ආරම්භ විය. කඩවත, රාගම සහ කිරිබත්ගොඩ ප්‍රදේශවල පාරිභෝගිකයින්ට දැන් ඉතා පහසුවෙන් සේවා ලබාගත හැක.',
        ta: 'ஜூன் 4, 2025 அன்று கண்டி வீதி, இஹல பியான்விலவில் எமது கடவத்தை கிளை திறக்கப்பட்டது. இப்பகுதி வாடிக்கையாளர்கள் நேரடியாக வருகை தந்து கடன் சேவைகளைப் பெறலாம்.',
      },
      coverImage: '',
      gallery: [],
    },
    {
      id: 'sixth-anniversary',
      category: { en: 'Company Milestone', si: 'සමාගම් සන්ධිස්ථානය', ta: 'நிறுவன மைல்கல்' },
      date: '2025-02-25',
      title: {
        en: "Smart Loan's 6th Anniversary Celebration",
        si: 'SMART LOAN 6 වන සංවත්සර සැමරුම',
        ta: 'SMART LOAN 6வது ஆண்டு விழா',
      },
      excerpt: {
        en: 'Celebrating six years of serving over 1,000 Sri Lankan families and entrepreneurs with fast, honest lending.',
        si: 'පාරිභෝගිකයින් 1,000 කට අධික පිරිසකට විශ්වාසනීය සේවාවක් සපයමින් සාර්ථක 6 වසරක් සැමරීම.',
        ta: '1,000க்கும் மேற்பட்ட வாடிக்கையாளர்களுக்கு நம்பிக்கையுடன் சேவையாற்றிய 6 ஆண்டுகளைக் கொண்டாடுகிறோம்.',
      },
      fullText: {
        en: 'Since 2019, our team has remained committed to fair lending and personal community relationships. On February 25, 2025, staff across all branches gathered to celebrate our 6th anniversary and launch faster 24-hour branch workflows.',
        si: '2019 සිට අඛණ්ඩව ජනතා විශ්වාසය දිනාගත් SMART LOAN කණ්ඩායම 2025 පෙබරවාරි 25 දින සිය 6 වන සංවත්සරය අභිමානයෙන් සමරනු ලැබීය.',
        ta: '2019 முதல் சமூகத்துடன் இணைந்து பயணிக்கும் எமது குழு 2025 பிப்ரவரி 25 அன்று 6வது ஆண்டு விழாவைக் கொண்டாடியது.',
      },
      coverImage: '',
      gallery: [],
    },
    {
      id: 'nittambuwa-opening',
      category: { en: 'Branch Opening', si: 'නව ශාඛා විවෘත කිරීම', ta: 'கிளை திறப்பு' },
      date: '2024-12-02',
      title: {
        en: 'Grand Opening of Nittambuwa Branch',
        si: 'නිට්ටඹුව ශාඛාව විවෘත කිරීම',
        ta: 'நிட்டம்புவ கிளை திறப்பு விழா',
      },
      excerpt: {
        en: 'Serving businesses and vehicle owners along Kandy Road, Nittambuwa with dedicated local loan officers.',
        si: 'නිට්ටඹුව නුවර පාරේ අංක 589/A හිදී ව්‍යාපාරික හා වාහන ණය පහසුකම් සඳහා නව ශාඛාවක්.',
        ta: 'நிட்டம்புவ கண்டி வீதியில் வணிக மற்றும் வாகனக் கடன் சேவைகளுக்காக புதிய கிளை திறக்கப்பட்டது.',
      },
      fullText: {
        en: 'Opened on December 2, 2024 at 589/A, Kandy Road, Nittambuwa, our Nittambuwa branch brings rapid vehicle and business financing directly to Attanagalla and surrounding towns.',
        si: '2024 දෙසැම්බර් 2 වන දින නිට්ටඹුව නුවර පාරේ අංක 589/A ස්ථානයේ විවෘත කළ නිට්ටඹුව ශාඛාව අවට ප්‍රදේශවාසීන්ට කඩිනම් මූල්‍ය සහය ලබාදෙයි.',
        ta: 'டிசம்பர் 2, 2024 அன்று திறக்கப்பட்ட எமது நிட்டம்புவ கிளை சுற்றுவட்டார மக்களுக்கு விரைவான சேவையை வழங்குகிறது.',
      },
      coverImage: '',
      gallery: [],
    },
    {
      id: 'new-year-2025',
      category: { en: 'Community Event', si: 'ප්‍රජා සත්කාරය', ta: 'சமூக நிகழ்வு' },
      date: '2025-01-01',
      title: {
        en: 'New Year Celebration 2025',
        si: '2025 නව වසර සැමරුම',
        ta: 'புத்தாண்டு கொண்டாட்டம் 2025',
      },
      excerpt: {
        en: 'Welcoming 2025 with our customers, partners, and branch teams across the Gampaha District.',
        si: 'ගම්පහ දිස්ත්‍රික්කයේ අපගේ හිතවත් පාරිභෝගිකයින් සහ කාර්ය මණ්ඩලය සමඟ නව වසර සැමරීම.',
        ta: 'கம்பஹா மாவட்டத்தில் எமது வாடிக்கையாளர்கள் மற்றும் ஊழியர்களுடன் 2025 புத்தாண்டை வரவேற்றோம்.',
      },
      fullText: {
        en: 'We kicked off 2025 by thanking our loyal customers and renewing our commitment to transparent, approachable microfinance across every branch.',
        si: '2025 නව වසර ආරම්භයේදී අපගේ පාරිභෝගිකයින් වෙත ස්තූතිය පුද කරමින් තවත් උසස් සේවාවක් සැපයීමට අපි කැපවුණෙමු.',
        ta: '2025 ஆம் ஆண்டின் தொடக்கத்தில் எமது வாடிக்கையாளர்களுக்கு நன்றி கூறி சிறந்த சேவையைத் தொடர்ந்தோம்.',
      },
      coverImage: '',
      gallery: [],
    },
  ],
  branches: [
    {
      id: 'gampaha',
      name: {
        en: 'Gampaha (Head Office)',
        si: 'ගම්පහ (ප්‍රධාන ශාඛාව)',
        ta: 'கம்பஹா (தலைமை அலுவலகம்)',
      },
      isHeadOffice: true,
      address: '127, Sanasa Ideal Shopping Complex, Gampaha',
      phone: '+94 77 760 5043',
      hours: 'Mon–Fri 8:30 AM – 5:00 PM | Sat 8:30 AM – 1:00 PM',
      mapUrl: 'https://maps.google.com/?q=Sanasa+Ideal+Shopping+Complex+Gampaha',
    },
    {
      id: 'kirindiwela',
      name: {
        en: 'Kirindiwela Branch',
        si: 'කිරිඳිවැල ශාඛාව',
        ta: 'கிரிந்திவெல கிளை',
      },
      isHeadOffice: false,
      address: '106/01/C, Walgammulla Road, Kirindiwela',
      phone: '+94 77 232 6610',
      hours: 'Mon–Fri 8:30 AM – 5:00 PM | Sat 8:30 AM – 1:00 PM',
      mapUrl: 'https://maps.google.com/?q=Walgammulla+Road+Kirindiwela',
    },
    {
      id: 'nittambuwa',
      name: {
        en: 'Nittambuwa Branch',
        si: 'නිට්ටඹුව ශාඛාව',
        ta: 'நிட்டம்புவ கிளை',
      },
      isHeadOffice: false,
      address: '589/A, Kandy Road, Nittambuwa',
      phone: '+94 76 275 8610',
      hours: 'Mon–Fri 8:30 AM – 5:00 PM | Sat 8:30 AM – 1:00 PM',
      mapUrl: 'https://maps.google.com/?q=589+Kandy+Road+Nittambuwa',
    },
    {
      id: 'kadawatha',
      name: {
        en: 'Kadawatha Branch',
        si: 'කඩවත ශාඛාව',
        ta: 'கடவத்தை கிளை',
      },
      isHeadOffice: false,
      address: '155/1/C/1, Kandy Road, Ihala Biyanwila, Kadawatha',
      phone: '+94 76 439 6610',
      hours: 'Mon–Fri 8:30 AM – 5:00 PM | Sat 8:30 AM – 1:00 PM',
      mapUrl: 'https://maps.google.com/?q=Ihala+Biyanwila+Kadawatha',
    },
  ],
  directors: [
    {
      id: 'director-1',
      name: {
        en: 'Director Name 01',
        si: 'අධ්‍යක්ෂ 01',
        ta: 'இயக்குநர் 01',
      },
      role: {
        en: 'Chairman & Managing Director',
        si: 'සභාපති සහ කළමනාකාර අධ්‍යක්ෂ',
        ta: 'தலைவர் மற்றும் நிர்வாக இயக்குநர்',
      },
      bio: {
        en: 'Leading SMART LOAN since 2019 with a commitment to fair, collateral-backed vehicle and business financing.',
        si: '2019 සිට විශ්වාසනීය හා සාධාරණ මූල්‍ය සේවාවක් සැපයීමට නායකත්වය දෙයි.',
        ta: '2019 முதல் நம்பகமான நிதி சேவைக்கு தலைமை தாங்குகிறார்.',
      },
      photoUrl: '',
    },
    {
      id: 'director-2',
      name: {
        en: 'Director Name 02',
        si: 'අධ්‍යක්ෂ 02',
        ta: 'இயக்குநர் 02',
      },
      role: {
        en: 'Director — Operations & Branches',
        si: 'අධ්‍යක්ෂ — මෙහෙයුම් සහ ශාඛා ජාලය',
        ta: 'இயக்குநர் — செயல்பாடுகள் & கிளைகள்',
      },
      bio: {
        en: 'Overseeing branch service quality across Gampaha, Kirindiwela, Nittambuwa, and Kadawatha.',
        si: 'ගම්පහ, කිරිඳිවැල, නිට්ටඹුව සහ කඩවත ශාඛා වල පාරිභෝගික සේවාව අධීක්ෂණය කරයි.',
        ta: 'அனைத்து கிளைகளின் வாடிக்கையாளர் சேவைத் தரத்தை மேற்பார்வையிடுகிறார்.',
      },
      photoUrl: '',
    },
    {
      id: 'director-3',
      name: {
        en: 'Director Name 03',
        si: 'අධ්‍යක්ෂ 03',
        ta: 'இயக்குநர் 03',
      },
      role: {
        en: 'Director — Finance & Risk',
        si: 'අධ්‍යක්ෂ — මූල්‍ය සහ අවදානම් කළමනාකරණය',
        ta: 'இயக்குநர் — நிதி & இடர் மேலாண்மை',
      },
      bio: {
        en: 'Ensuring transparent terms, sustainable lending practices, and zero hidden charges for customers.',
        si: 'විනිවිදභාවයෙන් යුතු කොන්දේසි සහ සැඟවුණු ගාස්තු නොමැති මූල්‍ය පාලනය තහවුරු කරයි.',
        ta: 'வெளிப்படையான நிதி விதிமுறைகள் மற்றும் மறைமுக கட்டணமற்ற சேவையை உறுதி செய்கிறார்.',
      },
      photoUrl: '',
    },
    {
      id: 'director-4',
      name: {
        en: 'Director Name 04',
        si: 'අධ්‍යක්ෂ 04',
        ta: 'இயக்குநர் 04',
      },
      role: {
        en: 'Director — Credit & Business Growth',
        si: 'අධ්‍යක්ෂ — ණය සහ ව්‍යාපාර සංවර්ධන',
        ta: 'இயக்குநர் — கடன் & வணிக வளர்ச்சி',
      },
      bio: {
        en: 'Guiding rapid 24–48 hour vehicle and SME loan approvals tailored to Sri Lankan entrepreneurs.',
        si: 'ශ්‍රී ලාංකේය ව්‍යවසායකයින් සඳහා පැය 24–48 කඩිනම් ණය අනුමැතිය මෙහෙයවයි.',
        ta: 'இலங்கை தொழில்முனைவோருக்கான விரைவான 24–48 மணி நேர கடன் அனுமதியை வழிநடத்துகிறார்.',
      },
      photoUrl: '',
    },
  ],
  managers: [
    {
      id: 'manager-1',
      name: { en: 'Manager 01', si: 'කළමනාකරු 01', ta: 'மேலாளர் 01' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-1.jpg',
    },
    {
      id: 'manager-2',
      name: { en: 'Manager 02', si: 'කළමනාකරු 02', ta: 'மேலாளர் 02' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-2.jpg',
    },
    {
      id: 'manager-3',
      name: { en: 'Manager 03', si: 'කළමනාකරු 03', ta: 'மேலாளர் 03' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-3.jpg',
    },
    {
      id: 'manager-4',
      name: { en: 'Manager 04', si: 'කළමනාකරු 04', ta: 'மேலாளர் 04' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-4.jpg',
    },
    {
      id: 'manager-5',
      name: { en: 'Manager 05', si: 'කළමනාකරු 05', ta: 'மேலாளர் 05' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-5.jpg',
    },
    {
      id: 'manager-6',
      name: { en: 'Manager 06', si: 'කළමනාකරු 06', ta: 'மேலாளர் 06' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-6.jpg',
    },
    {
      id: 'manager-7',
      name: { en: 'Manager 07', si: 'කළමනාකරු 07', ta: 'மேலாளர் 07' },
      designation: { en: 'Designation', si: 'තනතුර', ta: 'பதவி' },
      photoUrl: './managers/manager-7.jpg',
    },
  ],
  videoAds: [],
  photoGallery: [],
  advertisingBanners: [],
  contact: {
    primaryPhone: '+94 77 760 5043',
    whatsappNumber: '94777605043',
    email: 'Smartwinningideas@gmail.com',
    facebookUrl: 'https://web.facebook.com/profile.php?id=100063881112691',
    weekdayHours: 'Mon – Fri: 8:30 AM – 5:00 PM',
    saturdayHours: 'Saturday: 8:30 AM – 1:00 PM',
    sundayHours: 'Sunday: Closed',
  },
  // No hardcoded passwords in source code: accounts are created securely on first setup or via Supabase Auth
  adminAccounts: [],
};
