import './_group.css';

const alerts = [
  {time: '2 min ago', animal: 'Goat (3 animals)', location: 'Section B – North', img: '🐐', severity: 'high', action: 'Sound alert sent'},
  {time: '1 hour ago', animal: 'Stray cattle (1)', location: 'Section D – East', img: '🐄', severity: 'medium', action: 'Alert sent'},
  {time: '3 hrs ago', animal: 'Wild boar', location: 'Section A – South', img: '🐗', severity: 'high', action: 'Resolved'},
];

export function AnimalDetection() {
  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-4 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #E65100, #F57C00)'}}>
        <div className="flex items-center gap-3 mb-2">
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white">←</button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">Animal Intrusion Detection</h1>
            <p className="text-xs sf-hindi text-white opacity-80">पशु घुसपैठ पहचान</p>
          </div>
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-sm">🎙️</button>
          <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold text-white">हि</button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="rounded-2xl p-4" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <p className="text-sm font-bold mb-2 flex items-center gap-2" style={{color: '#E65100'}}>
            📖 How it works <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ कैसे काम करता है</span>
          </p>
          <div className="flex gap-2">
            {[
              {n:'1', icon:'🚁', en:'Drone patrols', hi:'ड्रोन गश्त'},
              {n:'2', icon:'👁️', en:'Camera detects', hi:'कैमरा पहचान'},
              {n:'3', icon:'🔔', en:'Instant alert', hi:'तुरंत अलर्ट'},
            ].map(s => (
              <div key={s.n} className="flex-1 flex flex-col items-center text-center gap-1 p-2 rounded-xl" style={{background: 'rgba(230,81,0,0.06)'}}>
                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black text-white" style={{background: '#E65100'}}>{s.n}</div>
                <span className="text-xl">{s.icon}</span>
                <p className="text-xs font-semibold" style={{color: '#0F3D1E'}}>{s.en}</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{s.hi}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <div className="h-44 relative" style={{background: 'linear-gradient(135deg, #e8f5e9, #dcedc8)'}}>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg viewBox="0 0 350 176" className="w-full h-full">
                <rect width="350" height="176" fill="#a5d6a7"/>
                <rect x="10" y="10" width="330" height="156" rx="4" fill="#81c784" opacity="0.7"/>
                <rect x="20" y="120" width="310" height="36" rx="2" fill="#558b2f" opacity="0.8"/>
                <text x="175" y="143" textAnchor="middle" fill="#a5d6a7" fontSize="10">Wheat Field</text>
                <rect x="100" y="60" width="150" height="50" rx="3" fill="#E65100" opacity="0.15" stroke="#E65100" strokeWidth="2" strokeDasharray="6,3"/>
                <text x="175" y="72" textAnchor="middle" fill="#E65100" fontSize="9" fontWeight="bold">⚠️ INTRUSION DETECTED</text>
                <text x="145" y="92" textAnchor="middle" fill="#E65100" fontSize="22">🐐</text>
                <text x="175" y="92" textAnchor="middle" fill="#E65100" fontSize="22">🐐</text>
                <text x="205" y="92" textAnchor="middle" fill="#E65100" fontSize="22">🐐</text>
                <text x="175" y="108" textAnchor="middle" fill="#E65100" fontSize="9">Section B · North Zone</text>
                <circle cx="40" cy="30" r="12" fill="#0277BD" opacity="0.8"/>
                <text x="40" y="34" textAnchor="middle" fill="white" fontSize="14">🚁</text>
              </svg>
            </div>
            <div className="absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-bold animate-pulse" style={{background: '#D32F2F', color: 'white'}}>
              🔴 LIVE · जीवित
            </div>
          </div>

          <div className="p-4">
            <div className="rounded-xl p-3 mb-3" style={{background: 'rgba(211,47,47,0.06)', border: '1.5px solid #FFCDD2'}}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-black text-base" style={{color: '#D32F2F'}}>🐐 Goat detected in Section B!</p>
                  <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>सेक्शन B में बकरियाँ पाई गईं!</p>
                </div>
                <span className="px-2 py-1 rounded-full text-xs font-bold" style={{background: '#D32F2F', color: 'white'}}>ALERT</span>
              </div>
              <div className="flex gap-3 text-xs">
                {[
                  {label: 'Animals', val: '3 Goats'},
                  {label: 'Location', val: 'North – Section B'},
                  {label: 'Time', val: '2 min ago'},
                ].map(d => (
                  <div key={d.label}>
                    <p style={{color: '#8B5A2B'}}>{d.label}</p>
                    <p className="font-bold" style={{color: '#0F3D1E'}}>{d.val}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 mb-3">
              <button className="py-3 rounded-xl font-bold text-sm flex flex-col items-center gap-0.5" style={{background: '#D32F2F', color: 'white'}}>
                <span>🔔 Sound Alert</span>
                <span className="text-xs sf-hindi font-normal opacity-90">ध्वनि अलर्ट</span>
              </button>
              <button className="py-3 rounded-xl font-bold text-sm flex flex-col items-center gap-0.5" style={{background: '#E65100', color: 'white'}}>
                <span>📲 Call Me</span>
                <span className="text-xs sf-hindi font-normal opacity-90">मुझे कॉल करें</span>
              </button>
            </div>

            <div className="rounded-xl p-3" style={{background: 'rgba(244,196,48,0.12)', border: '1px solid rgba(244,196,48,0.3)'}}>
              <p className="text-xs font-bold mb-1" style={{color: '#8B5A2B'}}>💡 Tip: Set up automatic siren / स्वचालित सायरन सेट करें</p>
              <div className="flex items-center justify-between">
                <p className="text-xs" style={{color: '#0F3D1E'}}>Auto-sound when animal detected</p>
                <div className="w-10 h-5 rounded-full flex items-center px-0.5" style={{background: '#1E6B3A'}}>
                  <div className="w-4 h-4 rounded-full bg-white ml-auto shadow"/>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold mb-2 flex items-center gap-2" style={{color: '#1E6B3A'}}>
            🕐 Recent Alerts / हाल के अलर्ट
          </p>
          {alerts.map((alert, i) => (
            <div key={i} className="rounded-xl p-3 mb-2 flex items-center justify-between" style={{background: 'white', boxShadow: '0 1px 6px rgba(0,0,0,0.05)', borderLeft: `4px solid ${alert.severity === 'high' ? '#D32F2F' : '#E65100'}`}}>
              <div className="flex items-center gap-3">
                <span className="text-2xl">{alert.img}</span>
                <div>
                  <p className="text-sm font-semibold" style={{color: '#0F3D1E'}}>{alert.animal}</p>
                  <p className="text-xs" style={{color: '#8B5A2B'}}>📍 {alert.location}</p>
                  <p className="text-xs font-medium" style={{color: alert.action === 'Resolved' ? '#1E6B3A' : '#E65100'}}>{alert.action}</p>
                </div>
              </div>
              <p className="text-xs" style={{color: '#8B5A2B'}}>{alert.time}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={{height: 70}}/>
      <div className="fixed bottom-0 flex items-center justify-around px-2 py-2 border-t" style={{background: 'white', borderColor: '#E8E0D0', width: 390, boxShadow: '0 -4px 20px rgba(0,0,0,0.08)'}}>
        {['🏠 Home', '⚙️ Features', '📋 Logs', '❓ Help', '👤 Profile'].map((item, i) => (
          <button key={item} className="flex flex-col items-center gap-0.5 px-2 py-1">
            <span className="text-lg">{item.split(' ')[0]}</span>
            <span className="text-xs" style={{color: i === 1 ? '#1E6B3A' : '#8B5A2B'}}>{item.split(' ')[1]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
