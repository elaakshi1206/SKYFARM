import './_group.css';
import { useState } from 'react';

type Screen = 'landing' | 'login' | 'otp' | 'profile' | 'dashboard' | 'pest' | 'spray' | 'animal' | 'monitor' | 'insights';
type Lang = 'en' | 'hi' | 'mr';

const T: Record<Lang, Record<string, string>> = {
  en: {
    tagline: "India's #1 Smart Farming App",
    signup: 'Sign Up', login: 'Login',
    trusted: 'Trusted by', farmers: '1,00,000+ Farmers',
    welcomeBack: 'Welcome Back!', welcomeSub: 'Login to your SkyFarm account',
    phone: 'Phone Number', phonePlaceholder: '9876543210',
    otpLogin: 'OTP Login (Recommended)', otpSub: 'Get a one-time password on your phone',
    sendOtp: 'Send OTP', orText: 'OR',
    google: 'Continue with Google', googleSub: 'Sign in with your Google account',
    forgotPwd: 'Forgot Password?',
    safeData: 'Your data is safe & secure',
    enterOtp: 'Enter OTP', otpSent: 'OTP sent to +91 98765 43210',
    verifyOtp: 'Verify & Login',
    resendOtp: 'Resend OTP',
    profileTitle: 'Complete Your Farmer Profile',
    profileSub: 'Fill in your details to get started',
    fullName: 'Full Name', namePH: 'e.g. Ramesh Kumar',
    phoneNum: 'Phone Number',
    location: 'Location (Village, District, State)',
    farmSize: 'Farm Size (in Acres)', farmPH: 'e.g. 5.5',
    mainCrops: 'Main Crops (Select all that apply)',
    soilType: 'Soil Type', irrigation: 'Irrigation Type',
    pestHistory: 'Previous Pest Problems',
    saveProfile: 'Save & Continue',
    namaste: 'Namaste,', weatherLabel: 'Partly Cloudy',
    farmHealth: 'Farm Health Score', healthy: 'Healthy!',
    mainFeatures: 'Main Features',
    f1: 'AI Pest Detection', f1s: 'Identify pests instantly with AI',
    f2: 'Smart Drone Spraying', f2s: 'Precision spray only affected areas',
    f3: 'Animal Intrusion Alert', f3s: 'Protect crops from animals',
    f4: 'Real-Time Crop Monitoring', f4s: 'Live health map of your fields',
    f5: 'Predictive Pest Insights', f5s: '30-day pest forecast & prevention',
    open: 'Open →',
    home: 'Home', settings: 'Settings', myLogs: 'My Logs', help: 'Help', profile: 'Profile',
    howItWorks: 'How it works',
    pestStep1: 'Take / Upload photo', pestStep2: 'AI analyzes pests', pestStep3: 'Get treatment plan',
    takePhoto: 'Take Photo', uploadPhoto: 'Upload Photo', connectDrone: 'Connect Drone',
    detected: 'Pink Bollworm Detected!', infest: '65% Infestation',
    confidence: 'Confidence: 94%', cropLabel: 'Cotton Crop',
    recAction: 'Recommended Action', proceedSpray: 'Proceed to Spray Now',
    sprayStep1: 'Map your field', sprayStep2: 'AI marks risk zones', sprayStep3: 'Weather check', sprayStep4: 'Drone sprays',
    sprayPlan: 'AI Spray Plan',
    pesticide: 'Pesticide', quantity: 'Quantity', bestTime: 'Best Time', areaToSpray: 'Area to spray',
    weatherWarn: 'Weather Warning — Rain in 4 hrs. Spray now or wait 2 days',
    startDrone: 'Start Drone Spraying',
    sprayHistory: 'Spray History',
    animalStep1: 'Drone patrols field', animalStep2: 'Camera detects animals', animalStep3: 'Instant alert to you',
    animalDetected: 'Goat detected in Section B!', animalCount: '3 Goats · North Zone',
    soundAlert: 'Sound Alert', callMe: 'Call Me',
    recentAlerts: 'Recent Alerts',
    monitorStep1: 'Drone scans field', monitorStep2: 'NDVI health map', monitorStep3: 'Color-coded alerts',
    ndviMap: 'NDVI Health Map · Live',
    sectionA: 'Section A', sectionB: 'Section B', sectionC: 'Section C', sectionD: 'Section D',
    startMonitor: 'Start Live Monitoring',
    insightTitle: 'Next 30 Days Pest Risk Forecast',
    upcomingRisks: 'Upcoming Risks & Prevention',
    scheduleNow: 'Schedule Prevention Now',
    back: '← Back',
    help_text: 'Need help? Tap ? on any screen.',
    newHere: 'New here?', signUpNow: 'Sign Up',
    alreadyHave: 'Already have account?', loginNow: 'Login',
  },
  hi: {
    tagline: 'भारत का नंबर 1 स्मार्ट खेती ऐप',
    signup: 'साइन अप', login: 'लॉगिन',
    trusted: 'भरोसा करते हैं', farmers: '1,00,000+ किसान',
    welcomeBack: 'वापस स्वागत है!', welcomeSub: 'अपने SkyFarm खाते में लॉगिन करें',
    phone: 'मोबाइल नंबर', phonePlaceholder: '9876543210',
    otpLogin: 'OTP लॉगिन (सुझाया गया)', otpSub: 'आपके फोन पर OTP मिलेगा',
    sendOtp: 'OTP भेजें', orText: 'या',
    google: 'Google से जारी रखें', googleSub: 'Google खाते से लॉगिन करें',
    forgotPwd: 'पासवर्ड भूल गए?',
    safeData: 'आपका डेटा सुरक्षित है',
    enterOtp: 'OTP दर्ज करें', otpSent: '+91 98765 43210 पर OTP भेजा गया',
    verifyOtp: 'OTP सत्यापित करें',
    resendOtp: 'OTP फिर भेजें',
    profileTitle: 'किसान प्रोफाइल पूरी करें',
    profileSub: 'शुरू करने के लिए जानकारी भरें',
    fullName: 'पूरा नाम', namePH: 'जैसे रमेश कुमार',
    phoneNum: 'मोबाइल नंबर',
    location: 'स्थान (गाँव, जिला, राज्य)',
    farmSize: 'खेत का आकार (एकड़ में)', farmPH: 'जैसे 5.5',
    mainCrops: 'मुख्य फसलें (सभी चुनें)',
    soilType: 'मिट्टी का प्रकार', irrigation: 'सिंचाई का प्रकार',
    pestHistory: 'पिछली कीट समस्याएँ',
    saveProfile: 'सहेजें और जारी रखें',
    namaste: 'नमस्ते,', weatherLabel: 'आंशिक बादल',
    farmHealth: 'खेत स्वास्थ्य स्कोर', healthy: 'स्वस्थ!',
    mainFeatures: 'मुख्य सुविधाएँ',
    f1: 'AI कीट पहचान', f1s: 'AI से तुरंत कीट पहचानें',
    f2: 'स्मार्ट ड्रोन स्प्रे', f2s: 'प्रभावित क्षेत्र पर सटीक स्प्रे',
    f3: 'पशु घुसपैठ अलर्ट', f3s: 'जानवरों से फसल बचाएं',
    f4: 'वास्तविक समय फसल निगरानी', f4s: 'खेत का लाइव स्वास्थ्य नक्शा',
    f5: 'कीट भविष्यवाणी', f5s: '30 दिन का कीट पूर्वानुमान',
    open: 'खोलें →',
    home: 'होम', settings: 'सेटिंग्स', myLogs: 'लॉग', help: 'मदद', profile: 'प्रोफाइल',
    howItWorks: 'कैसे काम करता है',
    pestStep1: 'फोटो लें / अपलोड करें', pestStep2: 'AI कीट विश्लेषण', pestStep3: 'उपचार योजना पाएं',
    takePhoto: 'फोटो लें', uploadPhoto: 'अपलोड करें', connectDrone: 'ड्रोन जोड़ें',
    detected: 'गुलाबी बोलवर्म मिला!', infest: '65% संक्रमण',
    confidence: 'विश्वसनीयता: 94%', cropLabel: 'कपास की फसल',
    recAction: 'अनुशंसित कार्रवाई', proceedSpray: 'अभी स्प्रे करें',
    sprayStep1: 'खेत मैप करें', sprayStep2: 'AI जोखिम क्षेत्र चिह्नित', sprayStep3: 'मौसम जाँच', sprayStep4: 'ड्रोन स्प्रे',
    sprayPlan: 'AI स्प्रे योजना',
    pesticide: 'कीटनाशक', quantity: 'मात्रा', bestTime: 'सबसे अच्छा समय', areaToSpray: 'स्प्रे क्षेत्र',
    weatherWarn: 'मौसम चेतावनी — 4 घंटे में बारिश। अभी स्प्रे करें या 2 दिन इंतजार करें',
    startDrone: 'ड्रोन स्प्रे शुरू करें',
    sprayHistory: 'स्प्रे इतिहास',
    animalStep1: 'ड्रोन गश्त करता है', animalStep2: 'कैमरा जानवर पहचानता है', animalStep3: 'तुरंत अलर्ट',
    animalDetected: 'सेक्शन B में बकरियाँ!', animalCount: '3 बकरियाँ · उत्तर क्षेत्र',
    soundAlert: 'ध्वनि अलर्ट', callMe: 'मुझे कॉल करें',
    recentAlerts: 'हाल के अलर्ट',
    monitorStep1: 'ड्रोन खेत स्कैन करता है', monitorStep2: 'NDVI स्वास्थ्य नक्शा', monitorStep3: 'रंग-कोडेड अलर्ट',
    ndviMap: 'NDVI स्वास्थ्य नक्शा · लाइव',
    sectionA: 'सेक्शन A', sectionB: 'सेक्शन B', sectionC: 'सेक्शन C', sectionD: 'सेक्शन D',
    startMonitor: 'लाइव निगरानी शुरू करें',
    insightTitle: 'अगले 30 दिनों का कीट जोखिम पूर्वानुमान',
    upcomingRisks: 'आगामी जोखिम और बचाव',
    scheduleNow: 'अभी बचाव शेड्यूल करें',
    back: '← वापस',
    help_text: 'मदद चाहिए? किसी भी स्क्रीन पर ? दबाएं।',
    newHere: 'नए हैं?', signUpNow: 'साइन अप करें',
    alreadyHave: 'पहले से खाता है?', loginNow: 'लॉगिन करें',
  },
  mr: {
    tagline: 'भारताचा नंबर 1 स्मार्ट शेती अ‍ॅप',
    signup: 'साइन अप', login: 'लॉगिन',
    trusted: 'विश्वास ठेवतात', farmers: '1,00,000+ शेतकरी',
    welcomeBack: 'पुन्हा स्वागत!', welcomeSub: 'आपल्या SkyFarm खात्यात लॉगिन करा',
    phone: 'मोबाईल नंबर', phonePlaceholder: '9876543210',
    otpLogin: 'OTP लॉगिन (शिफारस केलेले)', otpSub: 'तुमच्या फोनवर OTP मिळेल',
    sendOtp: 'OTP पाठवा', orText: 'किंवा',
    google: 'Google ने सुरू ठेवा', googleSub: 'Google खात्याने लॉगिन करा',
    forgotPwd: 'पासवर्ड विसरलात?',
    safeData: 'तुमचा डेटा सुरक्षित आहे',
    enterOtp: 'OTP टाका', otpSent: '+91 98765 43210 वर OTP पाठवला',
    verifyOtp: 'OTP सत्यापित करा',
    resendOtp: 'OTP पुन्हा पाठवा',
    profileTitle: 'शेतकरी प्रोफाइल पूर्ण करा',
    profileSub: 'सुरुवात करण्यासाठी माहिती भरा',
    fullName: 'पूर्ण नाव', namePH: 'उदा. रमेश कुमार',
    phoneNum: 'मोबाईल नंबर',
    location: 'स्थान (गाव, जिल्हा, राज्य)',
    farmSize: 'शेताचा आकार (एकरात)', farmPH: 'उदा. 5.5',
    mainCrops: 'मुख्य पिके (सर्व निवडा)',
    soilType: 'माती प्रकार', irrigation: 'सिंचन प्रकार',
    pestHistory: 'मागील कीड समस्या',
    saveProfile: 'जतन करा आणि पुढे जा',
    namaste: 'नमस्कार,', weatherLabel: 'अंशतः ढगाळ',
    farmHealth: 'शेत आरोग्य गुण', healthy: 'निरोगी!',
    mainFeatures: 'मुख्य वैशिष्ट्ये',
    f1: 'AI कीड ओळख', f1s: 'AI ने तात्काळ कीड ओळखा',
    f2: 'स्मार्ट ड्रोन स्प्रे', f2s: 'बाधित भागावर अचूक फवारणी',
    f3: 'प्राणी घुसखोरी अलर्ट', f3s: 'प्राण्यांपासून पीक वाचवा',
    f4: 'रिअल-टाइम पीक निगराणी', f4s: 'शेताचा थेट आरोग्य नकाशा',
    f5: 'कीड अंदाज', f5s: '30 दिवसांचा कीड अंदाज',
    open: 'उघडा →',
    home: 'होम', settings: 'सेटिंग्ज', myLogs: 'नोंदी', help: 'मदत', profile: 'प्रोफाइल',
    howItWorks: 'हे कसे कार्य करते',
    pestStep1: 'फोटो घ्या / अपलोड करा', pestStep2: 'AI कीड विश्लेषण', pestStep3: 'उपचार योजना मिळवा',
    takePhoto: 'फोटो घ्या', uploadPhoto: 'अपलोड करा', connectDrone: 'ड्रोन जोडा',
    detected: 'गुलाबी बोलवर्म आढळला!', infest: '65% संसर्ग',
    confidence: 'आत्मविश्वास: 94%', cropLabel: 'कापूस पीक',
    recAction: 'शिफारस केलेली कृती', proceedSpray: 'आत्ता फवारणी करा',
    sprayStep1: 'शेत नकाशा तयार करा', sprayStep2: 'AI धोका क्षेत्र चिन्हांकित', sprayStep3: 'हवामान तपासणी', sprayStep4: 'ड्रोन फवारणी',
    sprayPlan: 'AI फवारणी योजना',
    pesticide: 'कीटकनाशक', quantity: 'प्रमाण', bestTime: 'सर्वोत्तम वेळ', areaToSpray: 'फवारणी क्षेत्र',
    weatherWarn: 'हवामान इशारा — 4 तासांत पाऊस. आत्ता फवारणी करा किंवा 2 दिवस थांबा',
    startDrone: 'ड्रोन फवारणी सुरू करा',
    sprayHistory: 'फवारणी इतिहास',
    animalStep1: 'ड्रोन गस्त घालतो', animalStep2: 'कॅमेरा प्राणी ओळखतो', animalStep3: 'तात्काळ अलर्ट',
    animalDetected: 'विभाग B मध्ये शेळ्या!', animalCount: '3 शेळ्या · उत्तर क्षेत्र',
    soundAlert: 'ध्वनी अलर्ट', callMe: 'मला कॉल करा',
    recentAlerts: 'अलीकडील अलर्ट',
    monitorStep1: 'ड्रोन शेत स्कॅन करतो', monitorStep2: 'NDVI आरोग्य नकाशा', monitorStep3: 'रंग-कोडेड अलर्ट',
    ndviMap: 'NDVI आरोग्य नकाशा · थेट',
    sectionA: 'विभाग A', sectionB: 'विभाग B', sectionC: 'विभाग C', sectionD: 'विभाग D',
    startMonitor: 'थेट निगराणी सुरू करा',
    insightTitle: 'पुढील 30 दिवसांचा कीड जोखीम अंदाज',
    upcomingRisks: 'आगामी जोखीम आणि प्रतिबंध',
    scheduleNow: 'आत्ता प्रतिबंध शेड्यूल करा',
    back: '← मागे',
    help_text: 'मदत हवी? कोणत्याही स्क्रीनवर ? दाबा.',
    newHere: 'नवीन आहात?', signUpNow: 'साइन अप करा',
    alreadyHave: 'आधीच खाते आहे?', loginNow: 'लॉगिन करा',
  },
};

const Logo = ({ size = 56 }: { size?: number }) => (
  <img src="/__mockup/images/skyfarm-logo-transparent.png" alt="SkyFarm" style={{ width: size, height: size, objectFit: 'contain' }} />
);

const LangToggle = ({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) => (
  <div className="flex items-center rounded-full gap-0.5 p-0.5" style={{ background: 'rgba(255,255,255,0.2)' }}>
    {(['en', 'hi', 'mr'] as Lang[]).map((l) => (
      <button key={l} onClick={() => setLang(l)}
        className="px-2 py-0.5 rounded-full text-xs font-bold transition-all"
        style={{ background: lang === l ? '#F4C430' : 'transparent', color: lang === l ? '#0F3D1E' : 'white' }}>
        {l === 'en' ? 'EN' : l === 'hi' ? 'हि' : 'म'}
      </button>
    ))}
  </div>
);

const BottomNav = ({ active, setScreen, t }: { active: string; setScreen: (s: Screen) => void; t: Record<string, string> }) => (
  <div className="flex items-center justify-around px-1 py-2 border-t"
    style={{ background: 'white', borderColor: '#E8E0D0', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)' }}>
    {[
      { icon: '🏠', key: 'home', screen: 'dashboard' as Screen },
      { icon: '⚙️', key: 'settings', screen: 'dashboard' as Screen },
      { icon: '📋', key: 'myLogs', screen: 'dashboard' as Screen },
      { icon: '❓', key: 'help', screen: 'dashboard' as Screen },
      { icon: '👤', key: 'profile', screen: 'profile' as Screen },
    ].map((item) => (
      <button key={item.key} onClick={() => setScreen(item.screen)}
        className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl"
        style={{ background: active === item.key ? 'rgba(30,107,58,0.1)' : 'transparent', minWidth: 52 }}>
        <span className="text-xl">{item.icon}</span>
        <span className="text-xs font-semibold" style={{ color: active === item.key ? '#1E6B3A' : '#8B5A2B' }}>{t[item.key]}</span>
      </button>
    ))}
  </div>
);

const FeatureHeader = ({ title, color, setScreen, lang, setLang }: { title: string; color: string; setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void }) => (
  <div className="px-4 pt-10 pb-4" style={{ background: `linear-gradient(135deg, ${color}, ${color}cc)` }}>
    <div className="flex items-center gap-2">
      <button onClick={() => setScreen('dashboard')}
        className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base"
        style={{ background: 'rgba(255,255,255,0.25)', color: 'white' }}>←</button>
      <p className="flex-1 text-base font-bold text-white">{title}</p>
      <span className="text-xl">🎙️</span>
      <LangToggle lang={lang} setLang={setLang} />
    </div>
  </div>
);

// ─── SCREENS ───────────────────────────────────────────────────────────────

function LandingScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div className="sf-font flex flex-col min-h-screen relative overflow-hidden" style={{ background: '#1E6B3A', width: 390, minHeight: 844 }}>
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, rgba(15,61,30,0.85) 0%, rgba(30,107,58,0.7) 50%, rgba(46,139,87,0.5) 100%)', zIndex: 1
      }} />
      <div className="relative z-10 flex flex-col min-h-screen">
        <div className="flex items-center justify-between px-5 pt-12 pb-2">
          <div />
          <LangToggle lang={lang} setLang={setLang} />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <span className="px-3 py-1.5 rounded-full text-xs font-bold mb-6" style={{ background: 'rgba(244,196,48,0.25)', color: '#F4C430', border: '1px solid rgba(244,196,48,0.4)' }}>
            🌾 {t.tagline}
          </span>

          <Logo size={280} />

          <h1 className="text-2xl font-bold mt-4 mb-1 text-white leading-snug" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.4)' }}>
            Smart Pest Control &<br />Precision Spraying
          </h1>
          <p className="text-sm font-semibold mb-1" style={{ color: 'rgba(245,240,232,0.9)' }}>for Indian Farmers</p>

          <div className="mt-6 flex flex-col gap-3 w-full max-w-xs">
            <button onClick={() => setScreen('profile')}
              className="w-full py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              style={{ background: '#F4C430', color: '#0F3D1E', boxShadow: '0 6px 24px rgba(244,196,48,0.4)' }}>
              {t.signup}
            </button>
            <button onClick={() => setScreen('login')}
              className="w-full py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
              style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: '2px solid rgba(255,255,255,0.4)' }}>
              {t.login}
            </button>
          </div>
        </div>

        <p className="text-center text-xs pb-8" style={{ color: 'rgba(245,240,232,0.7)' }}>
          ✓ {t.trusted} <strong style={{ color: '#F4C430' }}>{t.farmers}</strong>
        </p>
      </div>
    </div>
  );
}

function LoginScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <div className="pb-5 rounded-b-3xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #1E6B3A 0%, #2E8B57 60%, #81D4FA 100%)' }}>
        <div className="flex items-center justify-between px-5 pt-10 pb-3">
          <button onClick={() => setScreen('landing')}
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base"
            style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>←</button>
          <Logo size={52} />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <div className="px-5">
          <h1 className="text-2xl font-bold text-white">{t.welcomeBack}</h1>
          <p className="text-sm text-white opacity-80">{t.welcomeSub}</p>
        </div>
      </div>

      <div className="px-5 pt-5 flex-1">
        <div className="flex rounded-2xl overflow-hidden mb-5" style={{ background: '#E8E0D0' }}>
          {(['login', 'signup'] as const).map((tb) => (
            <button key={tb} onClick={() => tb === 'signup' ? setScreen('profile') : setTab(tb)}
              className="flex-1 py-3.5 rounded-xl text-sm font-bold"
              style={{ background: tab === tb ? '#1E6B3A' : 'transparent', color: tab === tb ? 'white' : '#8B5A2B', margin: tab === tb ? 3 : 0 }}>
              {t[tb]}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-bold flex items-center gap-1 mb-2" style={{ color: '#1E6B3A' }}>
              📱 {t.phone}
            </label>
            <div className="flex gap-2">
              <div className="flex items-center px-3 py-3.5 rounded-xl border-2 font-bold text-sm" style={{ background: 'white', borderColor: '#2E8B57', color: '#1E6B3A', minWidth: 76 }}>
                🇮🇳 +91
              </div>
              <input type="tel" placeholder={t.phonePlaceholder} readOnly
                className="flex-1 px-4 py-3.5 rounded-xl border-2 text-base font-medium outline-none"
                style={{ background: 'white', borderColor: '#2E8B57', color: '#0F3D1E' }} />
            </div>
          </div>

          <div className="rounded-xl p-4 flex items-center justify-between" style={{ background: 'rgba(30,107,58,0.08)', border: '1px dashed #2E8B57' }}>
            <div>
              <p className="text-sm font-bold" style={{ color: '#1E6B3A' }}>{t.otpLogin}</p>
              <p className="text-xs mt-0.5" style={{ color: '#8B5A2B' }}>{t.otpSub}</p>
            </div>
            <div className="w-12 h-6 rounded-full flex items-center px-1" style={{ background: '#1E6B3A' }}>
              <div className="w-5 h-5 rounded-full bg-white ml-auto shadow" />
            </div>
          </div>

          <button onClick={() => setScreen('otp')}
            className="w-full py-5 rounded-2xl font-bold text-lg active:scale-95 transition-transform"
            style={{ background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)' }}>
            {t.sendOtp}
          </button>

          <div className="flex items-center gap-3">
            <div className="flex-1 h-px" style={{ background: '#D0C8B8' }} />
            <span className="text-xs font-medium" style={{ color: '#8B5A2B' }}>{t.orText}</span>
            <div className="flex-1 h-px" style={{ background: '#D0C8B8' }} />
          </div>

          <button className="w-full py-4 rounded-2xl font-semibold text-sm flex items-center justify-center gap-3"
            style={{ background: 'white', color: '#333', border: '2px solid #E8E0D0', boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            <span className="font-bold">{t.google}</span>
          </button>

          <p className="text-center text-sm" style={{ color: '#8B5A2B' }}>
            {t.newHere} <button onClick={() => setScreen('profile')} className="font-bold" style={{ color: '#1E6B3A' }}>{t.signUpNow}</button>
          </p>
        </div>
      </div>

      <div className="px-5 pb-6">
        <div className="rounded-2xl p-3 flex items-center gap-3" style={{ background: 'rgba(244,196,48,0.15)', border: '1px solid rgba(244,196,48,0.4)' }}>
          <span className="text-2xl">🔒</span>
          <p className="text-xs font-semibold" style={{ color: '#1E6B3A' }}>{t.safeData}</p>
        </div>
      </div>
    </div>
  );
}

function OtpScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const [otp, setOtp] = useState(['', '', '', '']);
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <div className="pb-5 rounded-b-3xl" style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)' }}>
        <div className="flex items-center justify-between px-5 pt-10 pb-3">
          <button onClick={() => setScreen('login')}
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-base"
            style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>←</button>
          <Logo size={48} />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <div className="px-5">
          <h1 className="text-2xl font-bold text-white">{t.enterOtp}</h1>
          <p className="text-sm text-white opacity-80 mt-1">{t.otpSent}</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center px-6 pt-10">
        <div className="text-6xl mb-8">📲</div>
        <div className="flex gap-4 mb-8">
          {otp.map((v, i) => (
            <input key={i} type="tel" maxLength={1} value={v} readOnly
              className="w-16 h-16 rounded-2xl text-center text-2xl font-black border-2 outline-none"
              style={{ background: 'white', borderColor: v ? '#1E6B3A' : '#D0C8B8', color: '#0F3D1E' }} />
          ))}
        </div>
        <button onClick={() => setScreen('dashboard')}
          className="w-full py-5 rounded-2xl font-bold text-lg mb-4 active:scale-95 transition-transform"
          style={{ background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)' }}>
          {t.verifyOtp}
        </button>
        <button className="text-sm font-medium" style={{ color: '#2E8B57' }}>{t.resendOtp}</button>
      </div>
    </div>
  );
}

function ProfileScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const [selCrops, setSelCrops] = useState(['Rice 🌾', 'Cotton 🤍']);
  const [selPests, setSelPests] = useState(['Pink Bollworm', 'Aphids']);
  const crops = ['Rice 🌾', 'Wheat 🌿', 'Cotton 🤍', 'Sugarcane 🎋', 'Maize 🌽', 'Pulses 🫘', 'Vegetables 🥬', 'Mustard 🌻'];
  const pests = ['Pink Bollworm', 'Stem Borer', 'Whitefly', 'Aphids', 'Army Worm', 'Thrips'];

  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <div className="px-5 pt-10 pb-4" style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)' }}>
        <div className="flex items-center justify-between mb-3">
          <button onClick={() => setScreen('landing')}
            className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
            style={{ background: 'rgba(255,255,255,0.2)', color: 'white' }}>←</button>
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <h1 className="text-xl font-bold text-white">{t.profileTitle}</h1>
        <p className="text-xs text-white opacity-75 mt-0.5">{t.profileSub}</p>
        <div className="mt-3">
          <div className="h-2.5 rounded-full bg-white bg-opacity-20">
            <div className="h-full rounded-full" style={{ width: '65%', background: '#F4C430' }} />
          </div>
          <p className="text-xs text-white opacity-70 mt-1">65% complete</p>
        </div>
      </div>

      <div className="flex-1 px-5 py-4 overflow-y-auto space-y-4">
        {[
          { label: t.fullName, ph: t.namePH, icon: '👤' },
          { label: t.phoneNum, ph: '9876543210', icon: '📱' },
          { label: t.location, ph: 'Nagpur, Maharashtra', icon: '📍' },
          { label: t.farmSize, ph: t.farmPH, icon: '📐' },
        ].map((f) => (
          <div key={f.label}>
            <label className="text-sm font-bold flex items-center gap-1.5 mb-1.5" style={{ color: '#1E6B3A' }}>
              {f.icon} {f.label}
            </label>
            <input className="w-full px-4 py-4 rounded-xl border-2 text-base outline-none"
              style={{ background: 'white', borderColor: '#2E8B57', color: '#0F3D1E' }}
              placeholder={f.ph} readOnly />
          </div>
        ))}

        <div>
          <label className="text-sm font-bold flex items-center gap-1.5 mb-2" style={{ color: '#1E6B3A' }}>🌾 {t.mainCrops}</label>
          <div className="flex flex-wrap gap-2">
            {crops.map((c) => (
              <button key={c} onClick={() => setSelCrops((p) => p.includes(c) ? p.filter((x) => x !== c) : [...p, c])}
                className="px-3 py-2 rounded-full text-sm font-semibold transition-all"
                style={{ background: selCrops.includes(c) ? '#1E6B3A' : 'white', color: selCrops.includes(c) ? 'white' : '#1E6B3A', border: `1.5px solid ${selCrops.includes(c) ? '#1E6B3A' : '#D0C8B8'}` }}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[{ label: t.soilType, icon: '🌱', opts: ['Black / काली', 'Loamy / दोमट', 'Sandy / रेतीली'] },
          { label: t.irrigation, icon: '💧', opts: ['Canal / नहर', 'Drip / ड्रिप', 'Rainfed / वर्षा'] }].map((f) => (
            <div key={f.label}>
              <label className="text-sm font-bold block mb-1.5" style={{ color: '#1E6B3A' }}>{f.icon} {f.label}</label>
              <select className="w-full px-3 py-3 rounded-xl border-2 text-sm" style={{ background: 'white', borderColor: '#D0C8B8', color: '#1E6B3A' }}>
                {f.opts.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        <div>
          <label className="text-sm font-bold flex items-center gap-1.5 mb-2" style={{ color: '#1E6B3A' }}>🦟 {t.pestHistory}</label>
          <div className="flex flex-wrap gap-2">
            {pests.map((p) => (
              <button key={p} onClick={() => setSelPests((prev) => prev.includes(p) ? prev.filter((x) => x !== p) : [...prev, p])}
                className="px-3 py-2 rounded-full text-sm font-semibold transition-all"
                style={{ background: selPests.includes(p) ? '#D32F2F' : 'white', color: selPests.includes(p) ? 'white' : '#D32F2F', border: `1.5px solid ${selPests.includes(p) ? '#D32F2F' : '#FFCDD2'}` }}>
                {p}
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => setScreen('dashboard')}
          className="w-full py-5 rounded-2xl font-bold text-lg mb-4 active:scale-95 transition-transform"
          style={{ background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)' }}>
          {t.saveProfile} →
        </button>
      </div>
    </div>
  );
}

function DashboardScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const features: { icon: string; key: string; descKey: string; screen: Screen; color: string; alert?: string }[] = [
    { icon: '🔍', key: 'f1', descKey: 'f1s', screen: 'pest', color: '#1E6B3A' },
    { icon: '🚁', key: 'f2', descKey: 'f2s', screen: 'spray', color: '#0277BD' },
    { icon: '🐄', key: 'f3', descKey: 'f3s', screen: 'animal', color: '#E65100', alert: '1 Alert' },
    { icon: '📡', key: 'f4', descKey: 'f4s', screen: 'monitor', color: '#558B2F' },
    { icon: '📊', key: 'f5', descKey: 'f5s', screen: 'insights', color: '#6A1B9A', alert: 'High Risk' },
  ];
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <div className="px-4 pt-10 pb-4" style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)' }}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Logo size={44} />
            <div>
              <p className="text-xs text-white opacity-75">{t.namaste}</p>
              <p className="text-base font-bold text-white">Ramesh Kumar 👋</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LangToggle lang={lang} setLang={setLang} />
            <div className="w-10 h-10 rounded-full border-2 border-white border-opacity-40 flex items-center justify-center text-xl"
              style={{ background: 'rgba(255,255,255,0.2)' }}>👨‍🌾</div>
          </div>
        </div>
        <div className="rounded-2xl p-3 flex items-center justify-between"
          style={{ background: 'rgba(255,255,255,0.15)' }}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⛅</span>
            <div>
              <p className="text-white font-bold text-sm">32°C · {t.weatherLabel}</p>
              <p className="text-xs text-white opacity-75">Nagpur, Maharashtra</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-white opacity-75">Humidity</p>
            <p className="text-sm font-bold text-white">68% 💧</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="rounded-2xl p-4 flex items-center justify-between"
          style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)', boxShadow: '0 4px 16px rgba(30,107,58,0.3)' }}>
          <div>
            <p className="text-white font-bold text-base">{t.farmHealth}</p>
            <p className="text-sm text-white opacity-80">{t.healthy}</p>
            <div className="flex gap-2 mt-2">
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#F4C430', color: '#0F3D1E' }}>5.5 Acres</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white bg-opacity-20 text-white">Cotton + Rice</span>
            </div>
          </div>
          <div className="w-16 h-16 rounded-full flex items-center justify-center border-4 border-white border-opacity-40"
            style={{ background: 'rgba(255,255,255,0.2)' }}>
            <div className="text-center"><p className="text-xl font-black text-white">87</p><p className="text-xs text-white opacity-80">Score</p></div>
          </div>
        </div>
      </div>

      <div className="px-4 flex-1">
        <p className="text-base font-bold mb-3" style={{ color: '#1E6B3A' }}>{t.mainFeatures}</p>
        <div className="space-y-3 pb-24">
          {features.map((f) => (
            <button key={f.key} onClick={() => setScreen(f.screen)}
              className="w-full rounded-2xl p-4 flex items-center justify-between active:scale-95 transition-transform text-left"
              style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
              <div className="flex items-center gap-3">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl"
                  style={{ background: `${f.color}15` }}>{f.icon}</div>
                <div>
                  <p className="text-sm font-bold" style={{ color: '#0F3D1E' }}>{t[f.key]}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#8B5A2B' }}>{t[f.descKey]}</p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {f.alert && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                    style={{ background: `${f.color}18`, color: f.color }}>{f.alert}</span>
                )}
                <span className="px-3 py-1.5 rounded-xl text-xs font-bold"
                  style={{ background: f.color, color: 'white' }}>{t.open}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="sticky bottom-0">
        <BottomNav active="home" setScreen={setScreen} t={t} />
      </div>
    </div>
  );
}

function PestScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <FeatureHeader title={t.f1} color="#1E6B3A" setScreen={setScreen} lang={lang} setLang={setLang} />
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto pb-20">
        <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p className="text-sm font-bold mb-3" style={{ color: '#1E6B3A' }}>📖 {t.howItWorks}</p>
          <div className="flex gap-2">
            {[{ n: '1', icon: '📸', label: t.pestStep1 }, { n: '2', icon: '🤖', label: t.pestStep2 }, { n: '3', icon: '💊', label: t.pestStep3 }].map((s) => (
              <div key={s.n} className="flex-1 flex flex-col items-center text-center gap-1 p-2 rounded-xl" style={{ background: 'rgba(30,107,58,0.06)' }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white" style={{ background: '#1E6B3A' }}>{s.n}</div>
                <span className="text-xl">{s.icon}</span>
                <p className="text-xs font-semibold" style={{ color: '#0F3D1E' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {[{ icon: '📷', label: t.takePhoto, color: '#1E6B3A' }, { icon: '📁', label: t.uploadPhoto, color: '#0277BD' }, { icon: '🚁', label: t.connectDrone, color: '#E65100' }].map((o) => (
            <button key={o.label} className="py-4 rounded-2xl flex flex-col items-center gap-1.5 active:scale-95 transition-transform"
              style={{ background: 'white', border: `2px solid ${o.color}` }}>
              <span className="text-3xl">{o.icon}</span>
              <span className="text-xs font-bold" style={{ color: o.color }}>{o.label}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div className="h-44 relative flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)' }}>
            <div className="text-center">
              <div className="text-5xl mb-2">🌿</div>
              <p className="text-sm font-medium" style={{ color: '#1E6B3A' }}>Cotton Leaf Sample</p>
            </div>
            <div className="absolute top-10 left-20 w-12 h-12 rounded-full border-2 border-red-500 border-dashed flex items-center justify-center" style={{ background: 'rgba(211,47,47,0.1)' }}>
              <span className="text-lg">🐛</span>
            </div>
            <div className="absolute bottom-10 right-14 w-10 h-10 rounded-full border-2 border-red-500 border-dashed flex items-center justify-center" style={{ background: 'rgba(211,47,47,0.1)' }}>
              <span className="text-base">🐛</span>
            </div>
            <span className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold" style={{ background: '#D32F2F', color: 'white' }}>AI Scanning…</span>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="font-black text-base" style={{ color: '#D32F2F' }}>⚠️ {t.detected}</p>
              <span className="px-2 py-1 rounded-lg text-xs font-bold" style={{ background: 'rgba(211,47,47,0.1)', color: '#D32F2F' }}>{t.infest}</span>
            </div>
            <div className="h-2 rounded-full mb-3" style={{ background: '#FFCDD2' }}>
              <div className="h-full rounded-full" style={{ width: '65%', background: 'linear-gradient(90deg, #F4C430, #D32F2F)' }} />
            </div>
            <div className="rounded-xl p-3 mb-3" style={{ background: 'rgba(244,196,48,0.1)', border: '1px solid rgba(244,196,48,0.3)' }}>
              <p className="text-xs font-bold mb-1" style={{ color: '#8B5A2B' }}>🌿 {t.recAction}</p>
              <p className="text-sm font-semibold" style={{ color: '#0F3D1E' }}>Neem Spray (Azadirachtin 1500 ppm) — 2ml/L</p>
            </div>
            <div className="flex gap-2 text-xs mb-3">
              <span className="px-2 py-1 rounded-full" style={{ background: 'rgba(30,107,58,0.1)', color: '#1E6B3A' }}>🎯 {t.confidence}</span>
              <span className="px-2 py-1 rounded-full" style={{ background: 'rgba(2,119,189,0.1)', color: '#0277BD' }}>🌿 {t.cropLabel}</span>
            </div>
            <button onClick={() => setScreen('spray')}
              className="w-full py-4 rounded-2xl font-bold text-sm active:scale-95 transition-transform"
              style={{ background: '#1E6B3A', color: 'white', boxShadow: '0 4px 16px rgba(30,107,58,0.35)' }}>
              🚁 {t.proceedSpray}
            </button>
          </div>
        </div>
      </div>
      <div className="sticky bottom-0"><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

function SprayScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <FeatureHeader title={t.f2} color="#0277BD" setScreen={setScreen} lang={lang} setLang={setLang} />
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto pb-20">
        <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p className="text-sm font-bold mb-3" style={{ color: '#0277BD' }}>📖 {t.howItWorks}</p>
          <div className="flex gap-1.5">
            {[{ n: '1', icon: '🗺️', label: t.sprayStep1 }, { n: '2', icon: '🤖', label: t.sprayStep2 }, { n: '3', icon: '🌤️', label: t.sprayStep3 }, { n: '4', icon: '🚁', label: t.sprayStep4 }].map((s) => (
              <div key={s.n} className="flex-1 flex flex-col items-center text-center gap-1 p-1.5 rounded-xl" style={{ background: 'rgba(2,119,189,0.06)' }}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white" style={{ background: '#0277BD' }}>{s.n}</div>
                <span className="text-lg">{s.icon}</span>
                <p className="text-xs font-semibold" style={{ color: '#0F3D1E' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div className="h-44 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #c8e6c9, #a5d6a7)' }}>
            <div className="text-center">
              <p className="text-4xl mb-2">🗺️</p>
              <p className="text-sm font-bold" style={{ color: '#1E6B3A' }}>Field Aerial Map</p>
              <div className="flex gap-2 mt-2 justify-center">
                <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#D32F2F', color: 'white' }}>🔴 High Risk</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: '#2E8B57', color: 'white' }}>🟢 Healthy</span>
              </div>
            </div>
          </div>
          <div className="p-4">
            <div className="rounded-xl p-3 mb-3" style={{ background: 'rgba(2,119,189,0.08)', border: '1px solid #B3E5FC' }}>
              <p className="text-sm font-bold mb-2" style={{ color: '#0277BD' }}>🧪 {t.sprayPlan}</p>
              {[{ k: t.pesticide, v: 'Chlorpyrifos 20% EC' }, { k: t.quantity, v: '2.5 ml / liter' }, { k: t.bestTime, v: 'Early morning 6–8 AM' }, { k: t.areaToSpray, v: '2.3 Acres (40% field)' }].map((r) => (
                <div key={r.k} className="flex justify-between text-xs py-0.5">
                  <span style={{ color: '#8B5A2B' }}>{r.k}</span>
                  <span className="font-bold" style={{ color: '#0F3D1E' }}>{r.v}</span>
                </div>
              ))}
            </div>
            <div className="rounded-xl p-3 mb-3 flex items-center gap-3" style={{ background: 'rgba(244,196,48,0.12)', border: '1px solid rgba(244,196,48,0.4)' }}>
              <span className="text-2xl">⛅</span>
              <p className="text-xs" style={{ color: '#8B5A2B' }}>⚠️ {t.weatherWarn}</p>
            </div>
            <button className="w-full py-4 rounded-2xl font-bold text-base active:scale-95 transition-transform"
              style={{ background: '#0277BD', color: 'white', boxShadow: '0 4px 16px rgba(2,119,189,0.4)' }}>
              🚁 {t.startDrone}
            </button>
          </div>
        </div>

        <p className="text-sm font-bold" style={{ color: '#1E6B3A' }}>📋 {t.sprayHistory}</p>
        {[{ date: 'Mar 28', crop: 'Cotton', area: '2.5 ac' }, { date: 'Mar 22', crop: 'Rice', area: '1.8 ac' }].map((l) => (
          <div key={l.date} className="rounded-xl p-3 flex items-center justify-between" style={{ background: 'white' }}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">🚁</span>
              <div>
                <p className="text-sm font-semibold" style={{ color: '#0F3D1E' }}>{l.crop} · {l.area}</p>
                <p className="text-xs" style={{ color: '#8B5A2B' }}>{l.date}</p>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: 'rgba(46,139,87,0.12)', color: '#2E8B57' }}>✓ Done</span>
          </div>
        ))}
      </div>
      <div className="sticky bottom-0"><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

function AnimalScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <FeatureHeader title={t.f3} color="#E65100" setScreen={setScreen} lang={lang} setLang={setLang} />
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto pb-20">
        <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p className="text-sm font-bold mb-3" style={{ color: '#E65100' }}>📖 {t.howItWorks}</p>
          <div className="flex gap-2">
            {[{ n: '1', icon: '🚁', label: t.animalStep1 }, { n: '2', icon: '👁️', label: t.animalStep2 }, { n: '3', icon: '🔔', label: t.animalStep3 }].map((s) => (
              <div key={s.n} className="flex-1 flex flex-col items-center text-center gap-1 p-2 rounded-xl" style={{ background: 'rgba(230,81,0,0.06)' }}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white" style={{ background: '#E65100' }}>{s.n}</div>
                <span className="text-xl">{s.icon}</span>
                <p className="text-xs font-semibold" style={{ color: '#0F3D1E' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div className="h-44 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #e8f5e9, #dcedc8)' }}>
            <div className="text-center">
              <div className="flex gap-2 justify-center text-5xl mb-2">🐐🐐🐐</div>
              <p className="text-sm font-bold" style={{ color: '#E65100' }}>⚠️ {t.animalDetected}</p>
              <p className="text-xs mt-1" style={{ color: '#8B5A2B' }}>{t.animalCount}</p>
            </div>
            <span className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold animate-pulse" style={{ background: '#D32F2F', color: 'white' }}>🔴 LIVE</span>
          </div>
          <div className="p-4">
            <div className="rounded-xl p-3 mb-3" style={{ background: 'rgba(211,47,47,0.06)', border: '1.5px solid #FFCDD2' }}>
              <p className="font-bold text-sm mb-1" style={{ color: '#D32F2F' }}>🐐 {t.animalDetected}</p>
              <p className="text-xs" style={{ color: '#8B5A2B' }}>{t.animalCount}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <button className="py-4 rounded-xl font-bold text-sm active:scale-95 transition-transform" style={{ background: '#D32F2F', color: 'white' }}>🔔 {t.soundAlert}</button>
              <button className="py-4 rounded-xl font-bold text-sm active:scale-95 transition-transform" style={{ background: '#E65100', color: 'white' }}>📲 {t.callMe}</button>
            </div>
          </div>
        </div>

        <p className="text-sm font-bold" style={{ color: '#1E6B3A' }}>🕐 {t.recentAlerts}</p>
        {[{ a: '🐐 Goat (3)', loc: 'Section B', t: '2 min ago', c: '#D32F2F' }, { a: '🐄 Cattle (1)', loc: 'Section D', t: '1 hr ago', c: '#E65100' }, { a: '🐗 Wild boar', loc: 'Section A', t: '3 hrs ago', c: '#D32F2F' }].map((item, i) => (
          <div key={i} className="rounded-xl p-3 flex items-center justify-between"
            style={{ background: 'white', borderLeft: `4px solid ${item.c}` }}>
            <div>
              <p className="text-sm font-semibold" style={{ color: '#0F3D1E' }}>{item.a}</p>
              <p className="text-xs" style={{ color: '#8B5A2B' }}>📍 {item.loc}</p>
            </div>
            <p className="text-xs" style={{ color: '#8B5A2B' }}>{item.t}</p>
          </div>
        ))}
      </div>
      <div className="sticky bottom-0"><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

function MonitorScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const zones = [
    { id: 'A', label: t.sectionA, crop: 'Cotton', health: 88, color: '#2E8B57', status: '🟢' },
    { id: 'B', label: t.sectionB, crop: 'Cotton', health: 52, color: '#E65100', status: '🟡' },
    { id: 'C', label: t.sectionC, crop: 'Rice', health: 91, color: '#1E6B3A', status: '🟢' },
    { id: 'D', label: t.sectionD, crop: 'Rice', health: 35, color: '#D32F2F', status: '🔴' },
  ];
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <FeatureHeader title={t.f4} color="#558B2F" setScreen={setScreen} lang={lang} setLang={setLang} />
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto pb-20">
        <div className="rounded-2xl overflow-hidden" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div className="h-44 flex items-center justify-center relative" style={{ background: 'linear-gradient(135deg, #e8f5e9, #a5d6a7)' }}>
            <div className="grid grid-cols-2 gap-2 p-4 w-full">
              {zones.map((z) => (
                <div key={z.id} className="rounded-xl p-3 flex flex-col items-center text-center"
                  style={{ background: `${z.color}22`, border: `1px solid ${z.color}44` }}>
                  <p className="text-lg">{z.status}</p>
                  <p className="text-xs font-bold" style={{ color: z.color }}>{z.label}</p>
                  <p className="text-xs font-black" style={{ color: z.color }}>{z.health}%</p>
                </div>
              ))}
            </div>
            <span className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold" style={{ background: 'rgba(0,0,0,0.6)', color: 'white' }}>📡 {t.ndviMap}</span>
          </div>
          <div className="p-4">
            <div className="space-y-2 mb-3">
              {zones.map((z) => (
                <div key={z.id} className="flex items-center gap-3">
                  <p className="text-xs font-semibold w-20" style={{ color: z.color }}>{z.label} · {z.crop}</p>
                  <div className="flex-1 h-3 rounded-full" style={{ background: '#F5F0E8' }}>
                    <div className="h-full rounded-full" style={{ width: `${z.health}%`, background: z.color }} />
                  </div>
                  <p className="text-xs font-black w-8 text-right" style={{ color: z.color }}>{z.health}%</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl p-3 mb-3 flex items-center gap-2" style={{ background: 'rgba(211,47,47,0.06)', border: '1.5px solid #FFCDD2' }}>
              <span className="text-xl">🚨</span>
              <p className="text-xs font-semibold" style={{ color: '#D32F2F' }}>{t.sectionD} needs urgent attention!</p>
            </div>
            <button className="w-full py-4 rounded-2xl font-bold text-base active:scale-95 transition-transform"
              style={{ background: '#558B2F', color: 'white', boxShadow: '0 4px 16px rgba(85,139,47,0.35)' }}>
              📡 {t.startMonitor}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[{ icon: '🌡️', label: 'Temp', val: '32°C' }, { icon: '💧', label: 'Moisture', val: '68%' }, { icon: '🌿', label: 'NDVI', val: '0.72' }].map((s) => (
            <div key={s.label} className="rounded-2xl p-3 flex flex-col items-center text-center" style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <span className="text-2xl mb-1">{s.icon}</span>
              <p className="text-base font-black" style={{ color: '#1E6B3A' }}>{s.val}</p>
              <p className="text-xs" style={{ color: '#8B5A2B' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="sticky bottom-0"><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

function InsightsScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const risks = [
    { pest: 'Stem Borer', days: 12, risk: 'HIGH', color: '#D32F2F', crop: 'Rice', remedy: 'Neem-based spray' },
    { pest: 'Whitefly', days: 20, risk: 'MEDIUM', color: '#E65100', crop: 'Cotton', remedy: 'Imidacloprid 70% WS' },
    { pest: 'Army Worm', days: 28, risk: 'LOW', color: '#558B2F', crop: 'Maize', remedy: 'Chlorantraniliprole' },
  ];
  return (
    <div className="sf-font flex flex-col" style={{ background: '#F5F0E8', width: 390, minHeight: 844 }}>
      <FeatureHeader title={t.f5} color="#6A1B9A" setScreen={setScreen} lang={lang} setLang={setLang} />
      <div className="flex-1 px-4 py-4 space-y-4 overflow-y-auto pb-20">
        <div className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p className="text-sm font-bold mb-3" style={{ color: '#6A1B9A' }}>📊 {t.insightTitle}</p>
          <div className="h-32 flex items-end gap-1 px-2">
            {[20, 35, 45, 60, 75, 90, 85, 70, 55, 40, 30, 20, 15, 10].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm" style={{ height: `${h}%`, background: h > 70 ? '#D32F2F' : h > 50 ? '#E65100' : h > 30 ? '#F4C430' : '#2E8B57', opacity: 0.8 }} />
            ))}
          </div>
          <div className="flex justify-between text-xs mt-1 px-1" style={{ color: '#8B5A2B' }}>
            <span>Day 1</span><span>Day 15</span><span>Day 30</span>
          </div>
        </div>

        <p className="text-sm font-bold" style={{ color: '#1E6B3A' }}>🔮 {t.upcomingRisks}</p>
        {risks.map((r) => (
          <div key={r.pest} className="rounded-2xl p-4" style={{ background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: `4px solid ${r.color}` }}>
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="font-bold text-sm" style={{ color: '#0F3D1E' }}>{r.pest}</p>
                <p className="text-xs" style={{ color: '#8B5A2B' }}>🌾 {r.crop} · in {r.days} days</p>
              </div>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{ background: `${r.color}18`, color: r.color }}>{r.risk}</span>
            </div>
            <div className="h-1.5 rounded-full mb-2" style={{ background: '#F5F0E8' }}>
              <div className="h-full rounded-full" style={{ width: `${100 - r.days * 3}%`, background: r.color }} />
            </div>
            <div className="rounded-lg p-2" style={{ background: `${r.color}10` }}>
              <p className="text-xs font-semibold" style={{ color: '#0F3D1E' }}>🧴 Use: <strong>{r.remedy}</strong></p>
            </div>
          </div>
        ))}

        <button className="w-full py-4 rounded-2xl font-bold text-base active:scale-95 transition-transform"
          style={{ background: '#6A1B9A', color: 'white', boxShadow: '0 4px 16px rgba(106,27,154,0.35)' }}>
          📅 {t.scheduleNow}
        </button>
      </div>
      <div className="sticky bottom-0"><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── MAIN APP ──────────────────────────────────────────────────────────────

export function SkyFarmApp() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [lang, setLang] = useState<Lang>('en');
  const t = T[lang];

  const props = { setScreen, lang, setLang, t };

  return (
    <div style={{ width: 390, minHeight: 844, overflow: 'hidden', fontFamily: 'Poppins, Noto Sans Devanagari, sans-serif' }}>
      {screen === 'landing' && <LandingScreen {...props} />}
      {screen === 'login' && <LoginScreen {...props} />}
      {screen === 'otp' && <OtpScreen {...props} />}
      {screen === 'profile' && <ProfileScreen {...props} />}
      {screen === 'dashboard' && <DashboardScreen {...props} />}
      {screen === 'pest' && <PestScreen {...props} />}
      {screen === 'spray' && <SprayScreen {...props} />}
      {screen === 'animal' && <AnimalScreen {...props} />}
      {screen === 'monitor' && <MonitorScreen {...props} />}
      {screen === 'insights' && <InsightsScreen {...props} />}
    </div>
  );
}
