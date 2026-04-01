import './_group.css';

const zones = [
  {id: 'A', name: 'Section A', crop: 'Cotton', health: 88, status: 'Healthy', color: '#2E8B57', bg: '#E8F5E9'},
  {id: 'B', name: 'Section B', crop: 'Cotton', health: 52, status: 'At Risk', color: '#E65100', bg: '#FFF3E0'},
  {id: 'C', name: 'Section C', crop: 'Rice', health: 91, status: 'Excellent', color: '#1E6B3A', bg: '#E8F5E9'},
  {id: 'D', name: 'Section D', crop: 'Rice', health: 35, status: 'Critical!', color: '#D32F2F', bg: '#FFEBEE'},
];

export function CropMonitoring() {
  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-4 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #558B2F, #7CB342)'}}>
        <div className="flex items-center gap-3 mb-2">
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white">←</button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">Real-Time Crop Monitoring</h1>
            <p className="text-xs sf-hindi text-white opacity-80">वास्तविक समय फसल निगरानी</p>
          </div>
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-sm">🎙️</button>
          <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold text-white">हि</button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="rounded-2xl overflow-hidden" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <div className="h-48 relative">
            <svg viewBox="0 0 350 192" className="w-full h-full">
              <defs>
                <linearGradient id="healthGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#66bb6a"/>
                  <stop offset="100%" stopColor="#43a047"/>
                </linearGradient>
              </defs>
              <rect width="350" height="192" fill="#e8f5e9"/>
              <rect x="5" y="5" width="165" height="90" rx="4" fill="#a5d6a7"/>
              <rect x="180" y="5" width="165" height="90" rx="4" fill="#ffcc80"/>
              <rect x="5" y="102" width="165" height="85" rx="4" fill="#c8e6c9"/>
              <rect x="180" y="102" width="165" height="85" rx="4" fill="#ef9a9a"/>

              <text x="87" y="45" textAnchor="middle" fill="#1E6B3A" fontSize="10" fontWeight="bold">Section A</text>
              <text x="87" y="58" textAnchor="middle" fill="#2E8B57" fontSize="9">Cotton · Health: 88%</text>
              <text x="87" y="72" textAnchor="middle" fill="#1E6B3A" fontSize="16">🟢</text>

              <text x="262" y="45" textAnchor="middle" fill="#E65100" fontSize="10" fontWeight="bold">Section B ⚠️</text>
              <text x="262" y="58" textAnchor="middle" fill="#E65100" fontSize="9">Cotton · Health: 52%</text>
              <text x="262" y="72" textAnchor="middle" fill="#E65100" fontSize="16">🟡</text>

              <text x="87" y="142" textAnchor="middle" fill="#1E6B3A" fontSize="10" fontWeight="bold">Section C</text>
              <text x="87" y="155" textAnchor="middle" fill="#2E8B57" fontSize="9">Rice · Health: 91%</text>
              <text x="87" y="169" textAnchor="middle" fill="#1E6B3A" fontSize="16">🟢</text>

              <text x="262" y="142" textAnchor="middle" fill="#D32F2F" fontSize="10" fontWeight="bold">Section D 🚨</text>
              <text x="262" y="155" textAnchor="middle" fill="#D32F2F" fontSize="9">Rice · Health: 35%</text>
              <text x="262" y="169" textAnchor="middle" fill="#D32F2F" fontSize="16">🔴</text>

              <circle cx="310" cy="15" r="10" fill="#0277BD" opacity="0.9"/>
              <text x="310" y="19" textAnchor="middle" fill="white" fontSize="12">🚁</text>
            </svg>
            <div className="absolute top-2 left-2 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{background: 'rgba(0,0,0,0.6)', color: 'white'}}>
              📡 NDVI Health Map · लाइव
            </div>
          </div>

          <div className="p-4">
            <div className="flex gap-3 mb-3">
              {[
                {color: '#2E8B57', label: 'Healthy / स्वस्थ'},
                {color: '#F4C430', label: 'At Risk / खतरे में'},
                {color: '#D32F2F', label: 'Critical / गंभीर'},
              ].map(l => (
                <div key={l.label} className="flex items-center gap-1 text-xs">
                  <div className="w-3 h-3 rounded-full" style={{background: l.color}}/>
                  <span className="sf-hindi" style={{color: '#0F3D1E', fontSize: '10px'}}>{l.label}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 mb-3">
              {zones.map(zone => (
                <div key={zone.id} className="rounded-xl p-3" style={{background: zone.bg, border: `1.5px solid ${zone.color}22`}}>
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-xs font-bold" style={{color: zone.color}}>{zone.name}</p>
                    <span className="px-1.5 py-0.5 rounded-full text-xs font-bold" style={{background: zone.color, color: 'white', fontSize: 9}}>{zone.status}</span>
                  </div>
                  <p className="text-xs" style={{color: '#8B5A2B'}}>{zone.crop}</p>
                  <div className="mt-1.5 h-2 rounded-full" style={{background: 'rgba(0,0,0,0.1)'}}>
                    <div className="h-full rounded-full" style={{width: `${zone.health}%`, background: zone.color}}/>
                  </div>
                  <p className="text-xs font-black mt-0.5" style={{color: zone.color}}>{zone.health}% Health</p>
                </div>
              ))}
            </div>
            <div className="rounded-xl p-3 mb-3 flex items-center gap-3" style={{background: 'rgba(211,47,47,0.06)', border: '1.5px solid #FFCDD2'}}>
              <span className="text-2xl">🚨</span>
              <div>
                <p className="text-sm font-bold" style={{color: '#D32F2F'}}>Section D needs urgent attention!</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>सेक्शन D को तत्काल ध्यान चाहिए!</p>
                <p className="text-xs" style={{color: '#8B5A2B'}}>Rice health critically low — possible pest damage</p>
              </div>
            </div>
            <button className="w-full py-3.5 rounded-2xl font-bold text-sm flex flex-col items-center gap-0.5" style={{background: '#558B2F', color: 'white', boxShadow: '0 4px 16px rgba(85,139,47,0.35)'}}>
              <span>📡 Start Live Monitoring</span>
              <span className="sf-hindi text-xs font-normal opacity-90">लाइव निगरानी शुरू करें</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            {icon: '🌡️', label: 'Temperature', val: '32°C', sub: 'तापमान'},
            {icon: '💧', label: 'Moisture', val: '68%', sub: 'नमी'},
            {icon: '🌿', label: 'NDVI Score', val: '0.72', sub: 'NDVI'},
          ].map(stat => (
            <div key={stat.label} className="rounded-2xl p-3 flex flex-col items-center text-center" style={{background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)'}}>
              <span className="text-2xl mb-1">{stat.icon}</span>
              <p className="text-base font-black" style={{color: '#1E6B3A'}}>{stat.val}</p>
              <p className="text-xs font-medium" style={{color: '#0F3D1E'}}>{stat.label}</p>
              <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{stat.sub}</p>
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
