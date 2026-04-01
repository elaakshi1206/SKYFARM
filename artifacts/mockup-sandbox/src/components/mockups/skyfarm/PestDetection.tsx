import './_group.css';

export function PestDetection() {
  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-4 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)'}}>
        <div className="flex items-center gap-3 mb-2">
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center text-white">←</button>
          <div className="flex-1">
            <h1 className="text-lg font-bold text-white">AI Pest Detection</h1>
            <p className="text-xs sf-hindi text-white opacity-80">AI कीट पहचान</p>
          </div>
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <span className="text-white text-sm">🎙️</span>
          </button>
          <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
            <button className="px-1.5 py-0.5 rounded-full text-xs font-bold text-white">हि</button>
          </div>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="rounded-2xl p-4 mb-4" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <p className="text-sm font-bold mb-2 flex items-center gap-2" style={{color: '#1E6B3A'}}>
            <span>📖</span> How it works
            <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ कैसे काम करता है</span>
          </p>
          <div className="flex gap-2">
            {[
              {step: '1', icon: '📸', en: 'Take/Upload photo', hi: 'फोटो लें/अपलोड करें'},
              {step: '2', icon: '🤖', en: 'AI analyzes pests', hi: 'AI कीट विश्लेषण'},
              {step: '3', icon: '💊', en: 'Get treatment', hi: 'उपचार पाएँ'},
            ].map(s => (
              <div key={s.step} className="flex-1 flex flex-col items-center text-center gap-1 p-2 rounded-xl" style={{background: 'rgba(30,107,58,0.06)'}}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-black text-white" style={{background: '#1E6B3A'}}>{s.step}</div>
                <span className="text-xl">{s.icon}</span>
                <p className="text-xs font-semibold" style={{color: '#0F3D1E'}}>{s.en}</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{s.hi}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 mb-4">
          {[
            {icon: '📷', en: 'Take Photo', hi: 'फोटो लें', color: '#1E6B3A'},
            {icon: '📁', en: 'Upload Photo', hi: 'अपलोड करें', color: '#0277BD'},
            {icon: '🚁', en: 'Connect Drone', hi: 'ड्रोन जोड़ें', color: '#E65100'},
          ].map(opt => (
            <button key={opt.en} className="py-3 rounded-2xl flex flex-col items-center gap-1 active:scale-95 transition-transform" style={{background: 'white', border: `2px solid ${opt.color}`, boxShadow: '0 2px 8px rgba(0,0,0,0.06)'}}>
              <span className="text-2xl">{opt.icon}</span>
              <span className="text-xs font-bold" style={{color: opt.color}}>{opt.en}</span>
              <span className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>{opt.hi}</span>
            </button>
          ))}
        </div>

        <div className="rounded-2xl overflow-hidden mb-4" style={{background: 'white', boxShadow: '0 2px 12px rgba(0,0,0,0.06)'}}>
          <div className="relative">
            <div className="h-44 relative overflow-hidden" style={{background: 'linear-gradient(135deg, #e8f5e9 0%, #c8e6c9 100%)'}}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-full h-full relative">
                  <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(ellipse at 40% 60%, rgba(245,61,61,0.3) 0%, transparent 50%), radial-gradient(ellipse at 70% 30%, rgba(245,61,61,0.25) 0%, transparent 40%)', backgroundSize: 'cover'}}/>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🌿</div>
                      <p className="text-xs font-medium" style={{color: '#1E6B3A'}}>Cotton Leaf Sample</p>
                    </div>
                  </div>
                  <div className="absolute top-12 left-24 w-10 h-10 rounded-full border-2 border-red-500 border-dashed flex items-center justify-center" style={{background: 'rgba(211,47,47,0.1)'}}>
                    <span className="text-xs">🐛</span>
                  </div>
                  <div className="absolute bottom-14 right-16 w-8 h-8 rounded-full border-2 border-red-500 border-dashed flex items-center justify-center" style={{background: 'rgba(211,47,47,0.1)'}}>
                    <span className="text-xs">🐛</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold" style={{background: '#D32F2F', color: 'white'}}>
                <span>⚠️</span> AI Scanning...
              </div>
            </div>
          </div>

          <div className="p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-black text-base" style={{color: '#D32F2F'}}>Pink Bollworm Detected!</p>
                <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>गुलाबी बोलवर्म पाया गया!</p>
              </div>
              <div className="text-right">
                <div className="px-2 py-1 rounded-lg text-xs font-bold" style={{background: 'rgba(211,47,47,0.1)', color: '#D32F2F'}}>65% Infestation</div>
                <p className="text-xs sf-hindi mt-0.5" style={{color: '#8B5A2B'}}>65% संक्रमण</p>
              </div>
            </div>

            <div className="h-2 rounded-full mb-3" style={{background: '#FFCDD2'}}>
              <div className="h-full rounded-full" style={{width: '65%', background: 'linear-gradient(90deg, #F4C430, #D32F2F)'}}/>
            </div>

            <div className="rounded-xl p-3 mb-3" style={{background: 'rgba(244,196,48,0.1)', border: '1px solid rgba(244,196,48,0.3)'}}>
              <p className="text-sm font-bold mb-1" style={{color: '#8B5A2B'}}>🌿 Recommended Action / अनुशंसित कार्रवाई</p>
              <p className="text-xs" style={{color: '#0F3D1E'}}>Apply <strong>Neem-based spray</strong> (Azadirachtin 1500 ppm) — 2ml per liter</p>
              <p className="text-xs sf-hindi mt-0.5" style={{color: '#8B5A2B'}}>नीम आधारित स्प्रे लगाएं (2 मिली प्रति लीटर)</p>
            </div>

            <div className="flex items-center gap-2 text-xs mb-3">
              <div className="flex items-center gap-1 px-2 py-1 rounded-full" style={{background: 'rgba(30,107,58,0.1)'}}>
                <span>🎯</span>
                <span style={{color: '#1E6B3A'}}>Confidence: <strong>94%</strong></span>
              </div>
              <div className="flex items-center gap-1 px-2 py-1 rounded-full" style={{background: 'rgba(2,119,189,0.1)'}}>
                <span>🌿</span>
                <span style={{color: '#0277BD'}}>Cotton Crop</span>
              </div>
            </div>

            <button className="w-full py-3.5 rounded-2xl font-bold text-sm flex flex-col items-center gap-0.5" style={{background: '#1E6B3A', color: 'white', boxShadow: '0 4px 16px rgba(30,107,58,0.35)'}}>
              <span>🚁 Proceed to Spray Now</span>
              <span className="sf-hindi text-xs font-normal opacity-90">अभी स्प्रे करें</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl p-3 flex items-center gap-3" style={{background: 'rgba(2,119,189,0.08)', border: '1px dashed #81D4FA'}}>
          <span className="text-2xl">💡</span>
          <div>
            <p className="text-xs font-semibold" style={{color: '#0277BD'}}>Help / मदद</p>
            <p className="text-xs" style={{color: '#0F3D1E'}}>Not sure? Tap <strong>?</strong> on any step for Hindi guide</p>
            <p className="text-xs sf-hindi" style={{color: '#8B5A2B'}}>किसी भी कदम पर ? दबाएँ</p>
          </div>
        </div>
      </div>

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
