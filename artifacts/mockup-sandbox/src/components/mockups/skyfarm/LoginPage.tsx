import './_group.css';

const SkyFarmLogoSmall = () => (
  <div className="flex items-center gap-2">
    <svg viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-9 h-8">
      <rect x="13" y="10" width="14" height="8" rx="4" fill="#1E6B3A"/>
      <rect x="9" y="12" width="7" height="4" rx="2" fill="#0F3D1E"/>
      <rect x="24" y="12" width="7" height="4" rx="2" fill="#0F3D1E"/>
      <circle cx="9" cy="14" r="2.5" fill="#81D4FA"/>
      <circle cx="31" cy="14" r="2.5" fill="#81D4FA"/>
      <circle cx="17" cy="10" r="2" fill="#F4C430"/>
      <circle cx="23" cy="10" r="2" fill="#F4C430"/>
      <path d="M17 18 L15 26 M20 18 L20 26 M23 18 L25 26" stroke="#81D4FA" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M2 28 Q10 22 20 25 Q30 22 38 28" stroke="#2E8B57" strokeWidth="1.5" fill="none"/>
      <path d="M5 25 Q13 19 20 22 Q27 19 35 25" stroke="#1E6B3A" strokeWidth="1.5" fill="none"/>
      <path d="M1 8 Q3 4 1 2 Q5 5 3 9Z" fill="#2E8B57"/>
      <path d="M37 7 Q39 3 37 1 Q41 4 39 8Z" fill="#2E8B57"/>
    </svg>
    <span style={{color: '#0F3D1E', fontFamily: 'Poppins, sans-serif', fontWeight: 800, fontSize: '16px', letterSpacing: '2px'}}>SKYFARM</span>
  </div>
);

export function LoginPage() {
  return (
    <div className="sf-font flex flex-col min-h-screen" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="h-48 relative overflow-hidden rounded-b-3xl" style={{background: 'linear-gradient(135deg, #1E6B3A 0%, #2E8B57 60%, #81D4FA 100%)'}}>
        <div className="absolute inset-0 opacity-10">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="absolute" style={{
              width: 60 + Math.random() * 40, height: 60 + Math.random() * 40,
              borderRadius: '50%', background: 'white', opacity: 0.3,
              left: `${(i * 13) % 100}%`, top: `${(i * 17) % 80}%`
            }}/>
          ))}
        </div>
        <div className="relative z-10 flex items-center justify-between px-5 pt-10">
          <SkyFarmLogoSmall />
          <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
            <button className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
            <button className="px-2 py-0.5 rounded-full text-xs font-bold text-white">हिंदी</button>
          </div>
        </div>
        <div className="relative z-10 px-5 mt-4">
          <h1 className="text-2xl font-bold text-white">Welcome Back!</h1>
          <p className="text-sm text-white opacity-80 sf-hindi">वापस स्वागत है!</p>
        </div>
      </div>

      <div className="flex-1 px-5 pt-6">
        <div className="flex rounded-2xl overflow-hidden mb-6" style={{background: '#E8E0D0'}}>
          <button className="flex-1 py-3 rounded-xl text-sm font-bold flex flex-col items-center gap-0.5" style={{background: '#1E6B3A', color: 'white', margin: 3}}>
            <span>Login</span>
            <span className="text-xs sf-hindi font-normal opacity-90">लॉगिन</span>
          </button>
          <button className="flex-1 py-3 text-sm font-bold flex flex-col items-center gap-0.5" style={{color: '#8B5A2B'}}>
            <span>Sign Up</span>
            <span className="text-xs sf-hindi font-normal opacity-80">साइन अप</span>
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-sm font-semibold flex items-center gap-1 mb-1.5" style={{color: '#1E6B3A'}}>
              📱 Phone Number
              <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>मोबाइल नंबर</span>
            </label>
            <div className="flex gap-2">
              <div className="flex items-center px-3 rounded-xl border-2" style={{background: 'white', borderColor: '#2E8B57', minWidth: 70}}>
                <span className="text-sm font-bold" style={{color: '#1E6B3A'}}>🇮🇳 +91</span>
              </div>
              <input
                type="tel"
                placeholder="9876543210"
                className="flex-1 px-4 py-3.5 rounded-xl border-2 text-base font-medium outline-none"
                style={{background: 'white', borderColor: '#2E8B57', color: '#0F3D1E'}}
                readOnly
              />
            </div>
          </div>

          <div className="rounded-xl p-4 flex items-center justify-between" style={{background: 'rgba(30,107,58,0.08)', border: '1px dashed #2E8B57'}}>
            <div>
              <p className="text-sm font-semibold" style={{color: '#1E6B3A'}}>OTP Login (Recommended)</p>
              <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>OTP से लॉगिन करें (सुझाया गया)</p>
            </div>
            <div className="w-12 h-6 rounded-full flex items-center px-1" style={{background: '#1E6B3A'}}>
              <div className="w-5 h-5 rounded-full bg-white ml-auto shadow"/>
            </div>
          </div>

          <button className="w-full py-4 rounded-2xl font-bold text-lg shadow-lg flex flex-col items-center gap-0.5 active:scale-95 transition-transform" style={{background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)'}}>
            <span>Send OTP</span>
            <span className="text-xs sf-hindi font-normal opacity-90">OTP भेजें</span>
          </button>

          <div className="flex items-center gap-3 my-2">
            <div className="flex-1 h-px" style={{background: '#D0C8B8'}}/>
            <span className="text-xs font-medium" style={{color: '#8B5A2B'}}>OR / या</span>
            <div className="flex-1 h-px" style={{background: '#D0C8B8'}}/>
          </div>

          <button className="w-full py-3.5 rounded-2xl font-semibold text-sm flex items-center justify-center gap-3" style={{background: 'white', color: '#333', border: '2px solid #E8E0D0', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
            <svg viewBox="0 0 24 24" className="w-5 h-5">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <div className="text-left">
              <div className="font-bold text-sm">Continue with Google</div>
              <div className="text-xs sf-hindi" style={{color: '#666'}}>Google से लॉगिन</div>
            </div>
          </button>

          <div className="text-center mt-2">
            <button className="text-sm font-medium" style={{color: '#2E8B57'}}>
              Forgot Password? <span className="sf-hindi text-xs">पासवर्ड भूल गए?</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pb-6 text-center">
        <div className="rounded-2xl p-3 flex items-center gap-3" style={{background: 'rgba(244,196,48,0.15)', border: '1px solid rgba(244,196,48,0.4)'}}>
          <span className="text-2xl">🔒</span>
          <div className="text-left">
            <p className="text-xs font-semibold" style={{color: '#1E6B3A'}}>Your data is safe & secure</p>
            <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>आपका डेटा सुरक्षित है</p>
          </div>
        </div>
      </div>
    </div>
  );
}
