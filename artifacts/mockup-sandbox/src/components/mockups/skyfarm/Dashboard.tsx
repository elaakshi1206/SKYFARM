import './_group.css';

const features = [
  {
    icon: '🔍',
    en: 'AI Pest Detection',
    hi: 'AI कीट पहचान',
    desc: 'Identify pests instantly',
    descHi: 'तुरंत कीट पहचानें',
    color: '#1E6B3A',
    bg: 'rgba(30,107,58,0.08)',
    alert: null,
  },
  {
    icon: '🚁',
    en: 'Smart Precision Spraying',
    hi: 'स्मार्ट स्प्रेइंग',
    desc: 'AI-guided drone spray',
    descHi: 'AI ड्रोन स्प्रे',
    color: '#0277BD',
    bg: 'rgba(2,119,189,0.08)',
    alert: null,
  },
  {
    icon: '🐄',
    en: 'Animal Intrusion Detection',
    hi: 'पशु घुसपैठ पहचान',
    desc: 'Protect your crops',
    descHi: 'फसल की रक्षा करें',
    color: '#E65100',
    bg: 'rgba(230,81,0,0.08)',
    alert: '1 Alert',
  },
  {
    icon: '📡',
    en: 'Real-Time Crop Monitoring',
    hi: 'वास्तविक समय निगरानी',
    desc: 'Live health tracking',
    descHi: 'लाइव स्वास्थ्य ट्रैकिंग',
    color: '#558B2F',
    bg: 'rgba(85,139,47,0.08)',
    alert: null,
  },
  {
    icon: '📊',
    en: 'Predictive Pest Insights',
    hi: 'कीट अनुमान',
    desc: 'Forecast & prevention',
    descHi: 'पूर्वानुमान और बचाव',
    color: '#6A1B9A',
    bg: 'rgba(106,27,154,0.08)',
    alert: 'High Risk',
  },
];

export function Dashboard() {
  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-4 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #1E6B3A 0%, #2E8B57 100%)'}}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <svg viewBox="0 0 32 28" fill="none" className="w-8 h-7">
              <rect x="10" y="8" width="12" height="7" rx="3.5" fill="#F4C430"/>
              <rect x="6" y="10" width="6" height="3" rx="1.5" fill="#E65100"/>
              <rect x="20" y="10" width="6" height="3" rx="1.5" fill="#E65100"/>
              <circle cx="6" cy="11.5" r="2" fill="#81D4FA"/>
              <circle cx="26" cy="11.5" r="2" fill="#81D4FA"/>
              <path d="M4 22 Q10 18 16 20 Q22 18 28 22" stroke="white" strokeWidth="1.5" fill="none"/>
              <path d="M6 20 Q11 16 16 18 Q21 16 26 20" stroke="white" strokeWidth="1.5" fill="none"/>
            </svg>
            <div>
              <p className="text-xs text-white opacity-75">Namaste! / नमस्ते!</p>
              <p className="text-base font-bold text-white">Ramesh Kumar 👋</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
              <button className="px-1.5 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
              <button className="px-1.5 py-0.5 rounded-full text-xs font-bold text-white">हि</button>
            </div>
            <div className="w-9 h-9 rounded-full border-2 border-white border-opacity-40 flex items-center justify-center" style={{background: 'rgba(255,255,255,0.2)'}}>
              <span className="text-lg">👨‍🌾</span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl p-3 flex items-center justify-between" style={{background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(10px)'}}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">⛅</span>
            <div>
              <p className="text-white font-bold text-sm">32°C · Partly Cloudy</p>
              <p className="text-xs sf-hindi text-white opacity-80">नागपुर, महाराष्ट्र · आंशिक बादल</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-xs text-white opacity-80">Humidity · आर्द्रता</p>
            <p className="text-sm font-bold text-white">68% 💧</p>
          </div>
        </div>
      </div>

      <div className="px-4 py-3">
        <div className="rounded-2xl overflow-hidden relative" style={{background: 'linear-gradient(135deg, #1E6B3A 0%, #2E8B57 50%, #81D4FA 100%)', minHeight: 100}}>
          <div className="relative z-10 p-4 flex items-center justify-between">
            <div>
              <p className="text-white font-bold text-base">Your Farm is Healthy!</p>
              <p className="text-xs sf-hindi text-white opacity-80">आपकी फसल स्वस्थ है</p>
              <div className="flex gap-2 mt-2">
                <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>5.5 Acres</span>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white bg-opacity-20 text-white">Cotton + Rice</span>
              </div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full flex items-center justify-center border-4 border-white border-opacity-40" style={{background: 'rgba(255,255,255,0.2)'}}>
                <div className="text-center">
                  <p className="text-xl font-black text-white">87</p>
                  <p className="text-xs text-white opacity-80">Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4">
        <div className="flex items-center justify-between mb-3">
          <div>
            <p className="text-base font-bold" style={{color: '#1E6B3A'}}>Main Features</p>
            <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>मुख्य सुविधाएँ</p>
          </div>
          <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs" style={{background: 'rgba(211,47,47,0.1)', color: '#D32F2F'}}>
            <span>⚠️</span> <span className="font-bold">2 Alerts</span>
          </div>
        </div>

        <div className="space-y-3 pb-24">
          {features.map((f) => (
            <div key={f.en} className="rounded-2xl p-4 flex items-center justify-between" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl" style={{background: f.bg}}>
                  {f.icon}
                </div>
                <div>
                  <p className="text-sm font-bold" style={{color: '#0F3D1E'}}>{f.en}</p>
                  <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{f.hi}</p>
                  <p className="text-xs mt-0.5" style={{color: f.color}}>{f.desc} · <span className="sf-hindi">{f.descHi}</span></p>
                </div>
              </div>
              <div className="flex flex-col items-end gap-1">
                {f.alert && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: f.alert === 'High Risk' ? 'rgba(211,47,47,0.12)' : 'rgba(230,81,0,0.12)', color: f.alert === 'High Risk' ? '#D32F2F' : '#E65100'}}>
                    {f.alert}
                  </span>
                )}
                <button className="text-xs font-bold px-3 py-1.5 rounded-xl" style={{background: f.color, color: 'white'}}>
                  Open →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 flex items-center justify-around px-2 py-2 border-t" style={{background: 'white', borderColor: '#E8E0D0', maxWidth: 390, margin: '0 auto', boxShadow: '0 -4px 20px rgba(0,0,0,0.08)'}}>
        {[
          {icon: '🏠', en: 'Home', hi: 'होम', active: true},
          {icon: '⚙️', en: 'Features', hi: 'सुविधाएँ', active: false},
          {icon: '📋', en: 'My Logs', hi: 'मेरे लॉग', active: false},
          {icon: '❓', en: 'Help', hi: 'मदद', active: false},
          {icon: '👤', en: 'Profile', hi: 'प्रोफाइल', active: false},
        ].map(item => (
          <button key={item.en} className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl" style={{minWidth: 56, background: item.active ? 'rgba(30,107,58,0.1)' : 'transparent'}}>
            <span className="text-xl">{item.icon}</span>
            <span className="text-xs font-bold" style={{color: item.active ? '#1E6B3A' : '#8B5A2B'}}>{item.en}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
