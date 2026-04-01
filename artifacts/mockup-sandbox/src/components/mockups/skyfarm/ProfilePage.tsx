import './_group.css';
import { useState } from 'react';

const crops = ['Rice 🌾', 'Wheat 🌿', 'Cotton 🤍', 'Sugarcane 🎋', 'Maize 🌽', 'Pulses 🫘', 'Vegetables 🥬', 'Mustard 🌻'];
const pests = ['Pink Bollworm', 'Stem Borer', 'Whitefly', 'Aphids', 'Army Worm', 'Thrips'];

export function ProfilePage() {
  const [selectedCrops, setSelectedCrops] = useState(['Rice 🌾', 'Cotton 🤍']);
  const [selectedPests, setSelectedPests] = useState(['Pink Bollworm', 'Aphids']);
  const [hasDrone, setHasDrone] = useState(false);
  const progress = 65;

  return (
    <div className="sf-font flex flex-col" style={{background: '#F5F0E8', width: 390, minHeight: 844}}>
      <div className="px-5 pt-10 pb-4" style={{background: 'linear-gradient(135deg, #1E6B3A, #2E8B57)'}}>
        <div className="flex items-center justify-between mb-4">
          <button className="w-8 h-8 rounded-full bg-white bg-opacity-20 flex items-center justify-center">
            <span className="text-white text-lg">←</span>
          </button>
          <div className="flex items-center bg-white bg-opacity-20 rounded-full px-1 py-1 gap-1">
            <button className="px-2 py-0.5 rounded-full text-xs font-bold" style={{background: '#F4C430', color: '#0F3D1E'}}>EN</button>
            <button className="px-2 py-0.5 rounded-full text-xs font-bold text-white">हिंदी</button>
          </div>
        </div>
        <h1 className="text-xl font-bold text-white mb-0.5">Complete Your Farmer Profile</h1>
        <p className="text-sm text-white opacity-80 sf-hindi">अपनी किसान प्रोफाइल पूरी करें</p>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-white opacity-80 mb-1">
            <span>Profile completion / प्रोफाइल पूर्णता</span>
            <span className="font-bold">{progress}%</span>
          </div>
          <div className="h-2.5 rounded-full bg-white bg-opacity-20">
            <div className="h-full rounded-full transition-all" style={{width: `${progress}%`, background: '#F4C430'}}/>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 py-4 overflow-y-auto space-y-4">
        {[
          {label: 'Full Name', hindi: 'पूरा नाम', placeholder: 'Ramesh Kumar', icon: '👤'},
          {label: 'Phone Number', hindi: 'मोबाइल नंबर', placeholder: '+91 9876543210', icon: '📱'},
        ].map(field => (
          <div key={field.label}>
            <label className="text-sm font-semibold flex items-center gap-1.5 mb-1.5" style={{color: '#1E6B3A'}}>
              <span>{field.icon}</span>
              <span>{field.label}</span>
              <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ {field.hindi}</span>
              <span className="ml-auto w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer" style={{background: '#E8E0D0', color: '#8B5A2B'}}>?</span>
            </label>
            <input className="w-full px-4 py-3.5 rounded-xl border-2 text-base outline-none" style={{background: 'white', borderColor: '#2E8B57', color: '#0F3D1E'}} placeholder={field.placeholder} readOnly/>
          </div>
        ))}

        <div>
          <label className="text-sm font-semibold flex items-center gap-1.5 mb-1.5" style={{color: '#1E6B3A'}}>
            <span>📍</span> Location <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ स्थान</span>
            <span className="ml-auto w-5 h-5 rounded-full flex items-center justify-center text-xs cursor-pointer" style={{background: '#E8E0D0', color: '#8B5A2B'}}>?</span>
          </label>
          <div className="space-y-2">
            {[
              {label: 'Village / गाँव', val: 'Raipur'},
              {label: 'District / जिला', val: 'Nagpur'},
            ].map(f => (
              <input key={f.label} className="w-full px-4 py-3 rounded-xl border-2 text-sm outline-none" style={{background: 'white', borderColor: '#D0C8B8', color: '#0F3D1E'}} placeholder={f.label} defaultValue={f.val} readOnly/>
            ))}
            <select className="w-full px-4 py-3 rounded-xl border-2 text-sm" style={{background: 'white', borderColor: '#2E8B57', color: '#1E6B3A'}}>
              <option>Maharashtra / महाराष्ट्र</option>
              <option>Punjab / पंजाब</option>
              <option>Uttar Pradesh / उत्तर प्रदेश</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold flex items-center gap-1.5 mb-1.5" style={{color: '#1E6B3A'}}>
            📐 Farm Size (Acres) <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ खेत का आकार</span>
          </label>
          <input className="w-full px-4 py-3.5 rounded-xl border-2 text-base outline-none" style={{background: 'white', borderColor: '#2E8B57', color: '#0F3D1E'}} placeholder="e.g. 5.5" defaultValue="5.5" readOnly/>
        </div>

        <div>
          <label className="text-sm font-semibold flex items-center gap-1.5 mb-2" style={{color: '#1E6B3A'}}>
            🌾 Main Crops <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ मुख्य फसलें</span>
            <span className="ml-auto w-5 h-5 rounded-full flex items-center justify-center text-xs cursor-pointer" style={{background: '#E8E0D0', color: '#8B5A2B'}}>?</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {crops.map(crop => (
              <button
                key={crop}
                onClick={() => setSelectedCrops(prev => prev.includes(crop) ? prev.filter(c => c !== crop) : [...prev, crop])}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={{
                  background: selectedCrops.includes(crop) ? '#1E6B3A' : 'white',
                  color: selectedCrops.includes(crop) ? 'white' : '#1E6B3A',
                  border: `1.5px solid ${selectedCrops.includes(crop) ? '#1E6B3A' : '#D0C8B8'}`
                }}
              >{crop}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-sm font-semibold block mb-1.5" style={{color: '#1E6B3A'}}>🌱 Soil Type / मिट्टी</label>
            <select className="w-full px-3 py-2.5 rounded-xl border-2 text-sm" style={{background: 'white', borderColor: '#D0C8B8', color: '#1E6B3A'}}>
              <option>Black / काली</option>
              <option>Loamy / दोमट</option>
              <option>Sandy / रेतीली</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-semibold block mb-1.5" style={{color: '#1E6B3A'}}>💧 Irrigation / सिंचाई</label>
            <select className="w-full px-3 py-2.5 rounded-xl border-2 text-sm" style={{background: 'white', borderColor: '#D0C8B8', color: '#1E6B3A'}}>
              <option>Canal / नहर</option>
              <option>Drip / ड्रिप</option>
              <option>Rainfed / वर्षा</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold flex items-center gap-1.5 mb-2" style={{color: '#1E6B3A'}}>
            🦟 Previous Pest Problems <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ पिछले कीट समस्याएँ</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {pests.map(pest => (
              <button
                key={pest}
                onClick={() => setSelectedPests(prev => prev.includes(pest) ? prev.filter(p => p !== pest) : [...prev, pest])}
                className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
                style={{
                  background: selectedPests.includes(pest) ? '#D32F2F' : 'white',
                  color: selectedPests.includes(pest) ? 'white' : '#D32F2F',
                  border: `1.5px solid ${selectedPests.includes(pest) ? '#D32F2F' : '#FFCDD2'}`
                }}
              >{pest}</button>
            ))}
          </div>
        </div>

        <div>
          <label className="text-sm font-semibold flex items-center gap-1.5 mb-2" style={{color: '#1E6B3A'}}>
            🚁 Do you have a Drone? <span className="sf-hindi text-xs font-normal" style={{color: '#8B5A2B'}}>/ क्या आपके पास ड्रोन है?</span>
          </label>
          <div className="flex gap-3">
            {[true, false].map(val => (
              <button
                key={String(val)}
                onClick={() => setHasDrone(val)}
                className="flex-1 py-3 rounded-xl font-bold text-sm transition-all"
                style={{
                  background: hasDrone === val ? '#1E6B3A' : 'white',
                  color: hasDrone === val ? 'white' : '#1E6B3A',
                  border: `2px solid ${hasDrone === val ? '#1E6B3A' : '#D0C8B8'}`
                }}
              >
                {val ? '✅ Yes / हाँ' : '❌ No / नहीं'}
              </button>
            ))}
          </div>
        </div>

        <button className="w-full py-4 rounded-2xl font-bold text-base shadow-lg flex flex-col items-center gap-0.5 mb-4" style={{background: '#1E6B3A', color: 'white', boxShadow: '0 4px 20px rgba(30,107,58,0.4)'}}>
          <span>Save Profile & Continue →</span>
          <span className="text-xs sf-hindi font-normal opacity-90">प्रोफाइल सहेजें और जारी रखें</span>
        </button>
      </div>
    </div>
  );
}
