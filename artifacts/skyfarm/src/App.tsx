import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult, signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from './lib/firebase';
import { useGetProfile, useSaveProfile, useLogDetection } from '@workspace/api-client-react';
import { setBaseUrl } from '@workspace/api-client-react';

// Connect to our backend api-server
setBaseUrl('http://localhost:3000');

declare global {
  interface Window {
    recaptchaVerifier: any;
  }
}

type Screen = 'landing' | 'login' | 'otp' | 'profile' | 'dashboard' | 'pest' | 'spray' | 'animal' | 'monitor' | 'insights' | 'settings' | 'help';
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
    google: 'Continue with Google',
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
    home: 'Home', settings: 'Settings', myLogs: 'Spraying Logs', help: 'Help', profile: 'Profile',
    howItWorks: 'How it works',
    pestStep1: 'Take / Upload photo', pestStep2: 'AI analyzes pests', pestStep3: 'Get treatment plan',
    takePhoto: 'Take Photo', uploadPhoto: 'Upload Photo', connectDrone: 'Connect Drone',
    detected: 'Pink Bollworm Detected!', infest: '65% Infestation',
    confidence: 'Confidence: 94%', cropSuffix: 'Crop',
    recAction: 'Recommended Action', proceedSpray: 'Proceed to Spray Now',
    sprayStep1: 'Map your field', sprayStep2: 'AI marks risk zones', sprayStep3: 'Weather check', sprayStep4: 'Drone sprays',
    sprayPlan: 'AI Spray Plan',
    pesticide: 'Pesticide', quantity: 'Quantity', bestTime: 'Best Time', areaToSpray: 'Area to spray',
    weatherWarn: 'Rain in 4 hrs. Spray now or wait 2 days',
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
    newHere: 'New here?', signUpNow: 'Sign Up',
    day1: 'Day 1', day15: 'Day 15', day30: 'Day 30',
    wheat: 'Wheat', sugarcane: 'Sugarcane', pulses: 'Pulses', vegetables: 'Vegetables', mustard: 'Mustard',
    pinkBollworm: 'Pink Bollworm', aphids: 'Aphids', thrips: 'Thrips',
    blackSoil: 'Black / काली', loamySoil: 'Loamy / दोमट', sandySoil: 'Sandy / रेतीली',
    canal: 'Canal / नहर', drip: 'Drip / ड्रिप', rainfed: 'Rainfed / वर्षा',
    account: 'Account', editProfile: 'Edit Profile', logout: 'Logout',
    prefs: 'Preferences', langLabel: 'Language', areaUnit: 'Area Unit',
    notifs: 'Notifications', push: 'Push Alerts', sms: 'SMS Alerts',
    about: 'About SkyFarm', ver: 'Version 1.0.0',
    done: 'Done', highRisk: 'High Risk', healthyLabel: 'Healthy',
    fieldMap: 'Field Aerial Map', sampleLabel: 'Cotton Leaf Sample',
    goat: 'Goat', cattle: 'Cattle', wildBoar: 'Wild Boar',
    neemSprayDetail: 'Neem Spray (Azadirachtin 1500 ppm) — 2ml/L',
    chlorpyrifos: 'Chlorpyrifos 20% EC',
    morningTime: 'Early morning 6–8 AM',
    acres40: '2.3 Acres (40% field)',
    urgentAttention: 'needs urgent attention!',
    cottonRice: 'Cotton + Rice',
  },
  hi: {
    tagline: 'भारत का नंबर 1 स्मार्ट खेती ऐप',
    signup: 'साइन अप', login: 'लॉगिन',
    trusted: 'भरोसा करते हैं', farmers: '1,00,000+ किसान',
    welcomeBack: 'वापस स्वागत है!', welcomeSub: 'SkyFarm खाते में लॉगिन करें',
    phone: 'मोबाइल नंबर', phonePlaceholder: '9876543210',
    otpLogin: 'OTP लॉगिन (सुझाया गया)', otpSub: 'फोन पर OTP मिलेगा',
    sendOtp: 'OTP भेजें', orText: 'या',
    google: 'Google से जारी रखें',
    forgotPwd: 'पासवर्ड भूल गए?',
    safeData: 'आपका डेटा सुरक्षित है',
    enterOtp: 'OTP दर्ज करें', otpSent: '+91 98765 43210 पर OTP भेजा',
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
    home: 'होम', settings: 'सेटिंग्स', myLogs: 'स्प्रे लॉग', help: 'मदद', profile: 'प्रोफाइल',
    howItWorks: 'कैसे काम करता है',
    pestStep1: 'फोटो लें / अपलोड करें', pestStep2: 'AI कीट विश्लेषण', pestStep3: 'उपचार योजना पाएं',
    takePhoto: 'फोटो लें', uploadPhoto: 'अपलोड करें', connectDrone: 'ड्रोन जोड़ें',
    detected: 'गुलाबी बोलवर्म मिला!', infest: '65% संक्रमण',
    confidence: 'विश्वसनीयता: 94%', cropSuffix: 'की फसल',
    recAction: 'अनुशंसित कार्रवाई', proceedSpray: 'अभी स्प्रे करें',
    sprayStep1: 'खेत मैप करें', sprayStep2: 'AI जोखिम क्षेत्र', sprayStep3: 'मौसम जाँच', sprayStep4: 'ड्रोन स्प्रे',
    sprayPlan: 'AI स्प्रे योजना',
    pesticide: 'कीटनाशक', quantity: 'मात्रा', bestTime: 'सबसे अच्छा समय', areaToSpray: 'स्प्रे क्षेत्र',
    weatherWarn: '4 घंटे में बारिश। अभी स्प्रे करें या 2 दिन इंतजार करें',
    startDrone: 'ड्रोन स्प्रे शुरू करें',
    sprayHistory: 'स्प्रे इतिहास',
    animalStep1: 'ड्रोन गश्त करता है', animalStep2: 'कैमरा जानवर पहचानता है', animalStep3: 'तुरंत अलर्ट',
    animalDetected: 'सेक्शन B में बकरियाँ!', animalCount: '3 बकरियाँ · उत्तर क्षेत्र',
    soundAlert: 'ध्वनि अलर्ट', callMe: 'मुझे कॉल करें',
    recentAlerts: 'हाल के अलर्ट',
    monitorStep1: 'ड्रोन खेत स्कैन करता है', monitorStep2: 'NDVI स्वास्थ्य नक्शा', monitorStep3: 'रंग-कोडेड अलर्ट',
    ndviMap: 'NDVI नक्शा · लाइव',
    sectionA: 'सेक्शन A', sectionB: 'सेक्शन B', sectionC: 'सेक्शन C', sectionD: 'सेक्शन D',
    startMonitor: 'लाइव निगरानी शुरू करें',
    insightTitle: 'अगले 30 दिनों का कीट जोखिम',
    upcomingRisks: 'आगामी जोखिम और बचाव',
    scheduleNow: 'अभी बचाव शेड्यूल करें',
    newHere: 'नए हैं?', signUpNow: 'साइन अप करें',
    day1: 'दिन 1', day15: 'दिन 15', day30: 'दिन 30',
    wheat: 'गेहूँ', sugarcane: 'गन्ना', pulses: 'दालें', vegetables: 'सब्जियाँ', mustard: 'सरसों',
    pinkBollworm: 'गुलाबी बोलवर्म', aphids: 'एफिड्स', thrips: 'थ्रिप्स',
    blackSoil: 'काली मिट्टी', loamySoil: 'दोमट मिट्टी', sandySoil: 'रेतीली मिट्टी',
    canal: 'नहर', drip: 'ड्रिप', rainfed: 'वर्षा आधारित',
    account: 'खाता', editProfile: 'प्रोफाइल बदलें', logout: 'लॉग आउट',
    prefs: 'प्राथमिकताएं', langLabel: 'भाषा', areaUnit: 'क्षेत्र इकाई',
    notifs: 'सूचनाएं', push: 'पुश अलर्ट', sms: 'SMS अलर्ट',
    about: 'SkyFarm के बारे में', ver: 'संस्करण 1.0.0',
    done: 'पूरा हुआ', highRisk: 'उच्च जोखिम', healthyLabel: 'स्वस्थ',
    fieldMap: 'खेत का हवाई नक्शा', sampleLabel: 'कपास के पत्ते का नमूना',
    goat: 'बकरी', cattle: 'मवेशी', wildBoar: 'जंगली सुअर',
    neemSprayDetail: 'नीम स्प्रे (एजाडाइरेक्टिन 1500 पीपीएम) — 2 मिली/लीटर',
    chlorpyrifos: 'क्लोरोपायरीफॉस 20% ईसी',
    morningTime: 'सुबह 6-8 बजे',
    acres40: '2.3 एकड़ (40% खेत)',
    urgentAttention: 'पर तुरंत ध्यान देने की आवश्यकता है!',
    cottonRice: 'कपास + धान',
  },
  mr: {
    tagline: 'भारताचा नंबर 1 स्मार्ट शेती अ‍ॅप',
    signup: 'साइन अप', login: 'लॉगिन',
    trusted: 'विश्वास ठेवतात', farmers: '1,00,000+ शेतकरी',
    welcomeBack: 'पुन्हा स्वागत!', welcomeSub: 'SkyFarm खात्यात लॉगिन करा',
    phone: 'मोबाईल नंबर', phonePlaceholder: '9876543210',
    otpLogin: 'OTP लॉगिन (शिफारस केलेले)', otpSub: 'फोनवर OTP मिळेल',
    sendOtp: 'OTP पाठवा', orText: 'किंवा',
    google: 'Google ने सुरू ठेवा',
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
    home: 'होम', settings: 'सेटिंग्ज', myLogs: 'फवारणी नोंदी', help: 'मदत', profile: 'प्रोफाइल',
    howItWorks: 'हे कसे कार्य करते',
    pestStep1: 'फोटो घ्या / अपलोड करा', pestStep2: 'AI कीड विश्लेषण', pestStep3: 'उपचार योजना मिळवा',
    takePhoto: 'फोटो घ्या', uploadPhoto: 'अपलोड करा', connectDrone: 'ड्रोन जोडा',
    detected: 'गुलाबी बोलवर्म आढळला!', infest: '65% संसर्ग',
    confidence: 'आत्मविश्वास: 94%', cropSuffix: 'पीक',
    recAction: 'शिफारस केलेली कृती', proceedSpray: 'आत्ता फवारणी करा',
    sprayStep1: 'शेत नकाशा तयार करा', sprayStep2: 'AI धोका क्षेत्र', sprayStep3: 'हवामान तपासणी', sprayStep4: 'ड्रोन फवारणी',
    sprayPlan: 'AI फवारणी योजना',
    pesticide: 'कीटकनाशक', quantity: 'प्रमाण', bestTime: 'सर्वोत्तम वेळ', areaToSpray: 'फवारणी क्षेत्र',
    weatherWarn: '4 तासांत पाऊस. आत्ता फवारणी करा किंवा 2 दिवस थांबा',
    startDrone: 'ड्रोन फवारणी सुरू करा',
    sprayHistory: 'फवारणी इतिहास',
    animalStep1: 'ड्रोन गस्त घालतो', animalStep2: 'कॅमेरा प्राणी ओळखतो', animalStep3: 'तात्काळ अलर्ट',
    animalDetected: 'विभाग B मध्ये शेळ्या!', animalCount: '3 शेळ्या · उत्तर क्षेत्र',
    soundAlert: 'ध्वनी अलर्ट', callMe: 'मला कॉल करा',
    recentAlerts: 'अलीकडील अलर्ट',
    monitorStep1: 'ड्रोन शेत स्कॅन करतो', monitorStep2: 'NDVI आरोग्य नकाशा', monitorStep3: 'रंग-कोडेड अलर्ट',
    ndviMap: 'NDVI नकाशा · थेट',
    sectionA: 'विभाग A', sectionB: 'विभाग B', sectionC: 'विभाग C', sectionD: 'विभाग D',
    startMonitor: 'थेट निगराणी सुरू करा',
    insightTitle: 'पुढील 30 दिवसांचा कीड जोखीम',
    upcomingRisks: 'आगामी जोखीम आणि प्रतिबंध',
    scheduleNow: 'आत्ता प्रतिबंध शेड्यूल करा',
    newHere: 'नवीन आहात?', signUpNow: 'साइन अप करा',
    day1: 'दिवस 1', day15: 'दिवस 15', day30: 'दिवस 30',
    wheat: 'गहू', sugarcane: 'ऊस', pulses: 'कडधान्ये', vegetables: 'भाज्या', mustard: 'मोहरी',
    pinkBollworm: 'गुलाबी बोलवर्म', aphids: 'मावा', thrips: 'फुलकिडे',
    blackSoil: 'काळी माती', loamySoil: 'दोमट माती', sandySoil: 'रेताड माती',
    canal: 'कालवा', drip: 'ठिबक', rainfed: 'कोरडवाहू',
    account: 'खाते', editProfile: 'प्रोफाइल संपादित करा', logout: 'लॉग आउट',
    prefs: 'प्राधान्ये', langLabel: 'भाषा', areaUnit: 'क्षेत्र एकम',
    notifs: 'सूचना', push: 'पुश अलर्ट', sms: 'SMS अलर्ट',
    about: 'SkyFarm बद्दल', ver: 'आवृत्ती 1.0.0',
    done: 'पूर्ण', highRisk: 'उच्च जोखीम', healthyLabel: 'निरोगी',
    fieldMap: 'शेताचा हवाई नकाशा', sampleLabel: 'कापूस पानाचा नमुना',
    goat: 'शेळी', cattle: 'गुरेढोरे', wildBoar: 'रानडुक्कर',
    neemSprayDetail: 'कडुनिंब फवारणी (अझाडिराक्टिन १५०० पीपीएम) — २ मिली/लीटर',
    chlorpyrifos: 'क्लोरोपायरीफॉस २०% ईसी',
    morningTime: ' पहाटे ६-८',
    acres40: '२.३ एकर (४०% शेत)',
    urgentAttention: 'कडे त्वरित लक्ष देण्याची गरज आहे!',
    cottonRice: 'कापूस + भात',
  },
};

const LOGO = '/images/skyfarm-logo-transparent.png';

const Logo = ({ size = 56, style }: { size?: number; style?: React.CSSProperties }) => (
  <img src={LOGO} alt="SkyFarm" style={{ width: size, height: size, objectFit: 'contain', display: 'block', filter: 'drop-shadow(0 2px 12px rgba(255, 255, 255, 0.7))', ...style }} />
);

const LangToggle = ({ lang, setLang }: { lang: Lang; setLang: (l: Lang) => void }) => (
  <div style={{ display: 'flex', alignItems: 'center', borderRadius: 999, gap: 2, padding: 3, background: 'rgba(255,255,255,0.2)' }}>
    {(['en', 'hi', 'mr'] as Lang[]).map((l) => (
      <button key={l} onClick={() => setLang(l)} style={{
        padding: '2px 10px', borderRadius: 999, fontSize: 12, fontWeight: 700,
        background: lang === l ? '#F4C430' : 'transparent',
        color: lang === l ? '#0F3D1E' : 'white',
        transition: 'all 0.15s',
      }}>{l === 'en' ? 'EN' : l === 'hi' ? 'हि' : 'म'}</button>
    ))}
  </div>
);

const BottomNav = ({ active, setScreen, t }: { active: string; setScreen: (s: Screen) => void; t: Record<string, string> }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', padding: '8px 4px', background: 'white', borderTop: '1px solid #E8E0D0', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)' }}>
    {[
      { icon: '🏠', key: 'home', screen: 'dashboard' as Screen },
      { icon: '⚙️', key: 'settings', screen: 'settings' as Screen },
      { icon: '📋', key: 'myLogs', screen: 'spray' as Screen },
      { icon: '❓', key: 'help', screen: 'help' as Screen },
      { icon: '👤', key: 'profile', screen: 'profile' as Screen },
    ].map((item) => (
      <button key={item.key} onClick={() => setScreen(item.screen)} style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '4px 8px',
        borderRadius: 12, background: active === item.key ? 'rgba(30,107,58,0.1)' : 'transparent', minWidth: 52,
      }}>
        <span style={{ fontSize: 22 }}>{item.icon}</span>
        <span style={{ fontSize: 11, fontWeight: 600, color: active === item.key ? '#1E6B3A' : '#8B5A2B' }}>{t[item.key]}</span>
      </button>
    ))}
  </div>
);

const BackBtn = ({ onClick }: { onClick: () => void }) => (
  <button onClick={onClick} style={{
    width: 40, height: 40, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
    background: 'rgba(255,255,255,0.25)', color: 'white', fontSize: 16, fontWeight: 700, flexShrink: 0,
  }}>←</button>
);

const FeatureHeader = ({ title, color, onBack, lang, setLang }: { title: string; color: string; onBack: () => void; lang: Lang; setLang: (l: Lang) => void }) => (
  <div style={{ padding: '40px 16px 16px', background: `linear-gradient(135deg, ${color} 0%, ${color}cc 100%)` }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <BackBtn onClick={onBack} />
      <p style={{ flex: 1, fontSize: 15, fontWeight: 700, color: 'white' }}>{title}</p>
      <LangToggle lang={lang} setLang={setLang} />
    </div>
  </div>
);

// ─── SCREEN: LANDING ────────────────────────────────────────────────────────

function LandingScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring' as const, damping: 20, stiffness: 100 }
    }
  };

  return (
    <div style={{ 
      position: 'relative',
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden',
      background: '#0F3D1E'
    }}>
      {/* Background Image with Overlay */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'url("/images/farm_bg.png")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        zIndex: 0
      }} />
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(15,61,30,0.85) 100%)',
        zIndex: 1
      }} />

      {/* Header / Language Toggle */}
      <div style={{ 
        position: 'relative', 
        zIndex: 10, 
        display: 'flex', 
        justifyContent: 'flex-end', 
        padding: '52px 20px 0' 
      }}>
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
          <LangToggle lang={lang} setLang={setLang} />
        </motion.div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ 
          flex: 1, 
          position: 'relative', 
          zIndex: 10, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center', 
          justifyContent: 'center', 
          padding: '0 24px'
        }}
      >
        {/* Glass Card Container */}
        <motion.div 
          variants={itemVariants}
          style={{
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(16px)',
            borderRadius: 32,
            padding: '32px 24px',
            width: '100%',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center'
          }}
        >
          <motion.div 
            variants={itemVariants}
            style={{ 
              padding: '8px 16px', 
              borderRadius: 999, 
              fontSize: 12, 
              fontWeight: 700, 
              marginBottom: 16, 
              background: 'rgba(145, 208, 242, 0.2)', // Light Blue from logo
              color: '#91D0F2', 
              border: '1px solid rgba(145, 208, 242, 0.3)',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}
          >
            🌾 {t.tagline}
          </motion.div>

          <motion.div 
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            style={{ 
              marginBottom: 8,
              position: 'relative',
              width: 140,
              height: 140,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'rgba(255,255,255,0.9)',
              borderRadius: '50%',
              padding: 20,
              boxShadow: '0 10px 30px rgba(0,0,0,0.2), inset 0 0 20px rgba(137, 195, 74, 0.2)'
            }}
          >
            <Logo size={80} style={{ filter: 'none' }} />
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            style={{ 
              fontSize: 28, 
              fontWeight: 900, 
              color: 'white', 
              lineHeight: 1.2, 
              margin: '16px 0 8px',
              fontFamily: 'Poppins'
            }}
          >
            Smart Pest Control<br />& Precision Spraying
          </motion.h1>
          
          <motion.p 
            variants={itemVariants}
            style={{ 
              fontSize: 14, 
              fontWeight: 500, 
              color: 'rgba(255,255,255,0.7)', 
              marginBottom: 32 
            }}
          >
            Healthy Crops, Happy Farmers.<br />
            भारतीय किसानों के लिए आधुनिक समाधान
          </motion.p>

          <motion.div 
            variants={itemVariants}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 12, 
              width: '100%'
            }}
          >
            <button 
              onClick={() => setScreen('profile')} 
              style={{
                padding: '18px 0', 
                borderRadius: 20, 
                fontWeight: 800, 
                fontSize: 17,
                background: '#89C34A', // Lime Green from logo
                color: '#0F3D1E', 
                boxShadow: '0 8px 30px rgba(137,195,74,0.4)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
              onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              {t.signup}
            </button>
            <button 
              onClick={() => setScreen('login')} 
              style={{
                padding: '18px 0', 
                borderRadius: 20, 
                fontWeight: 800, 
                fontSize: 17,
                background: 'rgba(255,255,255,0.1)', 
                color: 'white', 
                border: '1px solid rgba(255,255,255,0.3)',
                backdropFilter: 'blur(5px)',
              }}
            >
              {t.login}
            </button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        style={{ 
          position: 'relative', 
          zIndex: 10, 
          textAlign: 'center', 
          fontSize: 13, 
          color: 'rgba(255,255,255,0.5)', 
          padding: '24px 0 40px' 
        }}
      >
        ✓ {t.trusted} <strong style={{ color: '#89C34A' }}>{t.farmers}</strong>
      </motion.div>
    </div>
  );
}

// ─── SCREEN: LOGIN ──────────────────────────────────────────────────────────

function LoginScreen({ setScreen, lang, setLang, t, setConfirmationResult, setPhoneGlobal }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string>; setConfirmationResult: (res: ConfirmationResult) => void; setPhoneGlobal: (p: string) => void }) {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');

  const { refetch: fetchProfile } = useGetProfile({ phone: `+91${phone.replace(/\D/g, '')}` }, { query: { enabled: false } });

  const handleGoogleSignIn = async () => {
    setGoogleLoading(true);
    setError('');
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.phoneNumber) {
        setPhoneGlobal(result.user.phoneNumber);
      }
      setScreen('dashboard');
    } catch (err: any) {
      console.error('Google Sign-In Error', err);
      if (err.code !== 'auth/popup-closed-by-user') {
        setError(err.message || 'Google sign-in failed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  const handleSendOtp = async () => {
    const formattedPhone = `+91${phone.replace(/\D/g, '')}`;
    if (phone.replace(/\D/g, '').length < 10) return setError('Please enter a valid 10-digit number');
    setError('');
    setLoading(true);
    try {
      // Check if profile exists first (optional optimization)
      setPhoneGlobal(formattedPhone);

      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
          size: 'invisible'
        });
      }
      const confirmation = await signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier);
      setConfirmationResult(confirmation);
      setScreen('otp');
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to send OTP.');
      if (window.recaptchaVerifier) {
         window.recaptchaVerifier.clear();
         window.recaptchaVerifier = null;
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'linear-gradient(135deg, #1E6B3A 0%, #2E8B57 60%, #81D4FA 100%)', borderRadius: '0 0 28px 28px', padding: '40px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <BackBtn onClick={() => setScreen('landing')} />
          <Logo size={52} />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'white' }}>{t.welcomeBack}</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 2 }}>{t.welcomeSub}</p>
      </div>

      <div style={{ flex: 1, padding: '20px 20px 0' }}>
        <div style={{ display: 'flex', background: '#E8E0D0', borderRadius: 16, marginBottom: 20, padding: 3, gap: 3 }}>
          {(['login', 'signup'] as const).map((tb) => (
            <button key={tb} onClick={() => tb === 'signup' ? setScreen('profile') : undefined}
              style={{ flex: 1, padding: '12px 0', borderRadius: 13, fontSize: 14, fontWeight: 700, background: tb === 'login' ? '#1E6B3A' : 'transparent', color: tb === 'login' ? 'white' : '#8B5A2B' }}>
              {t[tb]}
            </button>
          ))}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>
            📱 {t.phone}
          </label>
          <div style={{ display: 'flex', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', padding: '0 12px', borderRadius: 12, border: '2px solid #2E8B57', background: 'white', fontWeight: 700, fontSize: 14, color: '#1E6B3A', minWidth: 76 }}>
              🇮🇳 +91
            </div>
            <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder={t.phonePlaceholder} style={{ flex: 1, padding: '14px 16px', borderRadius: 12, border: '2px solid #2E8B57', fontSize: 16, fontWeight: 500, outline: 'none', background: 'white', color: '#0F3D1E' }} />
          </div>
        </div>

        <div style={{ background: 'rgba(30,107,58,0.08)', border: '1px dashed #2E8B57', borderRadius: 12, padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A' }}>{t.otpLogin}</p>
            <p style={{ fontSize: 11, color: '#8B5A2B', marginTop: 2 }}>{t.otpSub}</p>
          </div>
          <div style={{ width: 48, height: 24, borderRadius: 12, background: '#1E6B3A', display: 'flex', alignItems: 'center', padding: '0 3px' }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'white', marginLeft: 'auto', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
          </div>
        </div>

        <div id="recaptcha-container"></div>
        {error && <p style={{ color: '#D32F2F', fontSize: 13, fontWeight: 600, marginBottom: 12, textAlign: 'center' }}>{error}</p>}

        <button onClick={handleSendOtp} disabled={loading} style={{ width: '100%', padding: '18px 0', borderRadius: 20, fontWeight: 800, fontSize: 16, background: loading ? '#8B5A2B' : '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)', marginBottom: 16 }}>
          {loading ? 'Sending OTP...' : t.sendOtp}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 1, background: '#D0C8B8' }} />
          <span style={{ fontSize: 12, color: '#8B5A2B' }}>{t.orText}</span>
          <div style={{ flex: 1, height: 1, background: '#D0C8B8' }} />
        </div>

        <button onClick={handleGoogleSignIn} disabled={googleLoading} style={{ width: '100%', padding: '14px 0', borderRadius: 20, fontWeight: 700, fontSize: 14, background: 'white', color: '#333', border: '2px solid #E8E0D0', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 16, opacity: googleLoading ? 0.7 : 1 }}>
          <svg viewBox="0 0 24 24" style={{ width: 20, height: 20 }}>
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          {googleLoading ? 'Signing in...' : t.google}
        </button>

        <p style={{ textAlign: 'center', fontSize: 13, color: '#8B5A2B' }}>
          {t.newHere}{' '}
          <button onClick={() => setScreen('profile')} style={{ fontWeight: 700, color: '#1E6B3A', fontSize: 13 }}>{t.signUpNow}</button>
        </p>
      </div>

      <div style={{ padding: '16px 20px 24px' }}>
        <div style={{ background: 'rgba(244,196,48,0.15)', border: '1px solid rgba(244,196,48,0.4)', borderRadius: 16, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ fontSize: 22 }}>🔒</span>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#1E6B3A' }}>{t.safeData}</p>
        </div>
      </div>
    </div>
  );
}

// ─── SCREEN: OTP ─────────────────────────────────────────────────────────────

function OtpScreen({ setScreen, lang, setLang, t, confirmationResult, phoneGlobal }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string>; confirmationResult: ConfirmationResult | null; phoneGlobal: string }) {
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!confirmationResult) return setError('Session expired. Please request a new OTP.');
    if (otp.length < 6) return setError('Please enter the fully 6-digit code.');
    setLoading(true);
    setError('');
    try {
      await confirmationResult.confirm(otp);
      setScreen('dashboard');
    } catch (err: any) {
      console.error('OTP Verification Error', err);
      setError('Invalid OTP code. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)', borderRadius: '0 0 28px 28px', padding: '40px 20px 20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <BackBtn onClick={() => setScreen('login')} />
          <Logo size={48} />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <h1 style={{ fontSize: 24, fontWeight: 800, color: 'white' }}>{t.enterOtp}</h1>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginTop: 4 }}>OTP sent to {phoneGlobal}</p>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 24px' }}>
        <div style={{ fontSize: 64, marginBottom: 32 }}>📲</div>
        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
          <input type="text" maxLength={6} placeholder="123456" value={otp} onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))} style={{ flex: 1, padding: '16px', borderRadius: 16, textAlign: 'center', fontSize: 28, fontWeight: 900, border: '2px solid #D0C8B8', background: 'white', color: '#0F3D1E', outline: 'none', letterSpacing: '8px' }} />
        </div>
        {error && <p style={{ color: '#D32F2F', fontSize: 13, fontWeight: 600, marginBottom: 12, textAlign: 'center' }}>{error}</p>}

        <button onClick={handleVerify} disabled={loading} style={{ width: '100%', padding: '18px 0', borderRadius: 20, fontWeight: 800, fontSize: 16, background: loading ? '#8B5A2B' : '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)', marginBottom: 16 }}>
          {loading ? 'Verifying...' : t.verifyOtp}
        </button>
        <button style={{ fontSize: 13, fontWeight: 600, color: '#2E8B57' }}>{t.resendOtp}</button>
      </div>
    </div>
  );
}

// ─── SCREEN: PROFILE ─────────────────────────────────────────────────────────

function ProfileScreen({ setScreen, lang, setLang, t, phoneGlobal }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string>; phoneGlobal: string }) {
  const [fullName, setFullName] = useState('');
  const [location, setLocation] = useState('');
  const [farmSize, setFarmSize] = useState('');
  const [cropType, setCropType] = useState('Rice 🌾');
  const [soilType, setSoilType] = useState('Black / काली');
  const [irrigationType, setIrrigationType] = useState('Canal / नहर');
  
  const { data: profile, isLoading: isProfileLoading } = useGetProfile({ phone: phoneGlobal }, { query: { enabled: !!phoneGlobal } });
  const saveProfileMutation = useSaveProfile();

  useEffect(() => {
    if (profile) {
      setFullName(profile.fullName || '');
      setLocation(profile.location || '');
      setFarmSize(profile.farmSize?.toString() || '');
      setCropType(profile.cropType || 'Rice 🌾');
      setSoilType(profile.soilType || 'Black / काली');
      setIrrigationType(profile.irrigationType || 'Canal / नहर');
    }
  }, [profile]);

  const handleSave = async () => {
    try {
      await saveProfileMutation.mutateAsync({
        data: {
          phone: phoneGlobal,
          fullName,
          location,
          farmSize: parseFloat(farmSize) || 0,
          cropType,
          soilType,
          irrigationType,
        }
      });
      setScreen('dashboard');
    } catch (err) {
      console.error("Save profile failed", err);
    }
  };

  const inp = (label: string, ph: string, icon: string, value: string, onChange: (v: string) => void) => (
    <div key={label}>
      <label style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>{icon} {label}</label>
      <input value={value} onChange={e => onChange(e.target.value)} placeholder={ph} style={{ width: '100%', padding: '14px 16px', borderRadius: 12, border: '2px solid #2E8B57', fontSize: 15, outline: 'none', background: 'white', color: '#0F3D1E' }} />
    </div>
  );

  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)', padding: '40px 20px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <BackBtn onClick={() => setScreen('landing')} />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
        <h1 style={{ fontSize: 20, fontWeight: 800, color: 'white' }}>{t.profileTitle}</h1>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.75)', marginTop: 2, marginBottom: 12 }}>{t.profileSub}</p>
        <div style={{ height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.2)' }}>
          <div style={{ height: '100%', width: profile ? '100%' : '65%', borderRadius: 5, background: '#F4C430' }} />
        </div>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)', marginTop: 4 }}>{profile ? '100% complete' : '65% complete'}</p>
      </div>

      <div style={{ flex: 1, padding: '16px 20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
        {inp(t.fullName, t.namePH, '👤', fullName, setFullName)}
        {inp(t.phoneNum, '9876543210', '📱', phoneGlobal, () => {})}
        {inp(t.location, 'Nagpur, Maharashtra', '📍', location, setLocation)}
        {inp(t.farmSize, t.farmPH, '📐', farmSize, setFarmSize)}

        <div>
          <label style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 8 }}>🌾 {t.mainCrops}</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Rice 🌾', 'Wheat 🌿', 'Cotton 🤍', 'Sugarcane 🎋'].map((c) => (
              <button key={c} onClick={() => setCropType(c)} style={{
                padding: '8px 12px', borderRadius: 999, fontSize: 13, fontWeight: 600,
                background: cropType === c ? '#1E6B3A' : 'white',
                color: cropType === c ? 'white' : '#1E6B3A',
                border: `1.5px solid ${cropType === c ? '#1E6B3A' : '#D0C8B8'}`,
              }}>{c}</button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[{ label: t.soilType, icon: '🌱', value: soilType, set: setSoilType, opts: ['Black / काली', 'Loamy / दोमट', 'Sandy / रेतीली'] },
            { label: t.irrigation, icon: '💧', value: irrigationType, set: setIrrigationType, opts: ['Canal / नहर', 'Drip / ड्रिप', 'Rainfed / वर्षा'] }].map((f) => (
            <div key={f.label}>
              <label style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A', display: 'block', marginBottom: 6 }}>{f.icon} {f.label}</label>
              <select value={f.value} onChange={e => f.set(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: 12, border: '1.5px solid #D0C8B8', fontSize: 13, color: '#1E6B3A', background: 'white' }}>
                {f.opts.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>
          ))}
        </div>

        <button onClick={handleSave} disabled={saveProfileMutation.isPending} style={{ width: '100%', padding: '18px 0', borderRadius: 20, fontWeight: 800, fontSize: 16, background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)', marginBottom: 8 }}>
          {saveProfileMutation.isPending ? 'Saving...' : t.saveProfile + ' →'}
        </button>
      </div>
    </div>
  );
}

// ─── SCREEN: DASHBOARD ───────────────────────────────────────────────────────

function DashboardScreen({ setScreen, lang, setLang, t, phoneGlobal }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string>; phoneGlobal: string }) {
  const { data: profile } = useGetProfile({ phone: phoneGlobal }, { query: { enabled: !!phoneGlobal } });

  const features: { img: string; key: string; descKey: string; screen: Screen; color: string; alert?: string }[] = [
    { img: '/images/pest_detection.png', key: 'f1', descKey: 'f1s', screen: 'pest', color: '#1E6B3A' },
    { img: '/images/drone_spraying.png', key: 'f2', descKey: 'f2s', screen: 'spray', color: '#0277BD' },
    { img: '/images/animal_intrusion.png', key: 'f3', descKey: 'f3s', screen: 'animal', color: '#E65100', alert: '1 Alert' },
    { img: '/images/crop_monitoring.png', key: 'f4', descKey: 'f4s', screen: 'monitor', color: '#558B2F' },
    { img: '/images/pest_insights.png', key: 'f5', descKey: 'f5s', screen: 'insights', color: '#6A1B9A', alert: 'High Risk' },
  ];

  const [weather, setWeather] = useState({ temp: 32, humidity: 68, condition: t.weatherLabel || 'Partly Cloudy', iconUrl: '⛅', locationName: profile?.location || 'Nagpur, Maharashtra' });

  useEffect(() => {
    const fetchWeather = async (lat: number, lon: number, locName?: string) => {
      try {
        const key = import.meta.env.VITE_WEATHERAPI_KEY;
        if (!key || key === 'YOUR_KEY_HERE') return;
        const query = locName || `${lat},${lon}`;
        const res = await fetch(`https://api.weatherapi.com/v1/current.json?key=${key}&q=${query}`);
        if (!res.ok) return;
        const data = await res.json();
        setWeather({
          temp: Math.round(data.current.temp_c),
          humidity: data.current.humidity,
          condition: data.current.condition.text,
          iconUrl: "https:" + data.current.condition.icon,
          locationName: locName || `${data.location.name}, ${data.location.region}`
        });
      } catch (err) {
        console.error("Failed to fetch weather", err);
      }
    };

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
        () => fetchWeather(21.1458, 79.0882, profile?.location || 'Nagpur, Maharashtra')
      );
    } else {
      fetchWeather(21.1458, 79.0882, profile?.location || 'Nagpur, Maharashtra');
    }
  }, [t.weatherLabel, profile?.location]);

  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)', padding: '40px 16px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Logo size={44} />
            <div>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.75)' }}>{t.namaste}</p>
              <p style={{ fontSize: 15, fontWeight: 700, color: 'white' }}>{profile?.fullName || 'Farmer'} 👋</p>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <LangToggle lang={lang} setLang={setLang} />
            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>👨‍🌾</div>
          </div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.15)', borderRadius: 16, padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {weather.iconUrl === '⛅' ? <span style={{ fontSize: 24 }}>⛅</span> : <img src={weather.iconUrl} alt="Weather" style={{ width: 44, height: 44 }} />}
            <div>
              <p style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{weather.temp}°C · {weather.condition}</p>
              <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>{weather.locationName}</p>
            </div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Humidity</p>
            <p style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>{weather.humidity}% 💧</p>
          </div>
        </div>
      </div>

      <div style={{ padding: '12px 16px 0' }}>
        <div style={{ background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)', borderRadius: 20, padding: '14px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 4px 16px rgba(30,107,58,0.3)' }}>
          <div>
            <p style={{ fontWeight: 700, fontSize: 15, color: 'white' }}>{t.farmHealth}</p>
            <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>{t.healthy}</p>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <span style={{ padding: '2px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: '#F4C430', color: '#0F3D1E' }}>{profile?.farmSize || 0} Acres</span>
              <span style={{ padding: '2px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: 'rgba(255,255,255,0.2)', color: 'white' }}>{profile?.cropType || 'Crop'}</span>
            </div>
          </div>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,0.2)', border: '4px solid rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
            <p style={{ fontSize: 20, fontWeight: 900, color: 'white', lineHeight: 1 }}>87</p>
            <p style={{ fontSize: 10, color: 'rgba(255,255,255,0.8)' }}>Score</p>
          </div>
        </div>
      </div>

      <div style={{ flex: 1, padding: '12px 16px 0', overflowY: 'auto' }}>
        <p style={{ fontSize: 16, fontWeight: 800, color: '#1E6B3A', marginBottom: 14 }}>{t.mainFeatures}</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, paddingBottom: 100 }}>
          {features.map((f) => (
            <button key={f.key} onClick={() => setScreen(f.screen)} style={{
              background: 'white', borderRadius: 24, padding: '16px', display: 'flex', flexDirection: 'column', 
              alignItems: 'center', justifyContent: 'center', gap: 10, position: 'relative',
              boxShadow: '0 4px 14px rgba(0,0,0,0.08)', textAlign: 'center', width: '100%', aspectRatio: '1/1',
              border: '1px solid rgba(30,107,58,0.05)',
            }}>
              {f.alert && (
                <span style={{ 
                  position: 'absolute', top: 10, right: 10, padding: '2px 8px', borderRadius: 999, 
                  fontSize: 10, fontWeight: 700, background: `${f.color}15`, color: f.color 
                }}>{f.alert}</span>
              )}
              
              <div style={{ 
                width: 72, height: 72, borderRadius: 20, background: `${f.color}10`, 
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                overflow: 'hidden'
              }}>
                {f.img.length > 2 ? (
                  <img src={f.img} alt={t[f.key]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                ) : (
                  <span style={{ fontSize: 32 }}>{f.img}</span>
                )}
              </div>
              
              <div>
                <p style={{ fontSize: 13, fontWeight: 800, color: '#0F3D1E', lineHeight: 1.2 }}>{t[f.key]}</p>
              </div>
              
              <div style={{ 
                marginTop: 'auto', width: '100%', display: 'flex', justifyContent: 'center'
              }}>
                <span style={{ 
                  fontSize: 11, fontWeight: 700, color: f.color, opacity: 0.8
                }}>{t.open.split(' ')[0]} →</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div style={{ position: 'sticky', bottom: 0 }}>
        <BottomNav active="home" setScreen={setScreen} t={t} />
      </div>
    </div>
  );
}

// ─── SCREEN: PEST DETECTION ──────────────────────────────────────────────────

function PestScreen({ setScreen, lang, setLang, t, phoneGlobal }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string>; phoneGlobal: string }) {
  const logDetectionMutation = useLogDetection();
  const [isDone, setIsDone] = useState(false);

  const handleProceedSpray = async () => {
    try {
      await logDetectionMutation.mutateAsync({
        data: {
          phone: phoneGlobal,
          pestType: 'Pink Bollworm',
          confidence: 0.94,
          infestationLevel: 65,
          recommendedAction: 'Neem Spray (Azadirachtin 1500 ppm) — 2ml/L',
          imageUrl: '/images/sample-leaf.jpg',
        }
      });
      setScreen('spray');
    } catch (err) {
      console.error("Failed to log detection", err);
    }
  };

  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.f1} color="#1E6B3A" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 80 }}>
        {/* ... (previous implementation remains visually the same, but the button now triggers handleProceedSpray) ... */}
        <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A', marginBottom: 12 }}>📖 {t.howItWorks}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {[{ n: '1', icon: '📸', label: t.pestStep1 }, { n: '2', icon: '🤖', label: t.pestStep2 }, { n: '3', icon: '💊', label: t.pestStep3 }].map((s) => (
              <div key={s.n} style={{ flex: 1, background: 'rgba(30,107,58,0.06)', borderRadius: 12, padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#1E6B3A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: 'white' }}>{s.n}</div>
                <span style={{ fontSize: 22 }}>{s.icon}</span>
                <p style={{ fontSize: 11, fontWeight: 600, color: '#0F3D1E' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[{ icon: '📷', label: t.takePhoto, color: '#1E6B3A' }, { icon: '📁', label: t.uploadPhoto, color: '#0277BD' }, { icon: '🚁', label: t.connectDrone, color: '#E65100' }].map((o) => (
            <button key={o.label} style={{ padding: '14px 4px', borderRadius: 16, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'white', border: `2px solid ${o.color}` }}>
              <span style={{ fontSize: 28 }}>{o.icon}</span>
              <span style={{ fontSize: 11, fontWeight: 700, color: o.color }}>{o.label}</span>
            </button>
          ))}
        </div>

        <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div style={{ height: 176, background: 'linear-gradient(135deg, #e8f5e9, #c8e6c9)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>🌿</div>
              <p style={{ fontSize: 13, color: '#1E6B3A', fontWeight: 500 }}>{t.sampleLabel}</p>
            </div>
            <div style={{ position: 'absolute', top: 40, left: 80, width: 48, height: 48, borderRadius: '50%', border: '2px dashed #D32F2F', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(211,47,47,0.1)', fontSize: 18 }}>🐛</div>
            <div style={{ position: 'absolute', bottom: 40, right: 56, width: 40, height: 40, borderRadius: '50%', border: '2px dashed #D32F2F', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(211,47,47,0.1)', fontSize: 16 }}>🐛</div>
            <span style={{ position: 'absolute', top: 8, right: 8, padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: '#D32F2F', color: 'white' }}>AI Scanning…</span>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <p style={{ fontWeight: 900, fontSize: 15, color: '#D32F2F' }}>⚠️ {t.detected}</p>
              <span style={{ padding: '4px 8px', borderRadius: 8, fontSize: 11, fontWeight: 700, background: 'rgba(211,47,47,0.1)', color: '#D32F2F' }}>{t.infest}</span>
            </div>
            <div style={{ height: 8, borderRadius: 4, background: '#FFCDD2', marginBottom: 12 }}>
              <div style={{ width: '65%', height: '100%', borderRadius: 4, background: 'linear-gradient(90deg, #F4C430, #D32F2F)' }} />
            </div>
            <div style={{ background: 'rgba(244,196,48,0.1)', border: '1px solid rgba(244,196,48,0.3)', borderRadius: 12, padding: '10px 12px', marginBottom: 12 }}>
              <p style={{ fontSize: 11, fontWeight: 700, color: '#8B5A2B', marginBottom: 4 }}>🌿 {t.recAction}</p>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#0F3D1E' }}>{t.neemSprayDetail}</p>
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
              <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: 11, background: 'rgba(30,107,58,0.1)', color: '#1E6B3A' }}>🎯 {t.confidence}</span>
              <span style={{ padding: '4px 10px', borderRadius: 999, fontSize: 11, background: 'rgba(2,119,189,0.1)', color: '#0277BD' }}>🌿 Cotton {t.cropSuffix || ''}</span>
            </div>
            <button onClick={handleProceedSpray} disabled={logDetectionMutation.isPending} style={{ width: '100%', padding: '16px 0', borderRadius: 18, fontWeight: 800, fontSize: 14, background: '#1E6B3A', color: 'white', boxShadow: '0 4px 16px rgba(30,107,58,0.35)' }}>
              {logDetectionMutation.isPending ? 'Logging...' : '🚁 ' + t.proceedSpray}
            </button>
          </div>
        </div>
      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── SCREEN: SPRAY ───────────────────────────────────────────────────────────

function SprayScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.f2} color="#0277BD" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 80 }}>
        <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#0277BD', marginBottom: 12 }}>📖 {t.howItWorks}</p>
          <div style={{ display: 'flex', gap: 6 }}>
            {[{ n: '1', icon: '🗺️', label: t.sprayStep1 }, { n: '2', icon: '🤖', label: t.sprayStep2 }, { n: '3', icon: '🌤️', label: t.sprayStep3 }, { n: '4', icon: '🚁', label: t.sprayStep4 }].map((s) => (
              <div key={s.n} style={{ flex: 1, background: 'rgba(2,119,189,0.06)', borderRadius: 12, padding: '8px 4px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: '#0277BD', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 900, color: 'white' }}>{s.n}</div>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <p style={{ fontSize: 10, fontWeight: 600, color: '#0F3D1E' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div style={{ height: 176, background: 'linear-gradient(135deg, #c8e6c9, #a5d6a7)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 40, marginBottom: 8 }}>🗺️</p>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A' }}>{t.fieldMap}</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 8, justifyContent: 'center' }}>
                <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: '#D32F2F', color: 'white' }}>🔴 {t.highRisk}</span>
                <span style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: '#2E8B57', color: 'white' }}>🟢 {t.healthyLabel}</span>
              </div>
            </div>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ background: 'rgba(2,119,189,0.08)', border: '1px solid #B3E5FC', borderRadius: 12, padding: 12, marginBottom: 12 }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: '#0277BD', marginBottom: 8 }}>🧪 {t.sprayPlan}</p>
              {[{ k: t.pesticide, v: t.chlorpyrifos }, { k: t.quantity, v: '2.5 ml / liter' }, { k: t.bestTime, v: t.morningTime }, { k: t.areaToSpray, v: t.acres40 }].map((r) => (
                <div key={r.k} style={{ display: 'flex', justifyContent: 'space-between', padding: '3px 0', fontSize: 12 }}>
                  <span style={{ color: '#8B5A2B' }}>{r.k}</span>
                  <span style={{ fontWeight: 700, color: '#0F3D1E' }}>{r.v}</span>
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(244,196,48,0.12)', border: '1px solid rgba(244,196,48,0.4)', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <span style={{ fontSize: 22 }}>⛅</span>
              <p style={{ fontSize: 12, color: '#8B5A2B' }}>⚠️ {t.weatherWarn}</p>
            </div>
            <button style={{ width: '100%', padding: '16px 0', borderRadius: 18, fontWeight: 800, fontSize: 15, background: '#0277BD', color: 'white', boxShadow: '0 4px 16px rgba(2,119,189,0.4)' }}>
              🚁 {t.startDrone}
            </button>
          </div>
        </div>

        <p style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A' }}>📋 {t.sprayHistory}</p>
        {[{ date: 'Mar 28', crop: 'cotton', area: '2.5 ac' }, { date: 'Mar 22', crop: 'rice', area: '1.8 ac' }].map((l) => (
          <div key={l.date} style={{ background: 'white', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 24 }}>🚁</span>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600, color: '#0F3D1E' }}>{t[l.crop] || l.crop} · {l.area}</p>
                <p style={{ fontSize: 11, color: '#8B5A2B' }}>{l.date}</p>
              </div>
            </div>
            <span style={{ padding: '2px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: 'rgba(46,139,87,0.12)', color: '#2E8B57' }}>✓ {t.done}</span>
          </div>
        ))}
      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── SCREEN: ANIMAL ──────────────────────────────────────────────────────────

function AnimalScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.f3} color="#E65100" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 80 }}>
        <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#E65100', marginBottom: 12 }}>📖 {t.howItWorks}</p>
          <div style={{ display: 'flex', gap: 8 }}>
            {[{ n: '1', icon: '🚁', label: t.animalStep1 }, { n: '2', icon: '👁️', label: t.animalStep2 }, { n: '3', icon: '🔔', label: t.animalStep3 }].map((s) => (
              <div key={s.n} style={{ flex: 1, background: 'rgba(230,81,0,0.06)', borderRadius: 12, padding: '10px 6px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, textAlign: 'center' }}>
                <div style={{ width: 26, height: 26, borderRadius: '50%', background: '#E65100', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 900, color: 'white' }}>{s.n}</div>
                <span style={{ fontSize: 22 }}>{s.icon}</span>
                <p style={{ fontSize: 11, fontWeight: 600, color: '#0F3D1E' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div style={{ height: 176, background: 'linear-gradient(135deg, #e8f5e9, #dcedc8)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 48, marginBottom: 8 }}>🐐🐐🐐</div>
              <p style={{ fontSize: 14, fontWeight: 700, color: '#E65100' }}>⚠️ {t.animalDetected}</p>
              <p style={{ fontSize: 12, color: '#8B5A2B', marginTop: 4 }}>{t.animalCount}</p>
            </div>
            <span style={{ position: 'absolute', top: 8, right: 8, padding: '4px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: '#D32F2F', color: 'white' }}>🔴 LIVE</span>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ background: 'rgba(211,47,47,0.06)', border: '1.5px solid #FFCDD2', borderRadius: 12, padding: '10px 12px', marginBottom: 12 }}>
              <p style={{ fontWeight: 700, fontSize: 14, color: '#D32F2F', marginBottom: 2 }}>🐐 {t.animalDetected}</p>
              <p style={{ fontSize: 12, color: '#8B5A2B' }}>{t.animalCount}</p>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 0 }}>
              <button style={{ padding: '14px 0', borderRadius: 14, fontWeight: 700, fontSize: 14, background: '#D32F2F', color: 'white' }}>🔔 {t.soundAlert}</button>
              <button style={{ padding: '14px 0', borderRadius: 14, fontWeight: 700, fontSize: 14, background: '#E65100', color: 'white' }}>📲 {t.callMe}</button>
            </div>
          </div>
        </div>

        <p style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A' }}>🕐 {t.recentAlerts}</p>
        {[{ a: 'goat', num: 3, loc: t.sectionB, time: '2 min ago', c: '#D32F2F' }, { a: 'cattle', num: 1, loc: t.sectionD, time: '1 hr ago', c: '#E65100' }, { a: 'wildBoar', num: 0, loc: t.sectionA, time: '3 hrs ago', c: '#D32F2F' }].map((item, i) => (
          <div key={i} style={{ background: 'white', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderLeft: `4px solid ${item.c}` }}>
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: '#0F3D1E' }}>{t[item.a] || item.a}{item.num ? ` (${item.num})` : ''}</p>
              <p style={{ fontSize: 11, color: '#8B5A2B' }}>📍 {item.loc}</p>
            </div>
            <p style={{ fontSize: 11, color: '#8B5A2B' }}>{item.time}</p>
          </div>
        ))}
      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── SCREEN: MONITOR ─────────────────────────────────────────────────────────

function MonitorScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const zones = [
    { id: 'A', label: t.sectionA, crop: 'cotton', health: 88, color: '#2E8B57', status: '🟢' },
    { id: 'B', label: t.sectionB, crop: 'cotton', health: 52, color: '#E65100', status: '🟡' },
    { id: 'C', label: t.sectionC, crop: 'rice', health: 91, color: '#1E6B3A', status: '🟢' },
    { id: 'D', label: t.sectionD, crop: 'rice', health: 35, color: '#D32F2F', status: '🔴' },
  ];
  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.f4} color="#558B2F" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 80 }}>
        <div style={{ background: 'white', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <div style={{ height: 176, background: 'linear-gradient(135deg, #e8f5e9, #a5d6a7)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', padding: 12 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, width: '100%' }}>
              {zones.map((z) => (
                <div key={z.id} style={{ background: `${z.color}22`, border: `1px solid ${z.color}44`, borderRadius: 12, padding: '10px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                  <p style={{ fontSize: 18 }}>{z.status}</p>
                  <p style={{ fontSize: 12, fontWeight: 700, color: z.color }}>{z.label}</p>
                  <p style={{ fontSize: 13, fontWeight: 900, color: z.color }}>{z.health}%</p>
                </div>
              ))}
            </div>
            <span style={{ position: 'absolute', top: 8, right: 8, padding: '4px 10px', borderRadius: 999, fontSize: 10, fontWeight: 700, background: 'rgba(0,0,0,0.55)', color: 'white' }}>📡 {t.ndviMap}</span>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 12 }}>
              {zones.map((z) => (
                <div key={z.id} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: z.color, minWidth: 88 }}>{z.label} · {t[z.crop] || z.crop}</p>
                  <div style={{ flex: 1, height: 10, borderRadius: 5, background: '#F5F0E8' }}>
                    <div style={{ width: `${z.health}%`, height: '100%', borderRadius: 5, background: z.color }} />
                  </div>
                  <p style={{ fontSize: 12, fontWeight: 900, color: z.color, minWidth: 32, textAlign: 'right' }}>{z.health}%</p>
                </div>
              ))}
            </div>
            <div style={{ background: 'rgba(211,47,47,0.06)', border: '1.5px solid #FFCDD2', borderRadius: 12, padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span style={{ fontSize: 20 }}>🚨</span>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#D32F2F' }}>{t.sectionD} {lang === 'en' ? 'needs urgent attention!' : lang === 'hi' ? 'पर तुरंत ध्यान देने की आवश्यकता है!' : 'कडे त्वरित लक्ष देण्याची गरज आहे!'}</p>
            </div>
            <button style={{ width: '100%', padding: '16px 0', borderRadius: 18, fontWeight: 800, fontSize: 15, background: '#558B2F', color: 'white', boxShadow: '0 4px 16px rgba(85,139,47,0.35)' }}>
              📡 {t.startMonitor}
            </button>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
          {[{ icon: '🌡️', label: 'Temp', val: '32°C' }, { icon: '💧', label: 'Moisture', val: '68%' }, { icon: '🌿', label: 'NDVI', val: '0.72' }].map((s) => (
            <div key={s.label} style={{ background: 'white', borderRadius: 16, padding: '12px 8px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
              <span style={{ fontSize: 24, marginBottom: 4 }}>{s.icon}</span>
              <p style={{ fontSize: 16, fontWeight: 900, color: '#1E6B3A' }}>{s.val}</p>
              <p style={{ fontSize: 11, color: '#8B5A2B' }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── SCREEN: INSIGHTS ────────────────────────────────────────────────────────

function InsightsScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const risks = [
    { pest: t.stemBorer, days: 12, risk: t.high, color: '#D32F2F', crop: t.rice, remedy: t.neemSpray },
    { pest: t.whitefly, days: 20, risk: t.medium, color: '#E65100', crop: t.cotton, remedy: t.imidacloprid },
    { pest: t.armyWorm, days: 28, risk: t.low, color: '#558B2F', crop: t.maize, remedy: t.chlorantraniliprole },
  ];
  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.f5} color="#6A1B9A" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 80 }}>
        <div style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#6A1B9A', marginBottom: 12 }}>📊 {t.insightTitle}</p>
          <div style={{ height: 120, display: 'flex', alignItems: 'flex-end', gap: 3, padding: '0 4px' }}>
            {[20, 35, 45, 60, 75, 90, 85, 70, 55, 40, 30, 20, 15, 10].map((h, i) => (
              <div key={i} style={{ flex: 1, borderRadius: '3px 3px 0 0', height: `${h}%`, background: h > 70 ? '#D32F2F' : h > 50 ? '#E65100' : h > 30 ? '#F4C430' : '#2E8B57', opacity: 0.85 }} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, color: '#8B5A2B', marginTop: 4, padding: '0 4px' }}>
            <span>{t.day1}</span><span>{t.day15}</span><span>{t.day30}</span>
          </div>
        </div>

        <p style={{ fontSize: 13, fontWeight: 700, color: '#1E6B3A' }}>🔮 {t.upcomingRisks}</p>
        {risks.map((r) => (
          <div key={r.pest} style={{ background: 'white', borderRadius: 20, padding: 16, boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: `4px solid ${r.color}` }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <div>
                <p style={{ fontWeight: 700, fontSize: 14, color: '#0F3D1E' }}>{r.pest}</p>
                <p style={{ fontSize: 12, color: '#8B5A2B' }}>🌾 {r.crop} · {t.inDays ? `${t.inDays} ` : ''}{r.days} {t.daysTxt}</p>
              </div>
              <span style={{ padding: '3px 10px', borderRadius: 999, fontSize: 11, fontWeight: 700, background: `${r.color}18`, color: r.color }}>{r.risk}</span>
            </div>
            <div style={{ height: 6, borderRadius: 3, background: '#F5F0E8', marginBottom: 8 }}>
              <div style={{ width: `${100 - r.days * 3}%`, height: '100%', borderRadius: 3, background: r.color }} />
            </div>
            <div style={{ background: `${r.color}10`, borderRadius: 10, padding: '8px 10px' }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#0F3D1E' }}>🧴 {t.useTxt} <strong>{r.remedy}</strong></p>
            </div>
          </div>
        ))}

        <button style={{ width: '100%', padding: '16px 0', borderRadius: 18, fontWeight: 800, fontSize: 15, background: '#6A1B9A', color: 'white', boxShadow: '0 4px 16px rgba(106,27,154,0.35)' }}>
          📅 {t.scheduleNow}
        </button>
      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="home" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── SCREEN: SETTINGS ────────────────────────────────────────────────────────

function SettingsScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  const [pushEnabled, setPushEnabled] = useState(true);
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [unit, setUnit] = useState('Acres');

  const text = {
    en: { account: 'Account', editProfile: 'Edit Profile', logout: 'Logout', prefs: 'Preferences', langLabel: 'Language', areaUnit: 'Area Unit', notifs: 'Notifications', push: 'Push Alerts', sms: 'SMS Alerts', about: 'About SkyFarm', ver: 'Version 1.0.0' },
    hi: { account: 'खाता', editProfile: 'प्रोफ़ाइल बदलें', logout: 'लॉग आउट', prefs: 'प्राथमिकताएं', langLabel: 'भाषा', areaUnit: 'क्षेत्र इकाई', notifs: 'सूचनाएं', push: 'पुश अलर्ट', sms: 'SMS अलर्ट', about: 'SkyFarm के बारे में', ver: 'संस्करण 1.0.0' },
    mr: { account: 'खाते', editProfile: 'प्रोफाइल संपादित करा', logout: 'लॉग आउट', prefs: 'प्राधान्ये', langLabel: 'भाषा', areaUnit: 'क्षेत्र एकम', notifs: 'सूचना', push: 'पुश अलर्ट', sms: 'SMS अलर्ट', about: 'SkyFarm बद्दल', ver: 'आवृत्ती 1.0.0' }
  }[lang];

  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.settings} color="#8B5A2B" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      
      <div style={{ flex: 1, padding: '16px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
        
        {/* Account Settings */}
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#1E6B3A', marginBottom: 12, marginLeft: 4 }}>👤 {text.account}</p>
          <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <button onClick={() => setScreen('profile')} style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F5F0E8', textAlign: 'left' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#0F3D1E' }}>{text.editProfile}</span>
              <span style={{ color: '#8B5A2B' }}>→</span>
            </button>
            <button onClick={() => setScreen('landing')} style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'left' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#D32F2F' }}>{text.logout}</span>
            </button>
          </div>
        </div>

        {/* Preferences */}
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#1E6B3A', marginBottom: 12, marginLeft: 4 }}>⚙️ {text.prefs}</p>
          <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F5F0E8' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#0F3D1E' }}>{text.langLabel}</span>
              <div style={{ background: '#F5F0E8', borderRadius: 8, padding: '4px', display: 'flex', gap: 4 }}>
                {(['en', 'hi', 'mr'] as Lang[]).map(l => (
                  <button key={l} onClick={() => setLang(l)} style={{ padding: '6px 10px', borderRadius: 6, fontSize: 12, fontWeight: 800, background: lang === l ? '#1E6B3A' : 'transparent', color: lang === l ? 'white' : '#8B5A2B', transition: 'all 0.2s' }}>
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            
            <div style={{ width: '100%', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#0F3D1E' }}>{text.areaUnit}</span>
              <select value={unit} onChange={(e) => setUnit(e.target.value)} style={{ background: '#F5F0E8', border: 'none', padding: '8px 12px', borderRadius: 8, fontSize: 14, fontWeight: 600, color: '#1E6B3A', outline: 'none' }}>
                <option>Acres</option>
                <option>Hectares</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div>
          <p style={{ fontSize: 14, fontWeight: 700, color: '#1E6B3A', marginBottom: 12, marginLeft: 4 }}>🔔 {text.notifs}</p>
          <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
            <div style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F5F0E8' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#0F3D1E' }}>{text.push}</span>
              <button onClick={() => setPushEnabled(!pushEnabled)} style={{ width: 48, height: 26, borderRadius: 13, background: pushEnabled ? '#1E6B3A' : '#D0C8B8', position: 'relative', transition: 'background 0.2s' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', position: 'absolute', top: 2, left: pushEnabled ? 24 : 2, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
              </button>
            </div>
            <div style={{ padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#0F3D1E' }}>{text.sms}</span>
              <button onClick={() => setSmsEnabled(!smsEnabled)} style={{ width: 48, height: 26, borderRadius: 13, background: smsEnabled ? '#1E6B3A' : '#D0C8B8', position: 'relative', transition: 'background 0.2s' }}>
                <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'white', position: 'absolute', top: 2, left: smsEnabled ? 24 : 2, transition: 'left 0.2s', boxShadow: '0 1px 4px rgba(0,0,0,0.2)' }} />
              </button>
            </div>
          </div>
        </div>
        
        <div style={{ textAlign: 'center', margin: '16px 0 24px' }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: '#8B5A2B' }}>{text.about}</p>
          <p style={{ fontSize: 11, color: '#A09580', marginTop: 4 }}>{text.ver}</p>
        </div>

      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="settings" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── SCREEN: HELP ────────────────────────────────────────────────────────────

function HelpScreen({ setScreen, lang, setLang, t }: { setScreen: (s: Screen) => void; lang: Lang; setLang: (l: Lang) => void; t: Record<string, string> }) {
  return (
    <div style={{ background: '#F5F0E8', minHeight: '100%', display: 'flex', flexDirection: 'column' }}>
      <FeatureHeader title={t.help} color="#8B5A2B" onBack={() => setScreen('dashboard')} lang={lang} setLang={setLang} />
      <div style={{ flex: 1, padding: '16px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ fontSize: 48, marginBottom: 16 }}>❓</p>
        <p style={{ fontSize: 18, fontWeight: 700, color: '#0F3D1E' }}>{t.help}</p>
        <p style={{ fontSize: 13, color: '#8B5A2B', marginTop: 8 }}>Support and FAQs coming soon.</p>
      </div>
      <div style={{ position: 'sticky', bottom: 0 }}><BottomNav active="help" setScreen={setScreen} t={t} /></div>
    </div>
  );
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────

export default function App() {
  const [screen, setScreen] = useState<Screen>('landing');
  const [lang, setLang] = useState<Lang>('en');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [phoneGlobal, setPhoneGlobal] = useState('');

  const t = T[lang];
  const props = { setScreen, lang, setLang, t, phoneGlobal };

  return (
    <div className="phone-container">
      {screen === 'landing'  && <LandingScreen  {...props} />}
      {screen === 'login'    && <LoginScreen    {...props} setConfirmationResult={setConfirmationResult} setPhoneGlobal={setPhoneGlobal} />}
      {screen === 'otp'      && <OtpScreen      {...props} confirmationResult={confirmationResult} phoneGlobal={phoneGlobal} />}
      {screen === 'profile'  && <ProfileScreen  {...props} />}
      {screen === 'dashboard'&& <DashboardScreen{...props} />}
      {screen === 'pest'     && <PestScreen     {...props} />}
      {screen === 'spray'    && <SprayScreen    {...props} />}
      {screen === 'animal'   && <AnimalScreen   {...props} />}
      {screen === 'monitor'  && <MonitorScreen  {...props} />}
      {screen === 'insights' && <InsightsScreen {...props} />}
      {screen === 'settings' && <SettingsScreen {...props} />}
      {screen === 'help'     && <HelpScreen     {...props} />}
    </div>
  );
}
