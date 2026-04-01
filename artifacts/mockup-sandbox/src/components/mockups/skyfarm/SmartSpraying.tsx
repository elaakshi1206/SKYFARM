import './_group.css';

const sprayLogs = [
  {date: 'Mar 28', crop: 'Cotton', area: '2.5 ac', chemical: 'Neem Spray', status: 'Done', color: '#2E8B57'},
  {date: 'Mar 22', crop: 'Rice', area: '1.8 ac', chemical: 'Chlorpyrifos', status: 'Done', color: '#2E8B57'},
  {date: 'Mar 15', crop: 'Cotton', area: '3.0 ac', chemical: 'Lambda-cyhalothrin', status: 'Done', color: '#2E8B57'},
];

export function SmartSpraying() {
  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-4 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #0277BD, #0288D1)'}}>
        <div className="flex items-center gap-3 mb-2">
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white">←</button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">Smart Precision Spraying</h1>
            <p className="text-xs sf-hindi text-white opacity-80">स्मार्ट प्रिसीजन स्प्रेइंग</p>
          </div>
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <span className="text-sm">🎙️</span>
          </button>
          <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold text-white">हि</button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="rounded-2xl p-4" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <p className="text-sm font-bold mb-2 flex items-center gap-2" style={{color: '#0277BD'}}>
            📖 How it works <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ कैसे काम करता है</span>
          </p>
          <div className="flex gap-1.5">
            {[
              {n:'1', icon:'🗺️', en:'Map your field', hi:'खेत मैप करें'},
              {n:'2', icon:'🤖', en:'AI marks zones', hi:'AI क्षेत्र चिह्नित करता है'},
              {n:'3', icon:'🌤️', en:'Weather check', hi:'मौसम जाँच'},
              {n:'4', icon:'🚁', en:'Drone sprays', hi:'ड्रोन स्प्रे'},
            ].map(s => (
              <div key={s.n} className="flex-1 flex flex-col items-center text-center gap-1 p-1.5 rounded-xl" style={{background: 'rgba(2,119,189,0.06)'}}>
                <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black text-white" style={{background: '#0277BD'}}>{s.n}</div>
                <span className="text-lg">{s.icon}</span>
                <p className="text-xs font-semibold" style={{color: '#0F3D1E'}}>{s.en}</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{s.hi}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <div className="h-48 relative" style={{background: 'linear-gradient(135deg, #c8e6c9, #a5d6a7)'}}>
            <div className="absolute inset-0">
              <svg viewBox="0 0 350 192" className="w-full h-full">
                <rect width="350" height="192" fill="#a5d6a7"/>
                <rect x="10" y="10" width="330" height="172" rx="4" fill="#81c784"/>
                <rect x="20" y="20" width="140" height="70" rx="2" fill="#66bb6a" opacity="0.7"/>
                <rect x="170" y="20" width="160" height="70" rx="2" fill="#c8e6c9" opacity="0.6"/>
                <rect x="20" y="100" width="100" height="80" rx="2" fill="#ffcc80" opacity="0.8"/>
                <rect x="130" y="100" width="200" height="80" rx="2" fill="#66bb6a" opacity="0.5"/>
                <rect x="20" y="20" width="140" height="70" rx="2" fill="none" stroke="#D32F2F" strokeWidth="2" strokeDasharray="5,3"/>
                <rect x="20" y="100" width="100" height="80" rx="2" fill="none" stroke="#E65100" strokeWidth="2" strokeDasharray="5,3"/>
                <text x="90" y="60" textAnchor="middle" fill="#D32F2F" fontSize="10" fontWeight="bold">HIGH RISK</text>
                <text x="70" y="145" textAnchor="middle" fill="#E65100" fontSize="9" fontWeight="bold">MEDIUM</text>
                <text x="250" y="60" textAnchor="middle" fill="#1E6B3A" fontSize="10" fontWeight="bold">HEALTHY ✓</text>
                <circle cx="175" cy="135" r="8" fill="#0277BD" opacity="0.8"/>
                <polygon points="175,115 179,130 175,135 171,130" fill="#F4C430"/>
              </svg>
            </div>
            <div className="absolute top-2 left-2 flex gap-2">
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: '#D32F2F', color: 'white'}}>🔴 High Risk Zone</span>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: '#E65100', color: 'white'}}>🟠 Medium Risk</span>
            </div>
            <div className="absolute bottom-2 right-2 px-2 py-1 rounded-full text-xs font-bold" style={{background: 'rgba(0,0,0,0.6)', color: 'white'}}>📡 Live Aerial View</div>
          </div>

          <div className="p-4">
            <div className="rounded-xl p-3 mb-3" style={{background: 'rgba(2,119,189,0.08)', border: '1px solid #B3E5FC'}}>
              <p className="text-sm font-bold mb-2" style={{color: '#0277BD'}}>🧪 AI Spray Plan / AI स्प्रे योजना</p>
              <div className="space-y-1.5">
                {[
                  {label: 'Pesticide', hi: 'कीटनाशक', val: 'Chlorpyrifos 20% EC', emoji: '🧴'},
                  {label: 'Quantity', hi: 'मात्रा', val: '2.5 ml per liter', emoji: '📏'},
                  {label: 'Best Time', hi: 'सबसे अच्छा समय', val: 'Early morning (6–8 AM)', emoji: '🌅'},
                  {label: 'Area to spray', hi: 'स्प्रे क्षेत्र', val: '2.3 Acres (40% of field)', emoji: '📐'},
                ].map(r => (
                  <div key={r.label} className="flex justify-between text-xs">
                    <span style={{color: '#8B5A2B'}}>{r.emoji} {r.label} / <span className="sf-hindi">{r.hi}</span></span>
                    <span className="font-bold" style={{color: '#0F3D1E'}}>{r.val}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl p-3 mb-3 flex items-center gap-3" style={{background: 'rgba(244,196,48,0.12)', border: '1px solid rgba(244,196,48,0.4)'}}>
              <span className="text-2xl">⛅</span>
              <div>
                <p className="text-sm font-bold" style={{color: '#E65100'}}>⚠️ Weather Warning / मौसम चेतावनी</p>
                <p className="text-xs" style={{color: '#8B5A2B'}}>Rain expected in 4 hours — <strong>spray now</strong> or wait 2 days</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>4 घंटे में बारिश — अभी स्प्रे करें या 2 दिन इंतजार करें</p>
              </div>
            </div>

            <button className="w-full py-4 rounded-2xl font-bold text-base flex flex-col items-center gap-0.5" style={{background: '#0277BD', color: 'white', boxShadow: '0 4px 16px rgba(2,119,189,0.4)'}}>
              <span>🚁 Start Drone Spraying</span>
              <span className="sf-hindi text-xs font-normal opacity-90">ड्रोन स्प्रे शुरू करें</span>
            </button>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold mb-2 flex items-center gap-2" style={{color: '#1E6B3A'}}>
            📋 Spray History / स्प्रे इतिहास
          </p>
          {sprayLogs.map(log => (
            <div key={log.date} className="rounded-xl p-3 mb-2 flex items-center justify-between" style={{background: 'white', boxShadow: '0 1px 6px rgba(0,0,0,0.05)'}}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg" style={{background: 'rgba(46,139,87,0.1)'}}>🚁</div>
                <div>
                  <p className="text-sm font-semibold" style={{color: '#0F3D1E'}}>{log.crop} · {log.area}</p>
                  <p className="text-xs" style={{color: '#8B5A2B'}}>{log.chemical}</p>
                </div>
              </div>
              <div className="text-right">
                <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: 'rgba(46,139,87,0.12)', color: log.color}}>✓ {log.status}</span>
                <p className="text-xs mt-0.5" style={{color: '#8B5A2B'}}>{log.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div style={{height: 70}}/>
      <div className="fixed bottom-0 flex items-center justify-around px-2 py-2 border-t" style={{background: 'white', borderColor: '#E8E0D0', width: 390, boxShadow: '0 -4px 20px rgba(0,0,0,0.08)'}}>
        {['🏠 Home', '⚙️ Features', '📋 Logs', '❓ Help', '👤 Profile'].map((item, i) => (
          <button key={item} className="flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl">
            <span className="text-lg">{item.split(' ')[0]}</span>
            <span className="text-xs" style={{color: i === 1 ? '#1E6B3A' : '#8B5A2B', fontWeight: i === 1 ? 'bold' : 'normal'}}>{item.split(' ')[1]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
