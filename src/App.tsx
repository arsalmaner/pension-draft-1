import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { RoomsSection } from './components/RoomsSection';
import { AmenitiesSection } from './components/AmenitiesSection';
import { GallerySection } from './components/GallerySection';
import { PlatformsSection } from './components/PlatformsSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { InquiryModal } from './components/InquiryModal';
import { LegalModal } from './components/LegalModal';
import { NAV_ITEMS, type Room } from './data/pensionData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('startseite');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(undefined);
  const [legalType, setLegalType] = useState<'impressum' | 'datenschutz' | null>(null);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openInquiry = (roomId?: string) => {
    setSelectedRoomId(roomId);
    setInquiryOpen(true);
  };

  const handleSelectRoom = (room: Room) => {
    openInquiry(room.id);
  };

  return (
    <div className="min-h-screen flex flex-col bg-warm-white text-charcoal font-body">
      <Header
        activeSection={activeSection}
        onRequestInquiry={() => openInquiry()}
      />

      <main className="flex-1">
        <HeroSection onRequestInquiry={() => openInquiry()} />
        <AboutSection />
        <RoomsSection onSelectRoom={handleSelectRoom} />
        <AmenitiesSection />
        <GallerySection onOpenLightbox={(index) => setLightboxIndex(index)} />
        <PlatformsSection onRequestInquiry={() => openInquiry()} />
        <LocationSection />
        <ContactSection onOpenInquiry={() => openInquiry()} />
      </main>

      <Footer onOpenLegal={(type) => setLegalType(type)} />

      <GalleryLightbox
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={(index) => setLightboxIndex(index)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialRoomId={selectedRoomId}
        onClose={() => setInquiryOpen(false)}
      />

      <LegalModal type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
