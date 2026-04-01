import './_group.css';

const predictions = [
  {
    pest: 'Stem Borer',
    pestHi: 'तना छेदक',
    daysLeft: 12,
    risk: 'HIGH',
    riskColor: '#D32F2F',
    riskBg: '#FFEBEE',
    crop: 'Rice',
    remedy: 'Neem-based spray',
    remedyHi: 'नीम आधारित स्प्रे',
    qty: '2ml / liter',
  },
  {
    pest: 'Whitefly',
    pestHi: 'सफेद मक्खी',
    daysLeft: 20,
    risk: 'MEDIUM',
    riskColor: '#E65100',
    riskBg: '#FFF3E0',
    crop: 'Cotton',
    remedy: 'Imidacloprid 70% WS',
    remedyHi: 'इमिडाक्लोप्रिड',
    qty: '3g / liter',
  },
  {
    pest: 'Army Worm',
    pestHi: 'सेना कीड़ा',
    daysLeft: 28,
    risk: 'LOW',
    riskColor: '#558B2F',
    riskBg: '#E8F5E9',
    crop: 'Maize',
    remedy: 'Chlorantraniliprole',
    remedyHi: 'क्लोरान्ट्रानिलिप्रोल',
    qty: '0.4ml / liter',
  },
];

export function PestInsights() {
  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-4 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #6A1B9A, #8E24AA)'}}>
        <div className="flex items-center gap-3 mb-2">
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white">←</button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">Predictive Pest Insights</h1>
            <p className="text-xs sf-hindi text-white opacity-80">भविष्यवाणी कीट अंतर्दृष्टि</p>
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
          <p className="text-sm font-bold mb-1" style={{color: '#6A1B9A'}}>📊 Next 30 Days Pest Risk Forecast</p>
          <p className="text-xs sf-hindi mb-3" style={{color: '#8B5A2B'}}>अगले 30 दिनों का कीट जोखिम पूर्वानुमान</p>

          <div className="relative h-44">
            <svg viewBox="0 0 340 160" className="w-full h-full">
              <defs>
                <linearGradient id="riskGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#D32F2F" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#D32F2F" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="safeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#2E8B57" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#2E8B57" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <line x1="30" y1="10" x2="30" y2="140" stroke="#E0D8C8" strokeWidth="1"/>
              <line x1="30" y1="140" x2="335" y2="140" stroke="#E0D8C8" strokeWidth="1"/>
              {[0, 25, 50, 75, 100].map((v, i) => (
                <g key={v}>
                  <line x1="30" y1={140 - i*26} x2="335" y2={140 - i*26} stroke="#F0EBE0" strokeWidth="0.5"/>
                  <text x="25" y={144 - i*26} textAnchor="end" fill="#8B5A2B" fontSize="7">{v}%</text>
                </g>
              ))}
              <path d="M30,110 L60,100 L90,95 L120,80 L150,55 L180,40 L200,38 L220,50 L250,70 L280,90 L310,95 L335,92" fill="none" stroke="#D32F2F" strokeWidth="2"/>
              <path d="M30,110 L60,100 L90,95 L120,80 L150,55 L180,40 L200,38 L220,50 L250,70 L280,90 L310,95 L335,92 L335,140 L30,140Z" fill="url(#riskGrad)"/>
              <line x1="200" y1="10" x2="200" y2="140" stroke="#D32F2F" strokeWidth="1.5" strokeDasharray="4,3"/>
              <text x="200" y="8" textAnchor="middle" fill="#D32F2F" fontSize="7" fontWeight="bold">Peak Risk →</text>
              {[30, 90, 150, 200, 250, 310].map((x, i) => (
                <text key={x} x={x} y="152" textAnchor="middle" fill="#8B5A2B" fontSize="7">{[1,7,14,20,25,30][i]}d</text>
              ))}
              <circle cx="200" cy="38" r="5" fill="#D32F2F" stroke="white" strokeWidth="1.5"/>
            </svg>
          </div>

          <div className="flex items-center gap-4 mt-1">
            {[
              {color: '#D32F2F', label: 'High Risk / उच्च जोखिम'},
              {color: '#E65100', label: 'Medium / मध्यम'},
              {color: '#2E8B57', label: 'Low / कम'},
            ].map(l => (
              <div key={l.label} className="flex items-center gap-1.5 text-xs">
                <div className="w-2.5 h-2.5 rounded-full" style={{background: l.color}}/>
                <span className="sf-hindi" style={{color: '#0F3D1E', fontSize: 9}}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-bold mb-2 flex items-center gap-2" style={{color: '#1E6B3A'}}>
            🔮 Upcoming Risks & Prevention
            <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ आगामी जोखिम और बचाव</span>
          </p>
          {predictions.map((p, i) => (
            <div key={i} className="rounded-2xl p-4 mb-3" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)', borderLeft: `4px solid ${p.riskColor}`}}>
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-bold text-sm" style={{color: '#0F3D1E'}}>{p.pest}</p>
                  <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{p.pestHi}</p>
                </div>
                <div className="text-right">
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: p.riskBg, color: p.riskColor}}>{p.risk}</span>
                  <p className="text-xs mt-0.5" style={{color: '#8B5A2B'}}>in {p.daysLeft} days</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs mb-2">
                <span className="px-2 py-0.5 rounded-full font-medium" style={{background: 'rgba(30,107,58,0.1)', color: '#1E6B3A'}}>🌾 {p.crop}</span>
              </div>

              <div className="h-1.5 rounded-full mb-2" style={{background: '#F5F0E8'}}>
                <div className="h-full rounded-full transition-all" style={{width: `${100 - p.daysLeft * 3}%`, background: `linear-gradient(90deg, ${p.riskColor}88, ${p.riskColor})`}}/>
              </div>

              <div className="rounded-xl p-2.5" style={{background: p.riskBg}}>
                <p className="text-xs font-bold mb-0.5" style={{color: '#8B5A2B'}}>
                  🧴 Preventive Action / निवारक कार्रवाई
                </p>
                <p className="text-xs font-semibold" style={{color: '#0F3D1E'}}>Use <strong>{p.remedy}</strong> — {p.qty}</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{p.remedyHi} का उपयोग करें</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-2xl p-4" style={{background: 'rgba(106,27,154,0.06)', border: '1px solid rgba(106,27,154,0.2)'}}>
          <p className="text-sm font-bold mb-1" style={{color: '#6A1B9A'}}>🤖 AI-Powered Prediction</p>
          <p className="text-xs sf-hindi mb-2" style={{color: '#8B5A2B'}}>AI-संचालित भविष्यवाणी</p>
          <p className="text-xs" style={{color: '#0F3D1E'}}>Based on your <strong>crop profile</strong>, <strong>local weather</strong>, and <strong>historical pest patterns</strong> in Nagpur region</p>
          <p className="text-xs sf-hindi mt-1" style={{color: '#8B5A2B'}}>आपकी फसल प्रोफाइल, स्थानीय मौसम और ऐतिहासिक कीट पैटर्न के आधार पर</p>
        </div>

        <button className="w-full py-4 rounded-2xl font-bold text-sm flex flex-col items-center gap-0.5" style={{background: '#6A1B9A', color: 'white', boxShadow: '0 4px 16px rgba(106,27,154,0.35)'}}>
          <span>📅 Schedule Prevention Now</span>
          <span className="sf-hindi text-xs font-normal opacity-90">अभी बचाव शेड्यूल करें</span>
        </button>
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
