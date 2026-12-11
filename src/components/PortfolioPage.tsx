import React, { useState, useEffect } from 'react';
import {
  X,
  Layers,
  ExternalLink,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  Building2,
  Car,
  Grid2x2
} from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

// Existing portfolio case study thumbnails (preserved for HomePortfolioSection & All/Industry filters)
import workTheparkstayTour from '../assets/images/parkstay_wide_thumb_1791622011701.jpg';
import workAmazonAutoWorks from '../assets/images/amazon_autoworks_thumb_1791625541553.jpg';

// Ajenda Kenya Carousel Slides
import ajendaSlide1 from '../assets/images/ajenda_id_slide1_1791626041926.jpg';
import ajendaSlide2 from '../assets/images/ajenda_id_slide2_1791626062293.jpg';
import ajendaSlide3 from '../assets/images/ajenda_id_slide3_1791626088220.jpg';
import ajendaSlide4 from '../assets/images/ajenda_id_slide4_1791626111964.jpg';

// Hospitality hero asset
import hospHeroCandlelight from '../assets/images/hosp_hero_candlelight.jpg';

interface PortfolioPageProps {
  onBackToHome: () => void;
  onRequestAudit: () => void;
  onNavigate: (sectionId: string) => void;
  initialCaseStudyId?: string | null;
  onCaseStudyChange?: (caseStudyId: string | null) => void;
}

export interface SocialStats {
  platform: 'tiktok' | 'instagram';
  likes: string;
  comments: string;
  shares: string;
  bookmarks: string;
  views?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  client: string;
  industry: string;
  contentType: string;
  duration: string;
  durationSeconds: number;
  image: string;
  description: string;
  filterCategories: string[];
  metrics: { label: string; value: string }[];
  deliverables: string[];
  vimeoEmbedUrl?: string;
  vimeoTitle?: string;
  vimeoPadding?: string;
  carouselImages?: string[];
  carouselCaptions?: string[];
  socialStats?: SocialStats;
  tiktokUrl?: string;
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'the-parkstay-hospitality',
    title: 'The Parkstay – Apartment & Vacation Stay Tour',
    client: 'The Parkstay Luxury Stays',
    industry: 'Hospitality',
    contentType: 'Social Media Content',
    duration: '0:39',
    durationSeconds: 39,
    image: workTheparkstayTour,
    vimeoEmbedUrl: 'https://player.vimeo.com/video/1234604200?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1',
    vimeoTitle: 'IMG_0310',
    vimeoPadding: '177.78% 0 0 0',
    description: "We produced an engaging social media video tour showcasing the modern bedroom suite, ocean-view balcony, fitted kitchen, and guest swimming pool to drive direct bookings at Ksh 3,500/night.",
    filterCategories: ['All', 'Social Media Content'],
    metrics: [
      { label: 'Direct Bookings', value: '+142 nights booked' },
      { label: 'Avg Rate & Occupancy', value: 'KSh 3,500/night (89% occupancy)' },
      { label: 'TikTok & Reel Views', value: '185,000+ views' }
    ],
    deliverables: [
      'Full Apartment & Amenities Walkthrough Video',
      'TikTok & Instagram Reels with Viral Audio Sync',
      'Direct WhatsApp Booking Call-to-Action (0180335047)',
      'Balcony, Kitchen & Swimming Pool Feature Spotlights'
    ],
    testimonial: {
      quote: "The walkthrough video went viral on TikTok and Instagram. Our phone didn't stop ringing with inquiries, and our Ksh 3,500/night suites were fully booked for three consecutive weekends.",
      author: 'Amina H.',
      role: 'Property Manager, The Parkstay'
    }
  },
  {
    id: 'amazon-selection-bodywork',
    title: 'Amazon Selection -  Car Painting Process',
    client: 'Amazon Selection Auto Works',
    industry: 'Automotive',
    contentType: 'Social Media Content',
    duration: '1:03',
    durationSeconds: 63,
    image: workAmazonAutoWorks,
    vimeoEmbedUrl: 'https://player.vimeo.com/video/1234611911?badge=0&autopause=0&player_id=0&app_id=58479&autoplay=1',
    vimeoTitle: 'Car Painting Process',
    vimeoPadding: '56.25% 0 0 0',
    description: "We produced an in-depth video showing the vehicle repair and professional car painting process at Amazon Selection Auto Works, showcasing expert bodywork preparation and spray booth finish.",
    filterCategories: ['All', 'Social Media Content'],
    metrics: [
      { label: 'Video Completion Rate', value: '62% full watch' },
      { label: 'Collision Quotes', value: '+84 repair jobs' },
      { label: 'Average Repair Ticket', value: 'KSh 65,000+' }
    ],
    deliverables: [
      'Cinematic 4K Spray Booth Timelapse Videography',
      'Accident Restoration Transformation Split-Screens',
      'Customer Delivery Reaction Clips',
      'High-Intent Google & Meta Retargeting Campaign'
    ],
    testimonial: {
      quote: "People trust us with luxury cars because the videos prove our paint booth standards and precision craftsmanship. It's our best sales tool.",
      author: 'George M.',
      role: 'Operations Director, Amazon Selection'
    }
  },
  {
    id: 'ajenda-kenya-id-advocacy',
    title: 'Ajenda Kenya – #SiasaYaID Nonprofit Carousel',
    client: 'Ajenda Kenya',
    industry: 'Nonprofit',
    contentType: 'Social Media Content',
    duration: '4 Slides',
    durationSeconds: 0,
    image: ajendaSlide1,
    carouselImages: [
      ajendaSlide1,
      ajendaSlide2,
      ajendaSlide3,
      ajendaSlide4
    ],
    carouselCaptions: [
      'Slide 1: Entering the ID Application Center doorway (#siasayaid).',
      'Slide 2: Bureaucratic delay – "Oyaa kijana, bado haijatoka. Rudi wiki ijayo tu."',
      'Slide 3: Extortion demand exposed – "Mkona Elff tano nyinyi? Kama hamna msizubae apo!"',
      'Slide 4: Youth solidarity & frustration – "Next week tena? Si ni miezi mitatu sai bro?"'
    ],
    tiktokUrl: 'https://www.tiktok.com/@ajendakenya/photo/7494226891407101190?image_index=2&is_from_webapp=1',
    description: "Created for Ajenda Kenya, a nonprofit organization. This 4-part illustrated educational comic carousel enlightens young people on how to apply for an ID, navigating delays, and standing against extortion (#SiasaYaID).",
    filterCategories: ['All', 'Social Media Content'],
    socialStats: {
      platform: 'tiktok',
      likes: '5.3k',
      comments: '225',
      shares: '710',
      bookmarks: '177',
      views: '148k+'
    },
    metrics: [
      { label: 'Likes', value: '5.3k' },
      { label: 'Comments', value: '225' },
      { label: 'Shares', value: '710' },
      { label: 'Bookmarks', value: '177' }
    ],
    deliverables: [
      'Authentic Sheng Scriptwriting & Dialogue Creation',
      'Character & Storyboard Comic Illustration',
      'TikTok & Instagram Educational Photo Carousel',
      'Youth Civic Rights & Anti-Extortion Awareness'
    ],
    testimonial: {
      quote: "The comic carousel made a bureaucratic civic rights topic relatable and viral among youth on TikTok. Young people engaged deeply with the dialogue and shared their own experiences.",
      author: 'Advocacy Team',
      role: 'Ajenda Kenya'
    }
  }
];

export type IndustryFilter = 'All Projects' | 'Hospitality' | 'Automotive' | 'Nonprofit';

const HOSPITALITY_TIKTOK_VIDEOS = {
  roomWalkthrough: {
    categoryTag: 'HOTEL ROOM TOUR · TIKTOK REEL',
    title: 'Room Walkthrough',
    caption:
      'The same room, two different moods. Enjoy the soft, warm glow of the evening or let the natural daylight brighten up your space.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7715762692744596756?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      'The same room, two different moods. Enjoy the soft, warm glow of the evening or let the natural daylight brighten up your space. At Coral, you can enjoy both. 📍 Shelly Beach Road, Likoni, Mombasa 📞 0702 222 133'
  },
  poolsideDining: {
    categoryTag: 'DINING EXPERIENCE · TIKTOK REEL',
    title: 'Poolside Evening Dining',
    caption:
      'There is something special about dining under warm lights, with the poolside setting adding to the experience.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7713944682761391380?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      'There is something special about dining under warm lights, with the poolside setting adding to the experience. Make your evenings at coral hotel a little more memorable. 📞0702222133'
  },
  familySunday: {
    categoryTag: 'EVENT PROMOTION · TIKTOK REEL',
    title: 'Family Sunday Recap',
    caption:
      'From the families who joined us to all the moments shared throughout the day, a lively recap of a special Family Sunday celebration.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7709095648183749894?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      "Coral Family Sunday was one for the books! ✨ From the families who joined us to all the moments shared throughout the day, it was lovely having everyone at Coral. Thank you for being part of it and making our first Family Sunday a special one. ❤️ Here's a recap of how we spent the day! 📍 Coral Hotel, Shelly Beach Road, Likoni, Mombasa."
  },
  locationDirections: {
    categoryTag: 'LOCATION GUIDE · TIKTOK REEL',
    title: 'Property Directions & Arrival',
    caption:
      'Getting here is easier when you know where to look — a clear route and landmark video guests can save for their next visit.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7704998778788400390?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      "Been wondering where exactly Coral Hotel is located? 📍 We've got you! We're along Shelly Beach Road, Likoni, Mombasa, just opposite Shelly Beach Hospital. Getting here is easier when you know where to look! Save this video for directions on your next visit. For enquiries and reservations, call 0702 222 133."
  },
  warmHospitality: {
    categoryTag: 'TEAM & SERVICE CULTURE · TIKTOK REEL',
    title: 'Warm Hospitality & Service',
    caption:
      'A little extra attention, a few laughs, and attentive service that makes every guest feel right at home.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7706499085460638996?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      'A little extra attention, a few laughs and service that makes you feel right at home. 😉 Make SOY your next dining stop. 📞 0795370000'
  },
  specialOccasions: {
    categoryTag: 'GUEST EXPERIENCES · TIKTOK REEL',
    title: 'Celebrations & Dining Moments',
    caption:
      'Some occasions call for more than just a meal — birthday surprises, date nights, special celebrations, and relaxed evenings with your favourite people.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7705361762324942100?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      'Some occasions call for more than just a meal. Think birthday surprises, date nights, special celebrations or a relaxed evening with your favourite people. SOY has just the setting for it. ❤️ For enquiries and deliveries, call us on 0795370000.'
  },
  guestEventFeedback: {
    categoryTag: 'EVENT TESTIMONIALS · TIKTOK REEL',
    title: 'Guest Event Feedback',
    caption:
      'A 10/10 experience, in our guests’ own words — capturing genuine post-event reactions that inspire future bookings.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7709149244912880917?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      'A 10/10 experience, in our guests own words! 🫠 Looking back at the Kasuku event, it’s lovely to see how much our guests enjoyed their time. When your guests leave happy, that says it all! let’s make your next event one your guests will be talking about, too. 📞0741 555 111 or 0702 221 5830'
  },
  holidaySeasonGetTogether: {
    categoryTag: 'SEASONAL CAMPAIGN · TIKTOK REEL',
    title: 'Festive Dining & Stays',
    caption:
      'December comes with more reasons to get together — celebrating restaurant gatherings and relaxing suite stays during the holiday season.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7716483131598998790?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle:
      'December comes with more reasons to get together. Whether it’s a visit to the restaurant or a stay at Ivory Suites, SOY has something to make the season worth enjoying. Happy Holidays! ✨🫠 SOY: 0795 370 000 Ivory Suites: 0712 455 155'
  },
  culinaryPresentation: {
    categoryTag: 'FOOD & BEVERAGE · TIKTOK REEL',
    title: 'Presentation Meets Preference',
    caption:
      'When presentation meets personal preference — playful, personality-driven culinary content made to spark engagement.',
    embedUrl:
      'https://www.tiktok.com/player/v1/7717155453599370516?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=1',
    iframeTitle: 'When presentation meets personal preference😂'
  }
};

export interface ClientLogoItem {
  id: string;
  name: string;
  logoSrc: string;
  alt: string;
  isCircular?: boolean;
}

export const CLIENT_LOGOS: ClientLogoItem[] = [
  {
    id: 'coral-by-ivory-hotels',
    name: 'Coral by Ivory Hotels',
    logoSrc: '/assets/aistudio/images__2__3f2ff3be.jpeg',
    alt: 'Coral by Ivory Hotels logo',
    isCircular: true
  },
  {
    id: 'soy-restaurant-cafe',
    name: 'Soy Restaurant & Café',
    logoSrc: '/assets/aistudio/images__1__2b29c296.jpeg',
    alt: 'Soy Restaurant & Café logo'
  },
  {
    id: 'armaan',
    name: 'Armaan',
    logoSrc: '/assets/aistudio/images_6b335eac.png',
    alt: 'Armaan brand logo'
  }
];

const INDUSTRY_FILTERS: { id: IndustryFilter; label: string; icon: React.ReactNode }[] = [
  { id: 'All Projects', label: 'All Projects', icon: <Grid2x2 className="w-4 h-4 shrink-0" /> },
  { id: 'Hospitality', label: 'Hospitality', icon: <Building2 className="w-4 h-4 shrink-0" /> },
  { id: 'Automotive', label: 'Automotive', icon: <Car className="w-4 h-4 shrink-0" /> },
  { id: 'Nonprofit', label: 'Nonprofit', icon: <Heart className="w-4 h-4 shrink-0" /> }
];

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  onBackToHome,
  onRequestAudit,
  onNavigate,
  initialCaseStudyId,
  onCaseStudyChange
}) => {
  // Resolve initial filter from optional deep-linked case study, otherwise default to All Projects
  const [activeFilter, setActiveFilter] = useState<IndustryFilter>(() => {
    if (initialCaseStudyId) {
      const matched = PROJECTS.find((p) => p.id === initialCaseStudyId);
      if (matched?.industry === 'Automotive') return 'Automotive';
      if (matched?.industry === 'Nonprofit') return 'Nonprofit';
    }
    return 'All Projects';
  });

  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(() => {
    if (initialCaseStudyId) {
      return PROJECTS.find((p) => p.id === initialCaseStudyId) || null;
    }
    return null;
  });
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [isAutoSliding, setIsAutoSliding] = useState<boolean>(true);
  const [cardSlideIndex, setCardSlideIndex] = useState<number>(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  // Preserve unused prop reference cleanly without side effects
  void onBackToHome;

  // Sync modal when initialCaseStudyId changes from URL / navigation
  useEffect(() => {
    if (initialCaseStudyId) {
      const match = PROJECTS.find((p) => p.id === initialCaseStudyId);
      if (match) {
        setActiveModalProject(match);
        setActiveSlideIndex(0);
        if (match.industry === 'Automotive') setActiveFilter('Automotive');
        else if (match.industry === 'Nonprofit') setActiveFilter('Nonprofit');
      }
    } else {
      setActiveModalProject(null);
    }
  }, [initialCaseStudyId]);

  // Auto-slide modal carousel every 3.8s when enabled
  useEffect(() => {
    if (!activeModalProject?.carouselImages || !isAutoSliding) return;
    const interval = setInterval(() => {
      setActiveSlideIndex((prev) => (prev < activeModalProject.carouselImages!.length - 1 ? prev + 1 : 0));
    }, 3800);
    return () => clearInterval(interval);
  }, [activeModalProject, isAutoSliding]);

  // Auto-slide card preview every 3.2s
  useEffect(() => {
    const interval = setInterval(() => {
      setCardSlideIndex((prev) => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // Keyboard ESC to close modals and arrows for carousel
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeProjectModal();
      } else if (activeModalProject?.carouselImages && activeModalProject.carouselImages.length > 0) {
        if (e.key === 'ArrowLeft') {
          setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : activeModalProject.carouselImages!.length - 1));
        } else if (e.key === 'ArrowRight') {
          setActiveSlideIndex((prev) => (prev < activeModalProject.carouselImages!.length - 1 ? prev + 1 : 0));
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalProject]);

  const openProjectModal = (project: ProjectItem) => {
    setActiveModalProject(project);
    setActiveSlideIndex(0);
    setIsAutoSliding(true);
    if (onCaseStudyChange) {
      onCaseStudyChange(project.id);
    }
  };

  const closeProjectModal = () => {
    setActiveModalProject(null);
    if (onCaseStudyChange) {
      onCaseStudyChange(null);
    }
  };

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.industry === activeFilter);

  const orderedTikTokVideos = [
    HOSPITALITY_TIKTOK_VIDEOS.specialOccasions,
    HOSPITALITY_TIKTOK_VIDEOS.guestEventFeedback,
    HOSPITALITY_TIKTOK_VIDEOS.holidaySeasonGetTogether,
    HOSPITALITY_TIKTOK_VIDEOS.culinaryPresentation,
    HOSPITALITY_TIKTOK_VIDEOS.roomWalkthrough,
    HOSPITALITY_TIKTOK_VIDEOS.poolsideDining,
    HOSPITALITY_TIKTOK_VIDEOS.familySunday,
    HOSPITALITY_TIKTOK_VIDEOS.locationDirections,
    HOSPITALITY_TIKTOK_VIDEOS.warmHospitality
  ];

  const showHospitalityGallery = activeFilter === 'Hospitality' || activeFilter === 'All Projects';
  const showCrossIndustryProjects =
    activeFilter === 'All Projects' || activeFilter === 'Automotive' || activeFilter === 'Nonprofit';

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 pb-16 md:pb-0">
      {/* Top Navigation */}
      <Navbar
        activeSection="portfolio"
        onRequestAudit={onRequestAudit}
        onNavigate={onNavigate}
        ctaLabel="Let's Talk"
        ctaVariant="orange"
      />

      <main className="flex-1">
        {/* Hero Section: Deep Navy Backdrop with Luxury Fine Dining Visual */}
        <section className="relative w-full overflow-hidden bg-[#071028]">
          {/* Background Fine Dining Photography (Right-weighted composition) */}
          <div className="absolute inset-0">
            <img
              src={hospHeroCandlelight}
              alt="Candlelit hotel fine dining table with wine glasses and floral arrangements"
              className="w-full h-full object-cover object-center sm:object-right scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Measured Directional Navy Gradient Scrim preserving >7:1 contrast on left text */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #071028 0%, rgba(7, 16, 40, 0.96) 36%, rgba(7, 16, 40, 0.72) 64%, rgba(7, 16, 40, 0.22) 100%)'
              }}
            />
            <div
              className="absolute inset-0 sm:hidden"
              style={{
                background:
                  'linear-gradient(180deg, rgba(7, 16, 40, 0.85) 0%, rgba(7, 16, 40, 0.78) 60%, rgba(7, 16, 40, 0.92) 100%)'
              }}
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
            <div className="max-w-2xl">
              {/* Prominent Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-[58px] font-extrabold text-white tracking-tight leading-[1.06] mb-4 text-balance">
                Our Work
              </h1>

              {/* Copper/Orange Accent Rule */}
              <div className="h-1 w-24 bg-gradient-to-r from-[#F7931E] to-transparent rounded-full mb-5" />

              {/* Subtitle */}
              <p className="text-slate-200 text-base sm:text-lg lg:text-[19px] leading-relaxed max-w-xl font-normal">
                We create engaging content that showcases{' '}
                <span className="font-semibold text-white">exceptional experiences</span>, from dining and events to the people behind the brand.
              </p>
            </div>
          </div>
        </section>

        {/* Industry Navigation / Filters Bar */}
        <section className="bg-white border-b border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-5">
            <div
              role="tablist"
              aria-label="Filter portfolio by industry"
              className="flex items-center gap-2.5 sm:gap-3 overflow-x-auto pb-1 scrollbar-none"
            >
              {INDUSTRY_FILTERS.map((filter) => {
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'bg-[#F7931E] text-[#071028] shadow-sm shadow-amber-500/20 border border-[#F7931E]'
                        : 'bg-white text-[#0B132B] border border-slate-200 hover:border-[#F7931E]/60 hover:bg-amber-50/40'
                    }`}
                  >
                    <span className={isActive ? 'text-[#071028]' : 'text-[#0B132B]'}>{filter.icon}</span>
                    <span>{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Content Gallery */}
        <section className="py-8 sm:py-10 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {!showHospitalityGallery && showCrossIndustryProjects && (
              <div className="mb-6">
                <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#C25E00] mb-1.5">
                  {activeFilter.toUpperCase()} PORTFOLIO
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight">
                  {activeFilter} Campaigns
                </h2>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {showHospitalityGallery &&
                orderedTikTokVideos.map((video) => (
                  <div
                    key={video.embedUrl}
                    className="bg-[#FAF9F6] rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col items-center text-center"
                  >
                    <div className="max-w-md space-y-3 mb-6">
                      <div className="inline-flex items-center justify-center gap-3">
                        <span className="h-px w-6 bg-[#F7931E]" aria-hidden="true" />
                        <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C25E00]">
                          {video.categoryTag}
                        </p>
                        <span className="h-px w-6 bg-[#F7931E]" aria-hidden="true" />
                      </div>

                      <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight leading-tight text-balance">
                        {video.title}
                      </h2>

                      <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                        &ldquo;{video.caption}&rdquo;
                      </p>
                    </div>

                    <div className="flex-1 w-full flex items-center justify-center">
                      <div className="w-[325px] max-w-full overflow-hidden rounded-xl bg-black">
                        <iframe
                          height={578}
                          width={325}
                          src={video.embedUrl}
                          frameBorder={0}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                          title={video.iframeTitle}
                          allowFullScreen
                          loading="lazy"
                          className="block w-full max-w-[325px] h-[578px] border-0"
                        />
                      </div>
                    </div>
                  </div>
                ))}

              {showCrossIndustryProjects &&
                filteredProjects.map((project) => {
                  const inlineVimeoUrl = project.vimeoEmbedUrl
                    ? project.vimeoEmbedUrl.replace('autoplay=1', 'autoplay=0')
                    : undefined;
                  const isVerticalVideo = project.vimeoPadding?.startsWith('177');

                  return (
                    <div
                      key={project.id}
                      className="bg-[#FAF9F6] rounded-2xl border border-slate-200/90 p-6 sm:p-8 flex flex-col items-center text-center"
                    >
                      <div className="max-w-md space-y-3 mb-6">
                        <div className="inline-flex items-center justify-center gap-3">
                          <span className="h-px w-6 bg-[#F7931E]" aria-hidden="true" />
                          <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C25E00]">
                            {project.industry} · {project.contentType}
                          </p>
                          <span className="h-px w-6 bg-[#F7931E]" aria-hidden="true" />
                        </div>

                        <h3
                          onClick={() => openProjectModal(project)}
                          className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] hover:text-[#C25E00] transition-colors tracking-tight leading-tight text-balance cursor-pointer"
                        >
                          {project.title}
                        </h3>

                        <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                          &ldquo;{project.description}&rdquo;
                        </p>
                      </div>

                      <div className="flex-1 w-full flex flex-col items-center justify-center">
                        {inlineVimeoUrl ? (
                          <div
                            className={`max-w-full overflow-hidden rounded-xl bg-black ${
                              isVerticalVideo ? 'w-[325px]' : 'w-full max-w-[540px] aspect-video'
                            }`}
                          >
                            <iframe
                              src={inlineVimeoUrl}
                              frameBorder={0}
                              allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              title={project.vimeoTitle || project.title}
                              allowFullScreen
                              loading="lazy"
                              className={
                                isVerticalVideo
                                  ? 'block w-full max-w-[325px] h-[578px] border-0'
                                  : 'block w-full h-full border-0'
                              }
                            />
                          </div>
                        ) : project.carouselImages ? (
                          <div className="w-[325px] sm:w-[360px] max-w-full space-y-3">
                            <div
                              onClick={() => openProjectModal(project)}
                              className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#EAE3D2] cursor-pointer select-none group"
                            >
                              <div
                                className="flex w-full h-full transition-transform duration-700 ease-out will-change-transform"
                                style={{ transform: `translateX(-${cardSlideIndex * 100}%)` }}
                              >
                                {project.carouselImages.map((imgSrc, idx) => (
                                  <div
                                    key={idx}
                                    className="w-full h-full shrink-0 flex items-center justify-center bg-[#EAE3D2]"
                                  >
                                    <img
                                      src={imgSrc}
                                      alt={`${project.title} slide ${idx + 1}`}
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                      loading="lazy"
                                    />
                                  </div>
                                ))}
                              </div>

                              <div className="absolute left-2.5 top-2.5 px-2.5 py-0.5 rounded-md bg-[#0B132B]/90 backdrop-blur-xs text-white text-[11px] font-bold border border-white/20 flex items-center gap-1.5 shadow-sm">
                                <Layers className="w-3 h-3 text-[#F7931E]" />
                                <span>Carousel</span>
                              </div>

                              <div className="absolute bottom-2.5 inset-x-0 z-20 flex items-center justify-center gap-1.5">
                                {project.carouselImages.map((_, idx) => (
                                  <button
                                    key={idx}
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setCardSlideIndex(idx);
                                    }}
                                    className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                      cardSlideIndex === idx
                                        ? 'w-5 bg-white shadow-xs'
                                        : 'w-1.5 bg-white/60 hover:bg-white'
                                    }`}
                                    aria-label={`Slide ${idx + 1}`}
                                  />
                                ))}
                              </div>
                            </div>

                            {project.socialStats && (
                              <div className="flex items-center justify-between text-xs text-slate-700 bg-white rounded-xl border border-slate-200/80 px-4 py-2.5">
                                <div className="flex items-center gap-1.5 font-bold text-slate-800 tabular-nums" title="Likes">
                                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                                  <span>{project.socialStats.likes}</span>
                                </div>
                                <div className="flex items-center gap-1.5 font-bold text-slate-800 tabular-nums" title="Comments">
                                  <MessageCircle className="w-3.5 h-3.5 fill-sky-100 text-sky-600" />
                                  <span>{project.socialStats.comments}</span>
                                </div>
                                <div className="flex items-center gap-1.5 font-bold text-slate-800 tabular-nums" title="Shares">
                                  <Share2 className="w-3.5 h-3.5 text-emerald-600" />
                                  <span>{project.socialStats.shares}</span>
                                </div>
                                <div className="flex items-center gap-1.5 font-bold text-slate-800 tabular-nums" title="Bookmarks">
                                  <Bookmark className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                                  <span>{project.socialStats.bookmarks}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <div
                            onClick={() => openProjectModal(project)}
                            className="w-full max-w-[540px] aspect-video overflow-hidden rounded-xl bg-slate-100 cursor-pointer"
                          >
                            <img
                              src={project.image}
                              alt={project.title}
                              className="w-full h-full object-cover"
                              loading="lazy"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        </section>

        {/* Client Logo Portfolio Section */}
        <section className="py-10 sm:py-12 bg-[#FAF9F6] border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">
              <div className="inline-flex items-center justify-center gap-3 mb-2">
                <span className="h-px w-8 bg-[#F7931E]/80" aria-hidden="true" />
                <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C25E00]">
                  CLIENT PORTFOLIO
                </p>
                <span className="h-px w-8 bg-[#F7931E]/80" aria-hidden="true" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight">
                Brands We&apos;ve Worked With
              </h2>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-8">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.id}
                  className={`overflow-hidden flex items-center justify-center transition-transform duration-300 hover:scale-105 ${
                    client.isCircular
                      ? 'w-36 h-36 sm:w-40 sm:h-40 rounded-full shadow-xs'
                      : 'w-40 h-40 sm:w-44 sm:h-44 rounded-xl bg-white border border-slate-200/80 shadow-2xs'
                  }`}
                >
                  <img
                    src={client.logoSrc}
                    alt={client.alt}
                    className={`w-full h-full ${
                      client.isCircular ? 'object-cover scale-[1.03]' : 'object-cover'
                    }`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Interactive Project Video & Details Modal (for Automotive & Nonprofit case studies) */}
      {activeModalProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={closeProjectModal}
        >
          <div
            className="relative w-full max-w-3xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold uppercase tracking-wider text-[#C25E00]">
                  {activeModalProject.industry}
                </span>
                <span className="text-slate-300">·</span>
                <span className="text-[#0B132B] font-semibold">
                  {activeModalProject.contentType}
                </span>
                <span className="text-slate-500 font-medium hidden sm:inline">
                  · <strong className="text-slate-700">{activeModalProject.client}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={closeProjectModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
                aria-label="Close project modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-6">
              {/* Photo Carousel for Ajenda Kenya */}
              {activeModalProject.carouselImages && activeModalProject.carouselImages.length > 0 && (
                <div className="space-y-4">
                  <div
                    className="relative aspect-square max-w-md sm:max-w-lg mx-auto rounded-2xl overflow-hidden bg-stone-900 shadow-xl border border-slate-300 group select-none cursor-grab active:cursor-grabbing"
                    onMouseEnter={() => setIsAutoSliding(false)}
                    onMouseLeave={() => setIsAutoSliding(true)}
                    onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
                    onTouchEnd={(e) => {
                      if (touchStartX === null) return;
                      const diff = touchStartX - e.changedTouches[0].clientX;
                      const total = activeModalProject.carouselImages!.length;
                      if (diff > 45) {
                        setActiveSlideIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
                      } else if (diff < -45) {
                        setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
                      }
                      setTouchStartX(null);
                    }}
                    onMouseDown={(e) => setTouchStartX(e.clientX)}
                    onMouseUp={(e) => {
                      if (touchStartX === null) return;
                      const diff = touchStartX - e.clientX;
                      const total = activeModalProject.carouselImages!.length;
                      if (diff > 45) {
                        setActiveSlideIndex((prev) => (prev < total - 1 ? prev + 1 : 0));
                      } else if (diff < -45) {
                        setActiveSlideIndex((prev) => (prev > 0 ? prev - 1 : total - 1));
                      }
                      setTouchStartX(null);
                    }}
                  >
                    <div
                      className="flex w-full h-full transition-transform duration-500 ease-out will-change-transform"
                      style={{ transform: `translateX(-${activeSlideIndex * 100}%)` }}
                    >
                      {activeModalProject.carouselImages.map((imgSrc, idx) => (
                        <div key={idx} className="w-full h-full shrink-0 flex items-center justify-center bg-[#EAE3D2]">
                          <img
                            src={imgSrc}
                            alt={`${activeModalProject.title} slide ${idx + 1}`}
                            className="w-full h-full object-contain pointer-events-none select-none"
                            draggable={false}
                          />
                        </div>
                      ))}
                    </div>

                    {activeModalProject.tiktokUrl && (
                      <a
                        href={activeModalProject.tiktokUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="absolute top-3 right-3 z-20 px-3 py-1.5 rounded-full bg-black/75 hover:bg-black text-white text-xs font-semibold backdrop-blur-md border border-white/20 flex items-center gap-1.5 shadow-lg transition-all hover:scale-105 cursor-pointer"
                        title="View Live Post on TikTok"
                      >
                        <span>Live Post</span>
                        <ExternalLink className="w-3.5 h-3.5 text-white/90" />
                      </a>
                    )}

                    <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-2 z-10 pointer-events-none">
                      {activeModalProject.carouselImages.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveSlideIndex(idx);
                          }}
                          className={`pointer-events-auto h-2 rounded-full transition-all duration-300 cursor-pointer ${
                            activeSlideIndex === idx ? 'w-7 bg-white shadow-sm' : 'w-2 bg-white/50 hover:bg-white/80'
                          }`}
                          aria-label={`Go to slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-2 sm:gap-3 overflow-x-auto py-1">
                    {activeModalProject.carouselImages.map((imgSrc, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveSlideIndex(idx)}
                        className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer shrink-0 ${
                          activeSlideIndex === idx
                            ? 'border-[#0B132B] ring-2 ring-[#0B132B]/20 scale-105 shadow-md'
                            : 'border-slate-200 opacity-60 hover:opacity-100 hover:border-slate-400'
                        }`}
                      >
                        <img src={imgSrc} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                        <div className="absolute bottom-0 inset-x-0 bg-black/60 text-white text-[9px] font-bold text-center py-0.5 tabular-nums">
                          #{idx + 1}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Embedded Vimeo Player */}
              {activeModalProject.vimeoEmbedUrl && (
                <div className="space-y-3">
                  <div
                    className={`relative w-full ${
                      activeModalProject.vimeoPadding?.startsWith('177') ? 'max-w-sm sm:max-w-md mx-auto' : 'mx-auto'
                    } rounded-2xl overflow-hidden bg-black shadow-xl border border-slate-800`}
                  >
                    <div style={{ padding: activeModalProject.vimeoPadding || '56.25% 0 0 0', position: 'relative' }}>
                      <iframe
                        src={activeModalProject.vimeoEmbedUrl}
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                        title={activeModalProject.vimeoTitle || activeModalProject.title}
                        className="rounded-2xl"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-snug mb-2">
                  {activeModalProject.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{activeModalProject.description}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer onNavigate={onNavigate} onRequestAudit={onRequestAudit} />
    </div>
  );
};
