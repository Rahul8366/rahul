import React from 'react';
import { Users, Briefcase, Heart, Award, Sparkles, UserCheck } from 'lucide-react';
import TiltCard from './TiltCard';
import CinematicText from './CinematicText';

export default function FamilyTree({ profile, language, isLightMode }) {
  const { family, personal, profession, photo } = profile;

  const isKn = language === 'kn';
  const isHi = language === 'hi';

  const t = {
    parentsTitle: isHi ? 'माता-पिता (प्रथम पीढ़ी)' : isKn ? 'ಪೂಜ್ಯ ತಂದೆ-ತಾಯಿ (ಹಿರಿಯರು)' : 'Parents (First Generation)',
    childrenTitle: isHi ? 'संतान (द्वितीय पीढ़ी)' : isKn ? 'ಕುಟುಂಬದ ಪುತ್ರರು (ಮಕ್ಕಳು)' : 'Children (Next Generation)',
    groomBadge: isHi ? 'वर (Groom)' : isKn ? 'ವರ (Groom)' : 'Groom',
    elderBrotherBadge: isHi ? 'बड़ा भाई (ಅಣ್ಣ)' : isKn ? 'ಹಿರಿಯ ಅಣ್ಣ' : 'Elder Brother',
    fatherRole: isHi ? 'पिता' : isKn ? 'ತಂದೆ' : 'Father',
    motherRole: isHi ? 'माता' : isKn ? 'ತಾಯಿ' : 'Mother',
    fatherDesc: isHi ? 'मार्गदर्शक एवं आधारस्तंभ' : isKn ? 'ಕುಟುಂಬದ ಆಧಾರಸ್ತಂಭ' : 'Family Pillar & Mentor',
    motherDesc: isHi ? 'स्नेहमयी गृहलक्ष्मी' : isKn ? 'ಗೃಹಲಕ್ಷ್ಮಿ ಹಾಗೂ ಸಂಸ್ಕಾರದ ತಾಯಿ' : 'Heart of Household',
    brotherDesc: isHi ? 'सहयोगी एवं स्नेही' : isKn ? 'ಪ್ರೀತಿಯ ಹಿರಿಯ ಸಹೋದರ' : 'Supportive Brother',
    groomDesc: isHi ? 'सॉफ्टवेयर सपोर्ट पेशेवर' : isKn ? 'ತಾಂತ್ರಿಕ ಬೆಂಬಲ ಇಂಜಿನಿಯರ್' : 'Tech Support Engineer',
  };

  const fatherName = isHi ? family.fatherNameHi : isKn ? family.fatherNameKn : family.fatherNameEn;
  const fatherOcc = isHi ? family.fatherOccupationHi : isKn ? family.fatherOccupationKn : family.fatherOccupationEn;

  const motherName = isHi ? family.motherNameHi : isKn ? family.motherNameKn : family.motherNameEn;
  const motherOcc = isHi ? family.motherOccupationHi : isKn ? family.motherOccupationKn : family.motherOccupationEn;

  const brotherName = isHi ? family.brotherNameHi : isKn ? family.brotherNameKn : family.brotherNameEn;
  const brotherOcc = isHi ? family.brotherDetailsHi : isKn ? family.brotherDetailsKn : family.brotherDetailsEn;

  const groomName = isHi ? personal.fullNameHi || 'राहुल सुरेश बाळबट्टी' : isKn ? personal.fullNameKn : personal.fullNameEn;
  const groomEdu = isHi ? 'एमसीए (MCA)' : isKn ? 'ಎಂ.ಸಿ.ಎ. (MCA)' : 'MCA';
  const groomOcc = isHi ? profession.roleHi : isKn ? profession.roleKn : profession.roleEn;
  const groomLoc = isHi ? 'बेंगलुरु' : isKn ? 'ಬೆಂಗಳೂರು' : 'Bengaluru';
  const groomAvatarUrl = photo?.url || '/rahul_1.jpg';

  return (
    <div className="relative py-2">
      {/* Decorative Golden Ambient Glow */}
      <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 via-transparent to-transparent pointer-events-none" />

      {/* Generation 1: Parents Badge */}
      <div className="text-center mb-3.5">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold tracking-wider uppercase border ${
            isLightMode
              ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
              : 'bg-[#0a192f]/90 border-amber-400/30 text-amber-300'
          }`}
        >
          <Sparkles className="w-3 h-3 text-[#d4af37]" />
          <span>{t.parentsTitle}</span>
        </span>
      </div>

      {/* Parents Cards Row (True 2-column tree layout on both Mobile & Desktop) */}
      <div className="max-w-3xl mx-auto grid grid-cols-2 gap-2.5 sm:gap-6 px-0.5 sm:px-2 relative z-10">
        
        {/* Father Card */}
        <TiltCard
          isIvory={isLightMode}
          maxTilt={5}
          className="p-3.5 sm:p-6 text-center border-amber-400/40 hover:border-amber-400 transition-all shadow-lg"
        >
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full mx-auto mb-2 sm:mb-3 bg-gradient-to-tr from-[#997424] via-[#f6e8b1] to-[#b38728] p-[2px] shadow-md shadow-amber-950/30">
            <div
              className={`w-full h-full rounded-full flex items-center justify-center ${
                isLightMode ? 'bg-white' : 'bg-[#071527]'
              }`}
            >
              <Users className="w-5 h-5 sm:w-7 sm:h-7 text-[#d4af37]" />
            </div>
          </div>

          <span
            className={`text-[10px] sm:text-[11px] uppercase tracking-widest font-bold ${
              isLightMode ? 'text-[#855b0a]' : 'text-amber-400'
            }`}
          >
            {t.fatherRole}
          </span>
          <h4
            className={`text-sm sm:text-xl font-bold mt-0.5 leading-snug ${
              isLightMode ? 'text-[#0b172a]' : 'text-[#fbf5b7]'
            }`}
          >
            <CinematicText text={fatherName} staggerMs={85} />
          </h4>

          <div
            className={`inline-block mt-1.5 sm:mt-2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold border ${
              isLightMode
                ? 'bg-amber-100/70 border-amber-300 text-amber-900'
                : 'bg-amber-400/10 border-amber-400/30 text-amber-200'
            }`}
          >
            {fatherOcc}
          </div>

          <p
            className={`text-[10px] sm:text-xs mt-2 sm:mt-3 pt-2 border-t font-medium ${
              isLightMode ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
            }`}
          >
            {t.fatherDesc}
          </p>
        </TiltCard>

        {/* Mother Card */}
        <TiltCard
          isIvory={isLightMode}
          maxTilt={5}
          className="p-3.5 sm:p-6 text-center border-amber-400/40 hover:border-amber-400 transition-all shadow-lg"
        >
          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full mx-auto mb-2 sm:mb-3 bg-gradient-to-tr from-[#997424] via-[#f6e8b1] to-[#b38728] p-[2px] shadow-md shadow-amber-950/30">
            <div
              className={`w-full h-full rounded-full flex items-center justify-center ${
                isLightMode ? 'bg-white' : 'bg-[#071527]'
              }`}
            >
              <Users className="w-5 h-5 sm:w-7 sm:h-7 text-[#d4af37]" />
            </div>
          </div>

          <span
            className={`text-[10px] sm:text-[11px] uppercase tracking-widest font-bold ${
              isLightMode ? 'text-[#855b0a]' : 'text-amber-400'
            }`}
          >
            {t.motherRole}
          </span>
          <h4
            className={`text-sm sm:text-xl font-bold mt-0.5 leading-snug ${
              isLightMode ? 'text-[#0b172a]' : 'text-[#fbf5b7]'
            }`}
          >
            <CinematicText text={motherName} staggerMs={85} />
          </h4>

          <div
            className={`inline-block mt-1.5 sm:mt-2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold border ${
              isLightMode
                ? 'bg-amber-100/70 border-amber-300 text-amber-900'
                : 'bg-amber-400/10 border-amber-400/30 text-amber-200'
            }`}
          >
            {motherOcc}
          </div>

          <p
            className={`text-[10px] sm:text-xs mt-2 sm:mt-3 pt-2 border-t font-medium ${
              isLightMode ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
            }`}
          >
            {t.motherDesc}
          </p>
        </TiltCard>
      </div>

      {/* Royal Tree Connector Hierarchy Lines (Synchronized for 2-column tree on Mobile & Desktop) */}
      <div className="relative my-2.5 sm:my-4 flex flex-col items-center">
        {/* Heart unity knot between parents */}
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-r from-amber-400 to-amber-600 p-[1.5px] shadow-md z-10 -mt-1.5 mb-1 flex items-center justify-center">
          <div
            className={`w-full h-full rounded-full flex items-center justify-center ${
              isLightMode ? 'bg-white' : 'bg-[#071527]'
            }`}
          >
            <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-500 fill-amber-500 animate-pulse" />
          </div>
        </div>

        {/* Vertical Trunk Line */}
        <div className="w-[2px] h-4 sm:h-5 bg-gradient-to-b from-amber-400 via-amber-500 to-amber-300 shadow-sm" />

        {/* Horizontal Splitting Branch Line */}
        <div className="w-1/2 max-w-md h-[2px] bg-gradient-to-r from-amber-400/70 via-amber-400 to-amber-400/70 relative">
          <div className="absolute -left-1 -top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm" />
          <div className="absolute -right-1 -top-1 w-2.5 h-2.5 rounded-full bg-amber-400 shadow-sm" />
        </div>

        {/* Vertical drops to children */}
        <div className="w-1/2 max-w-md flex justify-between">
          <div className="w-[2px] h-3.5 sm:h-4 bg-gradient-to-b from-amber-400 to-amber-300 ml-0.5" />
          <div className="w-[2px] h-3.5 sm:h-4 bg-gradient-to-b from-amber-400 to-amber-300 mr-0.5" />
        </div>
      </div>

      {/* Generation 2: Sons Badge */}
      <div className="text-center mb-3.5">
        <span
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] sm:text-xs font-bold tracking-wider uppercase border ${
            isLightMode
              ? 'bg-amber-50 border-amber-300 text-amber-900 shadow-sm'
              : 'bg-[#0a192f]/90 border-amber-400/30 text-amber-300'
          }`}
        >
          <Award className="w-3.5 h-3.5 text-[#d4af37]" />
          <span>{t.childrenTitle}</span>
        </span>
      </div>

      {/* Children Cards Row: Rachappa Balbatti (Anna) & Rahul Balbatti (Groom) */}
      <div className="max-w-3xl mx-auto grid grid-cols-2 gap-2.5 sm:gap-6 px-0.5 sm:px-2 relative z-10">
        
        {/* Elder Brother Card: Rachappa Balbatti */}
        <TiltCard
          isIvory={isLightMode}
          maxTilt={5}
          className="p-3.5 sm:p-6 text-center border-amber-400/30 hover:border-amber-400 transition-all shadow-md relative flex flex-col justify-between"
        >
          <div>
            <div
              className={`inline-flex items-center gap-1 px-2 sm:px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-wider border mb-2 sm:mb-3 ${
                isLightMode
                  ? 'bg-slate-100 border-slate-300 text-slate-700'
                  : 'bg-slate-800/90 border-slate-600/60 text-slate-300'
              }`}
            >
              <span>{t.elderBrotherBadge}</span>
            </div>

            <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full mx-auto mb-2 sm:mb-3 bg-gradient-to-tr from-[#997424] via-[#f6e8b1] to-[#b38728] p-[1.5px] shadow-md shadow-amber-950/20">
              <div
                className={`w-full h-full rounded-full flex items-center justify-center ${
                  isLightMode ? 'bg-white' : 'bg-[#071527]'
                }`}
              >
                <Users className="w-5 h-5 sm:w-7 sm:h-7 text-[#d4af37]" />
              </div>
            </div>

            <h4
              className={`text-sm sm:text-xl font-bold mt-0.5 leading-snug ${
                isLightMode ? 'text-[#0b172a]' : 'text-[#fbf5b7]'
              }`}
            >
              <CinematicText text={brotherName} staggerMs={85} />
            </h4>

            <div
              className={`inline-block mt-1.5 sm:mt-2 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-bold border ${
                isLightMode
                  ? 'bg-amber-100/60 border-amber-300 text-amber-900'
                  : 'bg-amber-400/10 border-amber-400/30 text-amber-200'
              }`}
            >
              {brotherOcc}
            </div>
          </div>

          <p
            className={`text-[10px] sm:text-xs mt-2.5 sm:mt-3 pt-2 border-t font-medium ${
              isLightMode ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
            }`}
          >
            {t.brotherDesc}
          </p>
        </TiltCard>

        {/* Groom Card: Rahul Balbatti (Highlight with Royal Glow & Real Portrait Avatar) */}
        <TiltCard
          isIvory={isLightMode}
          maxTilt={6}
          className="p-3.5 sm:p-6 text-center relative border-2 border-amber-400 shadow-xl shadow-amber-500/15 transition-all flex flex-col justify-between"
        >
          <div>
            {/* Royal Groom Tag */}
            <div className="inline-flex items-center gap-1 px-2 sm:px-3 py-0.5 rounded-full text-[9px] sm:text-xs font-black uppercase tracking-wider bg-gradient-to-r from-amber-400 via-[#f6e8b1] to-amber-500 text-slate-950 shadow-sm mb-2 sm:mb-3">
              <UserCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-slate-950" />
              <span>{t.groomBadge}</span>
            </div>

            {/* Portrait Avatar */}
            <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full mx-auto mb-2 sm:mb-3 bg-gradient-to-tr from-[#e5c05b] via-[#fff5d0] to-[#b38728] p-[2.5px] shadow-lg shadow-amber-500/35">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#0a1829]">
                <img
                  src={groomAvatarUrl}
                  alt={personal.fullNameEn}
                  style={{ objectPosition: `${photo?.positionX ?? 50}% ${photo?.positionY ?? 15}%` }}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <h4
              className={`text-sm sm:text-xl font-bold mt-0.5 leading-snug ${
                isLightMode ? 'text-[#0b172a]' : 'text-white'
              }`}
            >
              <CinematicText text={groomName} staggerMs={80} />
            </h4>

            <div className="flex flex-wrap items-center justify-center gap-1 mt-1.5 sm:mt-2">
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] sm:text-xs font-bold border ${
                  isLightMode
                    ? 'bg-amber-100 border-amber-300 text-amber-900'
                    : 'bg-amber-400/15 border-amber-400/40 text-amber-200'
                }`}
              >
                {groomEdu}
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[9px] sm:text-xs font-bold border ${
                  isLightMode
                    ? 'bg-slate-100 border-slate-300 text-slate-800'
                    : 'bg-slate-800/80 border-slate-600 text-slate-200'
                }`}
              >
                {groomLoc}
              </span>
            </div>

            <div
              className={`hidden sm:inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-lg text-xs font-semibold ${
                isLightMode ? 'bg-amber-50 text-amber-900' : 'bg-slate-900/60 text-slate-200'
              }`}
            >
              <Briefcase className="w-3.5 h-3.5 text-amber-500" />
              <span>{groomOcc}</span>
            </div>
          </div>

          <p
            className={`text-[10px] sm:text-xs mt-2.5 sm:mt-3 pt-2 border-t font-medium ${
              isLightMode ? 'border-slate-200 text-slate-600' : 'border-white/10 text-slate-400'
            }`}
          >
            {t.groomDesc}
          </p>
        </TiltCard>
      </div>
    </div>
  );
}
