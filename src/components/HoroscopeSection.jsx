import React, { useState } from 'react';
import { Moon, Star, Sun, Compass, Clock, MapPin, Sparkles, RotateCw } from 'lucide-react';
import confetti from 'canvas-confetti';
import TiltCard from './TiltCard';
import CinematicText from './CinematicText';

const RASHI_LIST = [
  { id: 'mesha', kn: 'ಮೇಷ (Mesha)', en: 'Mesha (Aries)', hi: 'मेष (Aries)', noteKn: 'ಸಮಾನ ರಾಶಿ • ಶುಭ ಯೋಗ (27/36)', noteEn: 'Same Rashi • Auspicious Alignment (27/36)', noteHi: 'समान राशि • शुभ योग (27/36)' },
  { id: 'vrishabha', kn: 'ವೃಷಭ (Vrishabha)', en: 'Vrishabha (Taurus)', hi: 'वृषभ (Taurus)', noteKn: 'ಸಮತೋಲನ ಹಾಗೂ ಸೌಹಾರ್ದ ಯೋಗ (25/36)', noteEn: 'Balanced & Harmonious Bond (25/36)', noteHi: 'संतुलित एवं सौहार्दपूर्ण योग (25/36)' },
  { id: 'mithuna', kn: 'ಮಿಥುನ (Mithuna)', en: 'Mithuna (Gemini)', hi: 'मिथुन (Gemini)', noteKn: 'ಅತ್ಯುತ್ತಮ ಬೌದ್ಧಿಕ ಹೊಂದಾಣಿಕೆ (29/36)', noteEn: 'Great Intellectual & Mutual Harmony (29/36)', noteHi: 'उत्तम बौद्धिक एवं मैत्रीपूर्ण योग (29/36)' },
  { id: 'karka', kn: 'ಕರ್ಕಾಟಕ (Karka)', en: 'Karka (Cancer)', hi: 'कर्क (Cancer)', noteKn: 'ಶಾಂತಿ ಹಾಗೂ ಕೌಟುಂಬಿಕ ಸುಖ ಯೋಗ (26/36)', noteEn: 'Warmth & Family Harmony Yoga (26/36)', noteHi: 'स्नेह एवं पारिवारिक सुख योग (26/36)' },
  { id: 'simha', kn: 'ಸಿಂಹ (Simha)', en: 'Simha (Leo)', hi: 'सिंह (Leo)', noteKn: 'ರಾಜಯೋಗ & ಉತ್ತಮ ನವಪಂಚಮ ಮೈತ್ರಿ (31/36)', noteEn: 'Excellent Trikona Compatibility (31/36)', noteHi: 'उत्कृष्ट त्रिकोण एवं राजयोग मैत्री (31/36)' },
  { id: 'kanya', kn: 'ಕನ್ಯಾ (Kanya)', en: 'Kanya (Virgo)', hi: 'कन्या (Virgo)', noteKn: 'ಶ್ರದ್ಧೆ ಹಾಗೂ ಪರಸ್ಪರ ಗೌರವ ಯೋಗ (24/36)', noteEn: 'Thoughtful & Respectful Bond (24/36)', noteHi: 'संस्कारवान एवं सम्मानजनक योग (24/36)' },
  { id: 'tula', kn: 'ತುಲಾ (Tula)', en: 'Tula (Libra)', hi: 'तुला (Libra)', noteKn: 'ಸಮಸಪ್ತಕ ಮಧುರ ದಾಂಪತ್ಯ ಯೋಗ (30/36)', noteEn: 'Auspicious Samasaptaka Harmony (30/36)', noteHi: 'शुभ समसप्तक दांपत्य योग (30/36)' },
  { id: 'vrishchika', kn: 'ವೃಶ್ಚಿಕ (Vrishchika)', en: 'Vrishchika (Scorpio)', hi: 'वृश्चिक (Scorpio)', noteKn: 'ದೃಢ ಸಂಬಂಧ ಮತ್ತು ಕುಜ ಮೈತ್ರಿ (25/36)', noteEn: 'Strong Commitment & Stability (25/36)', noteHi: 'दृढ़ बंधन एवं स्थिरता योग (25/36)' },
  { id: 'dhanu', kn: 'ಧನು (Dhanu)', en: 'Dhanu (Sagittarius)', hi: 'धनु (Sagittarius)', noteKn: 'ಅತ್ಯುನ್ನತ ಗುರು-ಮಂಗಳ ಶುಭ ಯೋಗ (32/36)', noteEn: 'Highest Auspicious Trikona Match (32/36)', noteHi: 'सर्वोत्तम त्रिकोण शुभ योग (32/36)' },
  { id: 'makara', kn: 'ಮಕರ (Makara)', en: 'Makara (Capricorn)', hi: 'मकर (Capricorn)', noteKn: 'ಶ್ರಮ ಮತ್ತು ಸುಖೀ ಸಂಸಾರ ಯೋಗ (25/36)', noteEn: 'Steady Growth & Prosperity Match (25/36)', noteHi: 'स्थिर प्रगति एवं समृद्धि योग (25/36)' },
  { id: 'kumbha', kn: 'ಕುಂಭ (Kumbha)', en: 'Kumbha (Aquarius)', hi: 'कुंभ (Aquarius)', noteKn: 'ಆಧುನಿಕ ಚಿಂತನೆ & ಆಪ್ತ ಮೈತ್ರಿ (28/36)', noteEn: 'Progressive & Supportive Match (28/36)', noteHi: 'प्रगतिशील एवं मैत्रीपूर्ण योग (28/36)' },
  { id: 'meena', kn: 'ಮೀನ (Meena)', en: 'Meena (Pisces)', hi: 'मीन (Pisces)', noteKn: 'ದೈವಾನುಗ್ರಹ & ಶಾಂತಿಯುತ ದಾಂಪತ್ಯ (27/36)', noteEn: 'Graceful & Peaceful Alliance (27/36)', noteHi: 'आध्यात्मिक एवं शांतिपूर्ण योग (27/36)' },
];

export default function HoroscopeSection({ profile, language, isLightMode }) {
  const { horoscope } = profile;
  const [chakraRotation, setChakraRotation] = useState(0);
  const [selectedRashiId, setSelectedRashiId] = useState('dhanu');
  const [matchResult, setMatchResult] = useState(null);

  const horoscopeItems = [
    {
      labelKn: 'ರಾಶಿ',
      labelEn: 'Rashi (Moon Sign)',
      labelHi: 'राशि',
      valKn: horoscope.rashiKn,
      valEn: horoscope.rashiEn,
      valHi: horoscope.rashiHi,
      icon: Moon,
    },
    {
      labelKn: 'ನಕ್ಷತ್ರ',
      labelEn: 'Nakshatra (Birth Star)',
      labelHi: 'नक्षत्र',
      valKn: horoscope.nakshatraKn,
      valEn: horoscope.nakshatraEn,
      valHi: horoscope.nakshatraHi,
      icon: Star,
    },
    {
      labelKn: 'ಗಣ',
      labelEn: 'Gana',
      labelHi: 'गण',
      valKn: horoscope.ganaKn,
      valEn: horoscope.ganaEn,
      valHi: horoscope.ganaHi,
      icon: Sun,
    },
    {
      labelKn: 'ಪಾದ',
      labelEn: 'Pada (Quarter)',
      labelHi: 'चरण / पाद',
      valKn: horoscope.padaKn,
      valEn: horoscope.padaEn,
      valHi: horoscope.padaHi,
      icon: Compass,
    },
    {
      labelKn: 'ಜನನ ಸಮಯ',
      labelEn: 'Time of Birth',
      labelHi: 'जन्म समय',
      valKn: horoscope.birthTimeKn,
      valEn: horoscope.birthTimeEn,
      valHi: horoscope.birthTimeHi,
      icon: Clock,
    },
    {
      labelKn: 'ಜನನ ಸ್ಥಳ',
      labelEn: 'Place of Birth',
      labelHi: 'जन्म स्थान',
      valKn: horoscope.birthPlaceKn,
      valEn: horoscope.birthPlaceEn,
      valHi: horoscope.birthPlaceHi,
      icon: MapPin,
    },
  ];

  const getLabel = (item) => (language === 'hi' ? item.labelHi : language === 'en' ? item.labelEn : item.labelKn);
  const getVal = (item) => (language === 'hi' ? item.valHi : language === 'en' ? item.valEn : item.valKn);

  const handleSpinChakra = () => {
    setChakraRotation((prev) => prev + 360);
  };

  const handleCheckHarmony = () => {
    setChakraRotation((prev) => prev + 540);
    const chosen = RASHI_LIST.find((r) => r.id === selectedRashiId) || RASHI_LIST[0];
    setMatchResult(chosen);

    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#d4af37', '#f6e8b1', '#ff9933', '#ffffff'],
      });
    } catch (e) {}
  };

  return (
    <section id="horoscope" className="py-6 sm:py-10 md:py-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider border mb-3 ${
              isLightMode
                ? 'bg-white border-[#c59b27]/40 text-[#855b0a] shadow-sm'
                : 'bg-[#07172b]/80 border-[#d4af37]/40 text-[#d4af37]'
            }`}
          >
            <span className="text-[#d4af37]">ॐ</span>
            <span>
              {language === 'hi'
                ? 'वैदिक ज्योतिष विवरण • Vedic Astrology'
                : language === 'en'
                ? 'Vedic Astrology • Planetary Alignment'
                : 'ಜಾತಕ ಹಾಗೂ ನಕ್ಷತ್ರ ವಿವರಗಳು • Vedic Astrology'}
            </span>
          </div>

          <h2
            className={`text-2xl sm:text-3xl md:text-4xl font-bold font-cinzel ${
              isLightMode ? 'text-[#0e1d33]' : 'gold-text-shimmer-dark'
            }`}
          >
            {language === 'hi'
              ? 'कुंडली एवं जन्म विवरण'
              : language === 'en'
              ? 'Horoscope & Birth Details'
              : 'ಜಾತಕದ ವಿವರಗಳು'}
          </h2>
          <p
            className={`text-xs sm:text-sm mt-2 font-medium ${
              isLightMode ? 'text-slate-700' : 'text-slate-300'
            }`}
          >
            {language === 'hi'
              ? 'कुंडली मिलान एवं ज्योतिषीय समन्वय हेतु प्रामाणिक जन्म विवरण।'
              : language === 'en'
              ? 'Authentic planetary and birth star positions for astrological matching.'
              : 'ಜ್ಯೋತಿಷ್ಯ ಹೊಂದಾಣಿಕೆಗಾಗಿ ಅಧಿಕೃತ ರಾಶಿ, ನಕ್ಷತ್ರ ಹಾಗೂ ಗಣ ವಿವರಗಳು.'}
          </p>
          <div className="h-1 w-20 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mt-3" />
        </div>

        {/* Traditional Vedic Kundali Art Box */}
        <div className="max-w-5xl mx-auto mb-8">
          <div
            className={`p-[2px] rounded-3xl shadow-2xl ${
              isLightMode
                ? 'bg-gradient-to-br from-[#c59b27] via-[#fdf4c9] to-[#855b0a]'
                : 'bg-gradient-to-br from-[#bf953f] via-[#fcf6ba] to-[#aa771c]'
            }`}
          >
            <div
              className={`rounded-[1.4rem] p-4 sm:p-8 relative overflow-hidden ${
                isLightMode ? 'bg-[#ffffff]' : 'bg-[#071527]'
              }`}
            >
              {/* Subtle background sacred symbol */}
              <div
                className={`absolute right-4 bottom-2 text-8xl sm:text-9xl font-serif pointer-events-none select-none ${
                  isLightMode ? 'text-[#855b0a]/5' : 'text-[#d4af37]/5'
                }`}
              >
                ॐ
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
                {/* LEFT: Interactive Vedic Nakshatra Chakra Mandala (Tap to Spin!) */}
                <div className="lg:col-span-4 flex flex-col items-center justify-center text-center">
                  <button
                    type="button"
                    onClick={handleSpinChakra}
                    title={language === 'en' ? 'Tap to spin Vedic Chakra' : 'ತಿರುಗಿಸಲು ಚಕ್ರವನ್ನು ಒತ್ತಿ'}
                    className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center cursor-pointer group focus:outline-none"
                  >
                    <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-[#d4af37]/20 via-transparent to-[#f6e8b1]/20 blur-md animate-pulse" />

                    {/* Sacred 12-Spoke Vedic Kundali Mandala SVG */}
                    <svg
                      viewBox="0 0 200 200"
                      style={{
                        transform: `rotate(${chakraRotation}deg)`,
                        transition: 'transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className="w-full h-full drop-shadow-[0_0_14px_rgba(212,175,55,0.28)] group-hover:scale-105"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="chakraGold" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#f6e8b1" />
                          <stop offset="50%" stopColor="#d4af37" />
                          <stop offset="100%" stopColor="#997424" />
                        </linearGradient>
                      </defs>
                      <circle cx="100" cy="100" r="92" fill="none" stroke="url(#chakraGold)" strokeWidth="1.5" strokeDasharray="4 3" />
                      <circle cx="100" cy="100" r="80" fill="none" stroke="url(#chakraGold)" strokeWidth="1.8" />
                      <circle cx="100" cy="100" r="56" fill="none" stroke="url(#chakraGold)" strokeWidth="1.2" opacity="0.7" />
                      <circle cx="100" cy="100" r="32" fill="none" stroke="url(#chakraGold)" strokeWidth="1.8" />

                      <polygon
                        points="100,14 122,78 186,100 122,122 100,186 78,122 14,100 78,78"
                        fill="none"
                        stroke="url(#chakraGold)"
                        strokeWidth="1.3"
                        opacity="0.75"
                      />
                      <polygon
                        points="39,39 100,66 161,39 134,100 161,161 100,134 39,161 66,100"
                        fill="none"
                        stroke="url(#chakraGold)"
                        strokeWidth="1.1"
                        opacity="0.55"
                      />

                      {Array.from({ length: 12 }).map((_, i) => {
                        const angle = (i * 30 * Math.PI) / 180;
                        const x1 = 100 + 32 * Math.cos(angle);
                        const y1 = 100 + 32 * Math.sin(angle);
                        const x2 = 100 + 80 * Math.cos(angle);
                        const y2 = 100 + 80 * Math.sin(angle);
                        return (
                          <line
                            key={i}
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="url(#chakraGold)"
                            strokeWidth="1"
                            opacity="0.55"
                          />
                        );
                      })}
                    </svg>

                    {/* Center Sacred Emblem */}
                    <div
                      className={`absolute w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#d4af37] flex flex-col items-center justify-center shadow-lg transition-transform group-active:scale-95 ${
                        isLightMode ? 'bg-[#fbf8ef] text-[#855b0a]' : 'bg-[#08172c] text-[#f6e8b1]'
                      }`}
                    >
                      <span className="text-lg sm:text-xl font-bold leading-none">ॐ</span>
                      <span className="text-[8px] font-bold uppercase tracking-wider mt-0.5 opacity-80">
                        {language === 'hi' ? 'मेष' : language === 'en' ? 'Mesha' : 'ಮೇಷ'}
                      </span>
                    </div>
                  </button>

                  <span className="text-[10px] text-[#d4af37]/80 font-medium flex items-center gap-1 mt-1">
                    <RotateCw className="w-3 h-3" />
                    <span>
                      {language === 'hi' ? 'घुमाने के लिए चक्र पर टैप करें' : language === 'en' ? 'Tap Chakra to spin' : 'ತಿರುಗಿಸಲು ಚಕ್ರವನ್ನು ಒತ್ತಿ'}
                    </span>
                  </span>

                  {/* Key Highlight Tag */}
                  <div className="mt-2.5">
                    <h3
                      className={`text-base sm:text-lg font-bold font-cinzel mt-0.5 ${
                        isLightMode ? 'text-[#0b172a]' : 'text-[#f6e8b1]'
                      }`}
                    >
                      {language === 'hi'
                        ? `${horoscope.rashiHi} • ${horoscope.nakshatraHi}`
                        : language === 'en'
                        ? `${horoscope.rashiEn} • ${horoscope.nakshatraEn}`
                        : `${horoscope.rashiKn} • ${horoscope.nakshatraKn}`}
                    </h3>
                    <div
                      className={`inline-block mt-1.5 px-3 py-0.5 rounded-full text-[11px] font-bold border ${
                        isLightMode
                          ? 'bg-amber-50 border-[#c59b27]/40 text-[#855b0a]'
                          : 'bg-[#0b1e36] border-[#d4af37]/30 text-[#d4af37]'
                      }`}
                    >
                      {language === 'hi' ? horoscope.gothraHi : language === 'en' ? horoscope.gothraEn : horoscope.gothraKn}
                    </div>
                  </div>
                </div>

                {/* RIGHT: 6 Interactive 3D Horoscope Detail Cards + Interactive Rashi Harmony Explorer */}
                <div className="lg:col-span-8">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-4">
                    {horoscopeItems.map((item, idx) => {
                      const Icon = item.icon;
                      return (
                        <TiltCard
                          key={idx}
                          isIvory={isLightMode}
                          maxTilt={5}
                          filigree={false}
                          className="p-3 sm:p-4 text-center"
                        >
                          <div
                            className={`w-8 h-8 rounded-full border flex items-center justify-center mx-auto mb-1.5 sm:mb-2 ${
                              isLightMode
                                ? 'bg-[#c59b27]/20 border-[#c59b27]/40 text-[#855b0a]'
                                : 'bg-[#d4af37]/15 border-[#d4af37]/30 text-[#d4af37]'
                            }`}
                          >
                            <Icon className="w-4 h-4" />
                          </div>
                          <span
                            className={`text-[10px] sm:text-[11px] uppercase tracking-wider block font-bold ${
                              isLightMode ? 'text-slate-600' : 'text-slate-400'
                            }`}
                          >
                            {getLabel(item)}
                          </span>
                          <div
                            className={`text-sm sm:text-base font-bold mt-0.5 leading-snug ${
                              isLightMode ? 'text-[#0b172a]' : 'text-[#fbf5b7]'
                            }`}
                          >
                            <CinematicText text={getVal(item)} staggerMs={75} />
                          </div>
                        </TiltCard>
                      );
                    })}
                  </div>

                  {/* Interactive Playful Rashi Harmony Check */}
                  <div
                    className={`mt-4 sm:mt-5 p-3.5 sm:p-4 rounded-2xl border transition-all ${
                      isLightMode
                        ? 'bg-[#faf6ee] border-[#c59b27]/45'
                        : 'bg-[#0b1d36]/85 border-[#d4af37]/35'
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0" />
                        <span
                          className={`text-xs font-bold ${
                            isLightMode ? 'text-[#855b0a]' : 'text-[#f6e8b1]'
                          }`}
                        >
                          {language === 'hi'
                            ? 'वधू की राशि से त्वरित मिलान देखें:'
                            : language === 'en'
                            ? 'Interactive Bride Rashi Harmony:'
                            : 'ವಧುವಿನ ರಾಶಿ ಹೊಂದಾಣಿಕೆ ಪರೀಕ್ಷಿಸಿ:'}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <select
                          value={selectedRashiId}
                          onChange={(e) => {
                            setSelectedRashiId(e.target.value);
                            setMatchResult(null);
                          }}
                          className={`flex-1 sm:flex-none px-3 py-2 rounded-xl text-xs font-bold border outline-none cursor-pointer ${
                            isLightMode
                              ? 'bg-white border-[#c59b27]/50 text-slate-900'
                              : 'bg-[#061222] border-[#d4af37]/40 text-[#f6e8b1]'
                          }`}
                        >
                          {RASHI_LIST.map((r) => (
                            <option key={r.id} value={r.id}>
                              {language === 'hi' ? r.hi : language === 'en' ? r.en : r.kn}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={handleCheckHarmony}
                          className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#aa771c] text-[#061220] text-xs font-bold shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer shrink-0"
                        >
                          {language === 'hi' ? 'देखें ✨' : language === 'en' ? 'Check ✨' : 'ನೋಡಿ ✨'}
                        </button>
                      </div>
                    </div>

                    {matchResult && (
                      <div
                        className={`mt-3 p-2.5 rounded-xl border text-center text-xs font-bold animate-fadeIn ${
                          isLightMode
                            ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                            : 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
                        }`}
                      >
                        ✨{' '}
                        {language === 'hi'
                          ? matchResult.noteHi
                          : language === 'en'
                          ? matchResult.noteEn
                          : matchResult.noteKn}
                      </div>
                    )}
                  </div>

                  {/* Notice */}
                  <div
                    className={`mt-4 pt-3 border-t flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold text-center ${
                      isLightMode ? 'border-slate-200 text-slate-700' : 'border-[#d4af37]/20 text-slate-300'
                    }`}
                  >
                    <span>
                      {language === 'hi'
                        ? 'संपूर्ण जन्म पत्रिका (Horoscope Chart) आवश्यकता पर उपलब्ध है।'
                        : language === 'en'
                        ? 'Detailed horoscope kundali chart available upon request.'
                        : 'ಸಂಪೂರ್ಣ ಜಾತಕ ಕುಂಡಲಿ ಪತ್ರಿಕೆ (Horoscope Chart) ಅಗತ್ಯವಿದ್ದಲ್ಲಿ ಸಂಪರ್ಕಿಸಿ.'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
