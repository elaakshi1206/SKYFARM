import './_group.css';

const SkyFarmLogo = () => (
  <img src="/__mockup/images/skyfarm-logo.png" alt="SkyFarm Logo" style={{width: 72, height: 72, objectFit: 'contain'}} />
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
          <div/>
          <LanguageToggle />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center mt-4">
          <div className="mb-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-5" style={{background: 'rgba(244,196,48,0.25)', color: '#F4C430', border: '1px solid rgba(244,196,48,0.4)'}}>
              🌾 India's #1 Smart Farming App
            </div>

            <div className="flex justify-center mb-6">
              <div className="rounded-3xl p-3" style={{background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)'}}>
                <img src="/__mockup/images/skyfarm-logo.png" alt="SkyFarm Logo" style={{width: 180, height: 180, objectFit: 'contain'}} />
              </div>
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

        </div>
      </div>
    </div>
  );
}
