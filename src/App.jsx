import React, { useState, useEffect } from 'react';
import { initialProfileData } from './data/profileData';
import ThreeBackground from './components/ThreeBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PersonalDetailsSection from './components/PersonalDetailsSection';
import EducationProfessionSection from './components/EducationProfessionSection';
import FamilySection from './components/FamilySection';
import AssetsSection from './components/AssetsSection';
import HoroscopeSection from './components/HoroscopeSection';
import AboutMeSection from './components/AboutMeSection';
import ContactSection from './components/ContactSection';
import PhotoEditorModal from './components/PhotoEditorModal';
import ProfileEditModal from './components/ProfileEditModal';
import PdfBiodataModal from './components/PdfBiodataModal';
import VisitorGateModal from './components/VisitorGateModal';
import AdminDashboardModal from './components/AdminDashboardModal';
import LegalModal from './components/LegalModal';
import LockedBlurOverlay from './components/LockedBlurOverlay';
import PhotoLightboxModal from './components/PhotoLightboxModal';
import ScrollReveal from './components/ScrollReveal';
import { visitorService } from './services/visitorService';
import { useUser } from '@clerk/react';
import { ArrowUp, Share2, FileDown, Shield, Lock, MessageCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  // Always initialize with Rahul's authentic official data on every page load/refresh
  const [profile, setProfile] = useState(() => {
    try {
      localStorage.removeItem('rahul_matrimonial_profile_v1');
    } catch (e) {}
    return JSON.parse(JSON.stringify(initialProfileData));
  });

  // 3 Languages: 'kn' (Kannada), 'en' (English), 'hi' (Hindi)
  const [language, setLanguage] = useState('kn');
  const [isLightMode, setIsLightMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Synchronize body background with isLightMode
  useEffect(() => {
    if (isLightMode) {
      document.body.classList.remove('bg-[#050e1a]', 'text-slate-100');
      document.body.classList.add('bg-[#f7f3ea]', 'text-slate-900');
    } else {
      document.body.classList.remove('bg-[#f7f3ea]', 'text-slate-900');
      document.body.classList.add('bg-[#050e1a]', 'text-slate-100');
    }
  }, [isLightMode]);

  // Modal States
  const [isPhotoEditorOpen, setIsPhotoEditorOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isProfileEditOpen, setIsProfileEditOpen] = useState(false);
  const [isPdfModalOpen, setIsPdfModalOpen] = useState(false);
  const [isVisitorGateOpen, setIsVisitorGateOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isLegalOpen, setIsLegalOpen] = useState(false);
  const [legalTab, setLegalTab] = useState('privacy');
  const [blessingCount, setBlessingCount] = useState(108);
  const [showBlessingToast, setShowBlessingToast] = useState(false);

  // Guest Mode State: All sensitive details are blurred by default until verified
  const [isGuestMode, setIsGuestMode] = useState(() => {
    try {
      const session = visitorService.getCurrentSession();
      if (session && (session.isVerified || session.phone || session.email)) {
        return false;
      }
      return true;
    } catch (e) {
      return true;
    }
  });

  const handleVerifiedAccess = () => {
    setIsGuestMode(false);
    try {
      localStorage.removeItem('rahul_portal_guest_mode');
    } catch (e) {}
    setIsVisitorGateOpen(false);
  };

  const handleGuestMode = () => {
    setIsGuestMode(true);
    try {
      localStorage.setItem('rahul_portal_guest_mode', 'true');
    } catch (e) {}
    setIsVisitorGateOpen(false);
  };

  const handleRequireUnlock = () => {
    setIsVisitorGateOpen(true);
  };

  // Detect signed-in Google user via Clerk
  let authUser = null;
  try {
    const clerkUser = useUser();
    if (clerkUser && clerkUser.isSignedIn) {
      authUser = clerkUser.user;
    }
  } catch (e) {}

  // Auto-register visitor when authenticated via Google / Clerk
  useEffect(() => {
    if (authUser) {
      const email = authUser.primaryEmailAddress?.emailAddress;
      const name = authUser.fullName || `${authUser.firstName || ''} ${authUser.lastName || ''}`.trim() || 'Google User';
      if (email) {
        visitorService.registerVisitor({
          name,
          email,
          phone: authUser.primaryPhoneNumber?.phoneNumber || '',
          relation: 'Google Verified Alliance',
        });
        setIsGuestMode(false);
        try {
          localStorage.removeItem('rahul_portal_guest_mode');
        } catch (e) {}
        setIsVisitorGateOpen(false);
      }
    }
  }, [authUser]);

  // Check URL query parameters and visitor session on mount
  useEffect(() => {
    // If ?admin or #admin in URL, open Admin Dashboard
    if (window.location.search.includes('admin') || window.location.hash.includes('admin')) {
      setIsAdminOpen(true);
    } else {
      // Prompt visitor if no session has been registered yet and not in guest mode
      const session = visitorService.getCurrentSession();
      const guest = localStorage.getItem('rahul_portal_guest_mode') === 'true';
      if (!session && !guest) {
        const timer = setTimeout(() => {
          setIsVisitorGateOpen(true);
        }, 1200);
        return () => clearTimeout(timer);
      }
    }
  }, []);

  const handleOpenPdf = () => {
    if (isGuestMode) {
      setIsVisitorGateOpen(true);
      return;
    }
    visitorService.logAction('DOWNLOAD_PDF');
    setIsPdfModalOpen(true);
  };

  const handleOpenEditProfile = () => {
    if (isGuestMode) {
      setIsVisitorGateOpen(true);
      return;
    }
    setIsProfileEditOpen(true);
  };

  const handleOpenPhotoEditor = () => {
    if (isGuestMode) {
      setIsVisitorGateOpen(true);
      return;
    }
    setIsPhotoEditorOpen(true);
  };

  const handleOpenLegal = (tab = 'privacy') => {
    setLegalTab(tab);
    setIsLegalOpen(true);
  };

  // Live session edit: Updates the current screen & PDF download dynamically
  const handleSaveProfile = (updatedProfile) => {
    setProfile(updatedProfile);
  };

  // Live session photo adjust: Updates current screen & PDF download dynamically
  const handleSavePhoto = (photoData) => {
    setProfile((prev) => {
      if (photoData.photos) {
        const activeIdx = photoData.activePhotoIndex ?? prev.activePhotoIndex ?? 0;
        return {
          ...prev,
          photos: photoData.photos,
          activePhotoIndex: activeIdx,
          photo: photoData.photos[activeIdx] || photoData.photo || prev.photo,
        };
      }
      const photos = prev.photos ? [...prev.photos] : [{ ...prev.photo }];
      const activeIdx = prev.activePhotoIndex ?? 0;
      photos[activeIdx] = { ...photos[activeIdx], ...photoData };
      return {
        ...prev,
        photos,
        photo: photos[activeIdx],
      };
    });
  };

  const handleSelectPhotoIndex = (index) => {
    setProfile((prev) => {
      const photos = prev.photos && prev.photos.length > 0 ? prev.photos : [prev.photo];
      const validIndex = Math.max(0, Math.min(index, photos.length - 1));
      return {
        ...prev,
        activePhotoIndex: validIndex,
        photo: photos[validIndex] || prev.photo,
      };
    });
  };

  // Section Observer for Navbar Active State
  useEffect(() => {
    const sectionIds = [
      'home',
      'personal',
      'education',
      'profession',
      'family',
      'assets',
      'horoscope',
      'aboutme',
      'contact',
    ];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Share profile website
  const handleShare = async () => {
    const shareData = {
      title: `${profile.personal.fullNameKn} (${profile.personal.fullNameEn}) - Marriage Profile`,
      text: `ವಿವಾಹ ಪರಿಚಯ ಪತ್ರ - Marriage Profile of Rahul Suresh Balabatti (MCA, Tech Support Engineer).`,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (e) {
        // Ignored or dismissed
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('ವೆಬ್‌ಸೈಟ್ ಲಿಂಕ್ ಅನ್ನು ನಕಲಿಸಲಾಗಿದೆ! • Website link copied to clipboard!');
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShowerBlessings = () => {
    setBlessingCount((c) => c + 1);
    setShowBlessingToast(true);
    try {
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 65,
        origin: { x: 0.05, y: 0.8 },
        colors: ['#d4af37', '#f6e8b1', '#ff9933', '#e11d48', '#ffffff'],
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 65,
        origin: { x: 0.95, y: 0.8 },
        colors: ['#d4af37', '#f6e8b1', '#ff9933', '#e11d48', '#ffffff'],
      });
    } catch (e) {}
    setTimeout(() => setShowBlessingToast(false), 3200);
  };

  return (
    <div
      className={`min-h-screen relative selection:bg-[#d4af37] selection:text-[#061220] transition-colors duration-500 ${
        isLightMode
          ? 'bg-[#f7f3ea] text-slate-900'
          : 'bg-[#050e1a] text-slate-100'
      }`}
    >
      {/* 3D Canvas Background with subtle golden stardust & geometry */}
      <ThreeBackground isLightMode={isLightMode} />

      {/* Sticky Navigation */}
      <Navbar
        activeSection={activeSection}
        language={language}
        setLanguage={setLanguage}
        isLightMode={isLightMode}
        setIsLightMode={setIsLightMode}
        isGuestMode={isGuestMode}
        onOpenEditProfile={handleOpenEditProfile}
        onOpenPdfModal={handleOpenPdf}
        onOpenAdmin={() => setIsAdminOpen(true)}
        onShare={handleShare}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        <HeroSection
          profile={profile}
          language={language}
          isLightMode={isLightMode}
          isGuestMode={isGuestMode}
          onOpenPhotoEditor={handleOpenPhotoEditor}
          onOpenPdfModal={handleOpenPdf}
          onSelectPhotoIndex={handleSelectPhotoIndex}
          onOpenLightbox={() => setIsLightboxOpen(true)}
        />

        {/* Sensitive Profile Sections Gated via LockedBlurOverlay in Guest Mode */}
        <ScrollReveal>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
            title={
              language === 'hi'
                ? 'व्यक्तिगत विवरण • सत्यापन आवश्यक'
                : language === 'en'
                ? 'Personal Details • Verification Required'
                : 'ವೈಯಕ್ತಿಕ ವಿವರಗಳು • ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ'
            }
          >
            <PersonalDetailsSection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
            title={
              language === 'hi'
                ? 'शिक्षा एवं व्यवसाय विवरण • सत्यापन आवश्यक'
                : language === 'en'
                ? 'Education & Profession Details • Verification Required'
                : 'ಶಿಕ್ಷಣ ಮತ್ತು ಉದ್ಯೋಗ ವಿವರಗಳು • ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ'
            }
          >
            <EducationProfessionSection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
          >
            <FamilySection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
          >
            <AssetsSection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
          >
            <HoroscopeSection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
            title={
              language === 'hi'
                ? 'व्यक्तिगत विचार एवं रुचियाँ • सत्यापन आवश्यक'
                : language === 'en'
                ? 'Personal Statement & Hobbies • Verification Required'
                : 'ವೈಯಕ್ತಿಕ ಹೇಳಿಕೆ ಹಾಗೂ ಹವ್ಯಾಸಗಳು • ಪರಿಶೀಲನೆ ಅಗತ್ಯವಿದೆ'
            }
          >
            <AboutMeSection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>

        <ScrollReveal delay={40}>
          <LockedBlurOverlay
            isLocked={isGuestMode}
            onUnlock={handleRequireUnlock}
            language={language}
            isLightMode={isLightMode}
          >
            <ContactSection
              profile={profile}
              language={language}
              isLightMode={isLightMode}
            />
          </LockedBlurOverlay>
        </ScrollReveal>
      </main>

      {/* Luxury Footer */}
      <footer
        className={`relative z-10 py-8 sm:py-10 text-center transition-colors border-t ${
          isLightMode
            ? 'bg-[#f3ede0] border-[#c59b27]/40 text-slate-700'
            : 'bg-[#040b15]/95 border-[#d4af37]/30 text-slate-400'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="w-12 h-12 rounded-full mx-auto mb-4 bg-gradient-to-tr from-[#997424] via-[#f6e8b1] to-[#b38728] p-[1.5px] shadow-lg shadow-amber-950/40">
            <div
              className={`w-full h-full rounded-full flex items-center justify-center text-base font-bold ${
                isLightMode ? 'bg-[#ffffff] text-[#855b0a]' : 'bg-[#071527] text-[#f6e8b1]'
              }`}
            >
              ॐ
            </div>
          </div>

          <h3
            className={`text-xl font-bold font-cinzel ${
              isLightMode ? 'text-[#0b172a]' : 'gold-text-shimmer-dark'
            }`}
          >
            {language === 'hi'
              ? `${profile.personal.fullNameHi} • ${profile.personal.fullNameEn}`
              : `${profile.personal.fullNameKn} • ${profile.personal.fullNameEn}`}
          </h3>

          <p
            className={`text-xs tracking-widest uppercase mt-2 font-serif font-bold ${
              isLightMode ? 'text-[#855b0a]' : 'text-[#d4af37]'
            }`}
          >
            {language === 'hi'
              ? '॥ श्री गुरु बसवेश्वर प्रसन्न • सर्वे भवन्तु सुखिनः ॥'
              : '॥ ಶ್ರೀ ಗುರು ಬಸವೇಶ್ವರ ಪ್ರಸನ್ನ • ಸರ್ವೇ ಜನಾಃ ಸುಖಿನೋ ಭವಂತು ॥'}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 my-6 text-xs font-semibold">
            <button
              onClick={handleOpenPdf}
              className={`flex items-center gap-1 transition-colors cursor-pointer ${
                isLightMode ? 'text-[#855b0a] hover:text-[#0b172a]' : 'hover:text-[#f6e8b1]'
              }`}
            >
              <FileDown className="w-3.5 h-3.5 text-[#d4af37]" />
              PDF Biodata
            </button>
            <span>•</span>
            <button
              onClick={handleShare}
              className={`flex items-center gap-1 transition-colors cursor-pointer ${
                isLightMode ? 'text-[#855b0a] hover:text-[#0b172a]' : 'hover:text-[#f6e8b1]'
              }`}
            >
              <Share2 className="w-3.5 h-3.5 text-[#d4af37]" />
              Share Link
            </button>
            <span>•</span>
            <button
              onClick={() => handleOpenLegal('privacy')}
              className={`flex items-center gap-1 transition-colors cursor-pointer ${
                isLightMode ? 'text-[#855b0a] hover:text-[#0b172a]' : 'hover:text-[#f6e8b1]'
              }`}
            >
              <Shield className="w-3.5 h-3.5 text-[#d4af37]" />
              ಖಾಸಗಿತನ ನೀತಿ (Privacy Policy)
            </button>
            <span>•</span>
            <button
              onClick={() => handleOpenLegal('terms')}
              className={`flex items-center gap-1 transition-colors cursor-pointer ${
                isLightMode ? 'text-[#855b0a] hover:text-[#0b172a]' : 'hover:text-[#f6e8b1]'
              }`}
            >
              ನಿಯಮಗಳು (Terms)
            </button>
            <span>•</span>
            <button
              onClick={() => setIsAdminOpen(true)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                isLightMode
                  ? 'border-[#c59b27]/40 bg-white text-[#855b0a] hover:bg-amber-50'
                  : 'border-[#d4af37]/40 bg-white/5 text-[#f6e8b1] hover:bg-white/10'
              }`}
              title="Admin Visitor Analytics"
            >
              <Lock className="w-3 h-3 text-[#d4af37]" />
              <span>ಅಡ್ಮಿನ್ (Admin)</span>
            </button>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className={`flex items-center gap-1 transition-colors cursor-pointer ${
                isLightMode ? 'text-[#855b0a] hover:text-[#0b172a]' : 'hover:text-[#f6e8b1]'
              }`}
            >
              <ArrowUp className="w-3.5 h-3.5 text-[#d4af37]" />
              Back to Top
            </button>
          </div>

          <p className="text-[11px] text-slate-500 mt-4">
            Official Marriage Profile of Rahul Suresh Balabatti. Protected by Privacy & Authenticity Guidelines.
          </p>
        </div>
      </footer>

      {/* Auspicious Blessing Celebration Toast */}
      {showBlessingToast && (
        <div className="fixed top-18 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f6e8b1] to-[#aa771c] text-[#061220] text-xs sm:text-sm font-extrabold shadow-2xl border border-white/60 animate-fadeIn whitespace-nowrap">
          {language === 'hi'
            ? `✨ शुभ आशीर्वाद के लिए धन्यवाद! (${blessingCount})`
            : language === 'en'
            ? `✨ Shubhamastu! Thank you for your blessings (${blessingCount})`
            : `✨ ಶುಭಮಸ್ತು! ನಿಮ್ಮ ಆಶೀರ್ವಾದಕ್ಕಾಗಿ ಧನ್ಯವಾದಗಳು (${blessingCount})`}
        </div>
      )}

      {/* Floating Action Buttons (Interactive Blessings + WhatsApp Quick Chat + Back to Top) */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 flex flex-col items-end gap-2.5">
        <button
          type="button"
          onClick={handleShowerBlessings}
          title={language === 'en' ? 'Shower Auspicious Blessings' : 'ಶುಭ ಆಶೀರ್ವಾದ / ಹೂಮಳೆ ಸುರಿಸಿ'}
          className="group relative flex items-center gap-1.5 px-3 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#f6e8b1] to-[#b38728] text-[#061220] font-extrabold text-xs shadow-2xl border border-white/60 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#061220] animate-pulse" />
          <span className="hidden sm:inline">
            {language === 'hi' ? 'शुभ आशीर्वाद' : language === 'en' ? 'Send Blessings' : 'ಶುಭ ಆಶೀರ್ವಾದ'}
          </span>
          <span className="px-1.5 py-0.5 rounded-full bg-[#061220] text-[#f6e8b1] text-[10px] font-mono">
            {blessingCount}
          </span>
        </button>

        <a
          href={`https://wa.me/919108080161?text=${encodeURIComponent(
            language === 'hi'
              ? `नमस्ते राहुल, मैंने आपकी मैरिज प्रोफाइल (${profile.personal.fullNameHi}) देखी।`
              : language === 'en'
              ? `Hello Rahul, I viewed your marriage profile (${profile.personal.fullNameEn}).`
              : `ನಮಸ್ಕಾರ ರಾಹುಲ್, ನಿಮ್ಮ ಮದುವೆ ಪರಿಚಯ ಪ್ರೊಫೈಲ್ (${profile.personal.fullNameKn}) ನೋಡಿದೆವು.`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          title="WhatsApp (9108080161)"
          className="w-11 h-11 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 border border-emerald-300/60 shadow-2xl flex items-center justify-center text-white transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" />
        </a>

        <button
          onClick={scrollToTop}
          title="ಮೇಲಕ್ಕೆ ಹೋಗಿ • Scroll to top"
          className={`w-11 h-11 rounded-full border shadow-2xl flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer ${
            isLightMode
              ? 'bg-white border-[#c59b27] text-[#855b0a] hover:bg-amber-50'
              : 'bg-[#08182d]/90 hover:bg-[#0c2444] border-[#d4af37]/60 text-[#f6e8b1]'
          }`}
        >
          <ArrowUp className="w-5 h-5 text-[#d4af37]" />
        </button>
      </div>

      {/* Modals */}
      <PhotoLightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        photos={profile.photos || [profile.photo]}
        activeIndex={profile.activePhotoIndex ?? 0}
        onSelectIndex={handleSelectPhotoIndex}
        language={language}
        candidateName={profile.personal.fullNameEn}
      />

      <PhotoEditorModal
        isOpen={isPhotoEditorOpen}
        onClose={() => setIsPhotoEditorOpen(false)}
        photoSettings={profile.photo}
        photos={profile.photos}
        activePhotoIndex={profile.activePhotoIndex}
        onSavePhoto={handleSavePhoto}
        onSelectPhotoIndex={handleSelectPhotoIndex}
        isLightMode={isLightMode}
      />

      <ProfileEditModal
        isOpen={isProfileEditOpen}
        onClose={() => setIsProfileEditOpen(false)}
        profile={profile}
        onSaveProfile={handleSaveProfile}
        isLightMode={isLightMode}
      />

      <PdfBiodataModal
        isOpen={isPdfModalOpen}
        onClose={() => setIsPdfModalOpen(false)}
        profile={profile}
        isLightMode={isLightMode}
      />

      {/* Visitor Identification & Email Gate */}
      <VisitorGateModal
        isOpen={isVisitorGateOpen}
        onClose={() => setIsVisitorGateOpen(false)}
        onVerified={handleVerifiedAccess}
        onGuestMode={handleGuestMode}
        onOpenLegal={handleOpenLegal}
        isLightMode={isLightMode}
        language={language}
      />

      {/* Secret Admin Analytics Portal */}
      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        isLightMode={isLightMode}
      />

      {/* Privacy Policy & Terms Modal */}
      <LegalModal
        isOpen={isLegalOpen}
        onClose={() => setIsLegalOpen(false)}
        initialTab={legalTab}
        isLightMode={isLightMode}
        language={language}
      />
    </div>
  );
}
