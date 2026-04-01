import './_group.css';

const SkyFarmLogo = () => (
  <div className="flex flex-col items-center">
    <div className="relative w-16 h-14">
      <svg viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <ellipse cx="40" cy="58" rx="32" ry="8" fill="#2E8B57" opacity="0.3"/>
        <path d="M8 52 Q20 42 40 48 Q60 42 72 52" stroke="#2E8B57" strokeWidth="2" fill="none"/>
        <path d="M15 48 Q28 38 40 44 Q52 38 65 48" stroke="#1E6B3A" strokeWidth="2.5" fill="none"/>
        <path d="M22 44 Q32 34 40 40 Q48 34 58 44" stroke="#1E6B3A" strokeWidth="2.5" fill="none"/>
        <rect x="28" y="22" width="24" height="10" rx="5" fill="#1E6B3A"/>
        <rect x="22" y="25" width="10" height="4" rx="2" fill="#0F3D1E"/>
        <rect x="48" y="25" width="10" height="4" rx="2" fill="#0F3D1E"/>
        <circle cx="22" cy="27" r="3" fill="#81D4FA"/>
        <circle cx="58" cy="27" r="3" fill="#81D4FA"/>
        <circle cx="35" cy="22" r="2.5" fill="#F4C430"/>
        <circle cx="45" cy="22" r="2.5" fill="#F4C430"/>
        <path d="M34 32 L32 40 M38 32 L37 40 M42 32 L43 40 M46 32 L48 40" stroke="#81D4FA" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M5 20 Q8 14 5 10 Q10 15 8 22Z" fill="#2E8B57"/>
        <path d="M72 18 Q76 12 74 8 Q78 14 75 20Z" fill="#2E8B57"/>
        <path d="M15 15 Q16 8 12 5 Q18 10 16 18Z" fill="#1E6B3A"/>
        <path d="M64 14 Q66 7 63 4 Q68 9 65 16Z" fill="#1E6B3A"/>
      </svg>
    </div>
    <span style={{color: '#0F3D1E', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '18px', letterSpacing: '3px'}}>SKYFARM</span>
  </div>
);

const LanguageToggle = () => (
  <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
    <button className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: '#1E6B3A', color: 'white'}}>EN</button>
    <button className="px-2 py-0.5 rounded-full text-xs font-bold text-white">हिंदी</button>
  </div>
);

export function LandingPage() {
  return (
    <div className="sf-font flex flex-col min-h-screen relative overflow-hidden" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, rgba(30,107,58,0.92) 0%, rgba(46,139,87,0.75) 40%, rgba(129,212,250,0.4) 70%, rgba(245,240,232,0.95) 100%)',
          zIndex: 1
        }}/>
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 390 844'%3E%3Crect fill='%232E8B57' width='390' height='844'/%3E%3Cellipse cx='195' cy='650' rx='250' ry='120' fill='%231E6B3A'/%3E%3Cellipse cx='195' cy='680' rx='220' ry='100' fill='%230F3D1E'/%3E%3Ccircle cx='80' cy='400' r='60' fill='%232E8B57' opacity='0.6'/%3E%3Ccircle cx='310' cy='350' r='80' fill='%231E6B3A' opacity='0.5'/%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          zIndex: 0
        }}/>
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-center justify-between px-5 pt-12 pb-4">
          <SkyFarmLogo />
          <LanguageToggle />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center mt-4">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5" style={{background: 'rgba(244,196,48,0.25)', color: '#F4C430', border: '1px solid rgba(244,196,48,0.4)'}}>
              🌾 India's #1 Smart Farming App
            </div>

            <div className="w-48 h-48 mx-auto mb-6 relative">
              <div className="absolute inset-0 rounded-full" style={{background: 'radial-gradient(circle, rgba(244,196,48,0.3) 0%, transparent 70%)'}}/>
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="110" r="70" fill="#1E6B3A" opacity="0.4"/>
                <ellipse cx="100" cy="155" rx="65" ry="20" fill="#0F3D1E" opacity="0.6"/>
                <path d="M40 140 Q70 120 100 130 Q130 120 160 140" stroke="#2E8B57" strokeWidth="3" fill="none"/>
                <path d="M50 130 Q75 110 100 120 Q125 110 150 130" stroke="#2E8B57" strokeWidth="3" fill="none"/>
                <rect x="80" y="72" width="40" height="18" rx="9" fill="#F4C430"/>
                <rect x="68" y="77" width="18" height="8" rx="4" fill="#E65100"/>
                <rect x="114" y="77" width="18" height="8" rx="4" fill="#E65100"/>
                <circle cx="68" cy="81" r="5" fill="#81D4FA"/>
                <circle cx="132" cy="81" r="5" fill="#81D4FA"/>
                <circle cx="92" cy="72" r="4" fill="white"/>
                <circle cx="108" cy="72" r="4" fill="white"/>
                <path d="M88 90 L84 110 M96 90 L95 112 M104 90 L105 112 M112 90 L116 110" stroke="#81D4FA" strokeWidth="2" strokeLinecap="round"/>
                <path d="M30 80 Q35 60 28 50 Q40 62 36 82Z" fill="#2E8B57"/>
                <path d="M165 75 Q172 55 167 45 Q176 58 170 78Z" fill="#2E8B57"/>
                <path d="M55 55 Q58 38 50 28 Q62 40 58 58Z" fill="#1E6B3A"/>
                <path d="M140 50 Q145 33 138 23 Q148 36 144 52Z" fill="#1E6B3A"/>
              </svg>
            </div>

            <h1 className="text-2xl font-bold leading-tight mb-2" style={{color: 'white', textShadow: '0 2px 8px rgba(0,0,0,0.3)'}}>
              Smart Pest Control &<br/>Precision Spraying
            </h1>
            <p className="text-sm font-semibold mb-1" style={{color: '#F5F0E8', opacity: 0.9}}>
              for Indian Farmers
            </p>
            <p className="text-base font-bold leading-tight sf-hindi" style={{color: '#F4C430'}}>
              भारतीय किसानों के लिए
            </p>
            <p className="text-sm sf-hindi" style={{color: 'rgba(245,240,232,0.85)'}}>
              स्मार्ट कीट नियंत्रण और प्रिसीजन स्प्रेइंग
            </p>
          </div>

          <div className="flex gap-3 mb-6 w-full max-w-xs">
            <button className="flex-1 py-4 rounded-2xl font-bold text-base shadow-lg flex flex-col items-center gap-0.5 active:scale-95 transition-transform" style={{background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.5)'}}>
              <span>Sign Up</span>
              <span className="text-xs sf-hindi font-normal opacity-90">साइन अप</span>
            </button>
            <button className="flex-1 py-4 rounded-2xl font-bold text-base shadow-lg flex flex-col items-center gap-0.5 active:scale-95 transition-transform" style={{background: 'white', color: '#1E6B3A', boxShadow: '0 4px 20px rgba(0,0,0,0.15)'}}>
              <span>Login</span>
              <span className="text-xs sf-hindi font-normal" style={{color: '#2E8B57'}}>लॉगिन</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs" style={{color: 'rgba(245,240,232,0.8)'}}>
            <span>✓</span>
            <span>Trusted by <strong style={{color: '#F4C430'}}>1,00,000+</strong> Farmers</span>
            <span className="sf-hindi">किसानों का भरोसा</span>
          </div>

          <div className="mt-4 flex gap-3">
            {['🌾 Rice', '🌿 Cotton', '🌽 Maize', '🌻 Mustard'].map(crop => (
              <span key={crop} className="px-2 py-1 rounded-full text-xs font-medium" style={{background: 'rgba(255,255,255,0.2)', color: 'white'}}>
                {crop}
              </span>
            ))}
          </div>
        </div>

        <div className="px-5 pb-8">
          <div className="rounded-2xl p-4 flex gap-3" style={{background: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)'}}>
            {[
              {icon: '🤖', en: 'AI Pest ID', hi: 'AI कीट पहचान'},
              {icon: '🚁', en: 'Drone Spray', hi: 'ड्रोन स्प्रे'},
              {icon: '📡', en: 'Crop Monitor', hi: 'फसल निगरानी'},
            ].map(f => (
              <div key={f.en} className="flex-1 flex flex-col items-center text-center gap-1">
                <span className="text-2xl">{f.icon}</span>
                <span className="text-xs font-bold text-white">{f.en}</span>
                <span className="text-xs sf-hindi" style={{color: 'rgba(245,240,232,0.8)'}}>{f.hi}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
