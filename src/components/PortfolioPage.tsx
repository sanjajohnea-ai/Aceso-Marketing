import React, { useState, useEffect } from 'react';
import {
  X,
  Play,
  Layers,
  ExternalLink,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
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

// Hospitality & Hotels portfolio assets
import hospHeroCandlelight from '../assets/images/hosp_hero_candlelight.jpg';
import workGreenhouseFood from '../assets/images/work_greenhouse_food_1791618233658.jpg';
import hospEventFloral from '../assets/images/hosp_event_floral.jpg';
import hospStaffTeam2 from '../assets/images/hosp_staff_team2.jpg';
import hospLocationSuite from '../assets/images/hosp_location_suite.jpg';
import hospGuestToast from '../assets/images/hosp_guest_toast.jpg';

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

export interface HospitalityContentCategory {
  id: string;
  title: string;
  tagline: string;
  image: string;
  imageAlt: string;
  summary: string;
  contentFormats: string[];
  row: 'primary' | 'secondary';
}

// Structured, easily extensible hospitality content gallery data
export const HOSPITALITY_CONTENT_CATEGORIES: HospitalityContentCategory[] = [
  {
    id: 'food-beverage',
    title: 'Food & Beverage',
    tagline: 'Behind-the-scenes kitchen magic',
    image: workGreenhouseFood,
    imageAlt: 'Plated gourmet main dish with herbs and red wine in a dimly lit hotel restaurant',
    summary:
      'Appetite-driven reels and culinary photography crafted to turn casual scrollers into booked tables.',
    contentFormats: [
      'Behind-the-scenes kitchen videos',
      'Food preparation and presentation',
      'Restaurant dishes and menu highlights'
    ],
    row: 'primary'
  },
  {
    id: 'event-promotion',
    title: 'Event Promotion',
    tagline: 'Unforgettable moments',
    image: hospEventFloral,
    imageAlt: 'Hotel banquet dining table set with floral centerpiece and crystal glassware',
    summary:
      'High-energy visual coverage and pre-event teasers designed to sell out venues, conferences, and private celebrations.',
    contentFormats: [
      'Hotel events',
      'Conferences and corporate functions',
      'Celebrations and entertainment',
      'Event setup and highlights'
    ],
    row: 'primary'
  },
  {
    id: 'staff-entertainment',
    title: 'Staff Entertainment',
    tagline: 'A great place to work',
    image: hospStaffTeam2,
    imageAlt: 'Smiling hospitality team members standing together behind a service counter',
    summary:
      'Warm, human-first storytelling that celebrates the hospitality team behind every memorable guest stay.',
    contentFormats: [
      'Staff activities',
      'Team culture',
      'Employee engagement and entertainment'
    ],
    row: 'secondary'
  },
  {
    id: 'location-showcase',
    title: 'Location Showcase',
    tagline: 'Experience our spaces',
    image: hospLocationSuite,
    imageAlt: 'Boutique hotel bedroom suite with warm timber accents and sunlit garden terrace doors',
    summary:
      'Smooth walkthrough videos and architectural frames that let future guests picture themselves on property before they book.',
    contentFormats: [
      'Hotel rooms and facilities',
      'Restaurant interiors',
      'Outdoor spaces and amenities',
      'General property tours'
    ],
    row: 'secondary'
  },
  {
    id: 'customer-reviews',
    title: 'Customer Reviews',
    tagline: 'Real guest experiences',
    image: hospGuestToast,
    imageAlt: 'Restaurant guests raising chilled glasses in a toast over a sunlit table',
    summary:
      'Authentic guest stories and short-form video testimonials that build immediate social proof and booking confidence.',
    contentFormats: [
      'Guest experiences',
      'Customer testimonials',
      'Short review videos'
    ],
    row: 'secondary'
  }
];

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
  // Resolve initial filter from optional deep-linked case study, otherwise default to Hospitality
  const [activeFilter, setActiveFilter] = useState<IndustryFilter>(() => {
    if (initialCaseStudyId) {
      const matched = PROJECTS.find((p) => p.id === initialCaseStudyId);
      if (matched?.industry === 'Automotive') return 'Automotive';
      if (matched?.industry === 'Nonprofit') return 'Nonprofit';
    }
    return 'Hospitality';
  });

  const [activeCategoryModal, setActiveCategoryModal] = useState<HospitalityContentCategory | null>(null);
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
        setActiveCategoryModal(null);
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

  const primaryHospitalityCategories = HOSPITALITY_CONTENT_CATEGORIES.filter((c) => c.row === 'primary');
  const secondaryHospitalityCategories = HOSPITALITY_CONTENT_CATEGORIES.filter((c) => c.row === 'secondary');

  const filteredProjects =
    activeFilter === 'All Projects'
      ? PROJECTS
      : PROJECTS.filter((project) => project.industry === activeFilter);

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
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Hospitality Content Gallery (2 Larger Cards + 3 Smaller Cards) */}
            {showHospitalityGallery && (
              <div>
                {/* Row 1: Two Larger Editorial Video-First Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {primaryHospitalityCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategoryModal(category)}
                      className="group relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#0B132B] border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7931E]"
                    >
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        loading="eager"
                        referrerPolicy="no-referrer"
                      />

                      {/* Measured Scrim for Guaranteed Contrast */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060E23]/92 via-[#060E23]/35 to-black/15 group-hover:via-[#060E23]/45 transition-colors duration-300 pointer-events-none" />

                      {/* Centered Play Icon for Video Content */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-black/35 backdrop-blur-xs border-2 border-white/95 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-[#F7931E] group-hover:border-[#F7931E] transition-all duration-300">
                          <Play className="w-6 h-6 sm:w-7 sm:h-7 text-white fill-white ml-1 group-hover:text-[#071028] group-hover:fill-[#071028] transition-colors" />
                        </span>
                      </div>

                      {/* Bottom Category Title, Supporting Line & Arrow */}
                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 pointer-events-none">
                        <div>
                          <h2 className="text-lg sm:text-[22px] font-bold text-white tracking-tight leading-snug">
                            {category.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-slate-200 mt-0.5 font-normal">
                            {category.tagline}
                          </p>
                        </div>
                        <span className="w-9 h-9 rounded-full border border-white/60 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-[#071028] group-hover:border-white transition-all duration-200">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Row 2: Three Balanced Editorial Video-First Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                  {secondaryHospitalityCategories.map((category) => (
                    <button
                      key={category.id}
                      type="button"
                      onClick={() => setActiveCategoryModal(category)}
                      className="group relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-[#0B132B] border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7931E]"
                    >
                      <img
                        src={category.image}
                        alt={category.imageAlt}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.04] transition-transform duration-500 ease-out"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />

                      {/* Measured Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#060E23]/92 via-[#060E23]/35 to-black/15 group-hover:via-[#060E23]/45 transition-colors duration-300 pointer-events-none" />

                      {/* Centered Play Icon for Video Content */}
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <span className="w-14 h-14 rounded-full bg-black/35 backdrop-blur-xs border-2 border-white/95 flex items-center justify-center shadow-xl group-hover:scale-110 group-hover:bg-[#F7931E] group-hover:border-[#F7931E] transition-all duration-300">
                          <Play className="w-5 h-5 text-white fill-white ml-0.5 group-hover:text-[#071028] group-hover:fill-[#071028] transition-colors" />
                        </span>
                      </div>

                      {/* Bottom Category Title, Supporting Line & Arrow */}
                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3 pointer-events-none">
                        <div>
                          <h2 className="text-base sm:text-lg font-bold text-white tracking-tight leading-snug">
                            {category.title}
                          </h2>
                          <p className="text-xs sm:text-[13px] text-slate-200 mt-0.5 font-normal">
                            {category.tagline}
                          </p>
                        </div>
                        <span className="w-8 h-8 rounded-full border border-white/60 flex items-center justify-center text-white shrink-0 group-hover:bg-white group-hover:text-[#071028] group-hover:border-white transition-all duration-200">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Portfolio Case Study Cards (Shown for Automotive, Nonprofit, and All Projects) */}
            {showCrossIndustryProjects && (
              <div className={showHospitalityGallery ? 'pt-6 border-t border-slate-200/80' : ''}>
                {showHospitalityGallery && (
                  <div className="mb-6">
                    <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#C25E00] mb-1.5">
                      CLIENT WORK ACROSS INDUSTRIES
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight">
                      Selected Campaigns &amp; Case Studies
                    </h2>
                  </div>
                )}

                {!showHospitalityGallery && (
                  <div className="mb-6">
                    <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#C25E00] mb-1.5">
                      {activeFilter.toUpperCase()} PORTFOLIO
                    </p>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B132B] tracking-tight">
                      {activeFilter} Campaigns
                    </h2>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
                  {filteredProjects.map((project) => (
                    <div
                      key={project.id}
                      className="bg-white rounded-xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col group"
                    >
                      {/* Thumbnail with Video Play Overlay / Carousel Overlay */}
                      <div
                        onClick={() => openProjectModal(project)}
                        className="relative aspect-video w-full overflow-hidden bg-slate-100 cursor-pointer select-none"
                      >
                        {project.carouselImages ? (
                          <div className="w-full h-full overflow-hidden relative bg-[#EAE3D2]">
                            <div
                              className="flex w-full h-full transition-transform duration-700 ease-out will-change-transform"
                              style={{ transform: `translateX(-${cardSlideIndex * 100}%)` }}
                            >
                              {project.carouselImages.map((imgSrc, idx) => (
                                <div key={idx} className="w-full h-full shrink-0 flex items-center justify-center bg-[#EAE3D2]">
                                  <img
                                    src={imgSrc}
                                    alt={`${project.title} slide ${idx + 1}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                                    loading="lazy"
                                  />
                                </div>
                              ))}
                            </div>

                            {/* Slide Indicators */}
                            <div className="absolute bottom-2.5 left-2.5 z-20 flex items-center gap-1.5">
                              {project.carouselImages.map((_, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setCardSlideIndex(idx);
                                  }}
                                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                                    cardSlideIndex === idx ? 'w-4 bg-white shadow-xs' : 'w-1.5 bg-white/60 hover:bg-white'
                                  }`}
                                  aria-label={`Slide ${idx + 1}`}
                                />
                              ))}
                            </div>
                          </div>
                        ) : (
                          <img
                            src={project.image}
                            alt={project.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                            loading="lazy"
                            referrerPolicy="no-referrer"
                          />
                        )}

                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors pointer-events-none" />

                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/60 backdrop-blur-xs border-2 border-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-[#F7931E] group-hover:border-[#F7931E] transition-all duration-300">
                            {project.carouselImages ? (
                              <Layers className="w-5 h-5 sm:w-6 sm:h-6 text-white group-hover:text-[#071028]" />
                            ) : (
                              <Play className="w-5 h-5 sm:w-6 sm:h-6 text-white ml-0.5 fill-white group-hover:text-[#071028] group-hover:fill-[#071028]" />
                            )}
                          </div>
                        </div>

                        {project.carouselImages && (
                          <div className="absolute left-2.5 top-2.5 px-2.5 py-0.5 rounded-md bg-[#0B132B]/90 backdrop-blur-xs text-white text-[11px] font-bold border border-white/20 flex items-center gap-1.5 shadow-sm">
                            <Layers className="w-3 h-3 text-[#F7931E]" />
                            <span>Carousel</span>
                          </div>
                        )}

                        <div className="absolute right-2.5 bottom-2.5 px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-xs text-white text-[11px] sm:text-xs font-semibold tracking-wider tabular-nums shadow-xs pointer-events-none">
                          {project.duration}
                        </div>
                      </div>

                      {/* Card Content */}
                      <div className="p-5 sm:p-6 flex-1 flex flex-col">
                        <div className="flex items-center gap-2 mb-2.5 text-xs font-semibold">
                          <span className="text-[#C25E00] uppercase tracking-wider">{project.industry}</span>
                          <span className="text-slate-300">·</span>
                          <span className="text-slate-600">{project.contentType}</span>
                        </div>

                        <h3
                          onClick={() => openProjectModal(project)}
                          className="text-base sm:text-lg font-bold text-[#0B132B] group-hover:text-[#C25E00] transition-colors leading-snug mb-2 cursor-pointer line-clamp-2"
                        >
                          {project.title}
                        </h3>

                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal flex-1">
                          {project.description}
                        </p>

                        {project.socialStats && (
                          <div className="mt-4 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs text-slate-700 bg-slate-50/80 -mx-5 -mb-5 sm:-mx-6 sm:-mb-6 px-4 sm:px-5 py-3">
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
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Client Logo Portfolio Section */}
        <section className="py-12 sm:py-16 bg-[#FAF9F6] border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <div className="inline-flex items-center justify-center gap-3 mb-2.5">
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

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-7 max-w-5xl mx-auto">
              {CLIENT_LOGOS.map((client) => (
                <div
                  key={client.id}
                  className="bg-white rounded-xl border border-slate-200/90 p-6 sm:p-8 flex flex-col items-center justify-center shadow-2xs hover:shadow-md hover:border-[#F7931E]/50 transition-all duration-300 group"
                >
                  <div className="w-full h-32 sm:h-36 flex items-center justify-center">
                    <div
                      className={`flex items-center justify-center overflow-hidden ${
                        client.isCircular
                          ? 'w-32 h-32 sm:w-36 sm:h-36 rounded-full'
                          : 'w-full h-full'
                      }`}
                    >
                      <img
                        src={client.logoSrc}
                        alt={client.alt}
                        className={`max-w-full max-h-full transition-transform duration-300 group-hover:scale-105 ${
                          client.isCircular
                            ? 'w-full h-full object-cover scale-[1.03]'
                            : 'object-contain'
                        }`}
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm font-semibold text-slate-600 text-center tracking-tight">
                    {client.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Interactive Hospitality Content Category Modal */}
      {activeCategoryModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/75 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setActiveCategoryModal(null)}
        >
          <div
            className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-[#071028] text-white">
              <div className="flex items-center gap-2.5 text-xs font-bold tracking-wider uppercase text-[#F7931E]">
                <span>Hospitality Content</span>
                <span className="text-slate-500">·</span>
                <span className="text-slate-200">{activeCategoryModal.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCategoryModal(null)}
                className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close category showcase"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-6">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#0B132B] border border-slate-200">
                <img
                  src={activeCategoryModal.image}
                  alt={activeCategoryModal.imageAlt}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-white">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#F7931E]">
                    Short-Form Video &amp; Photography
                  </span>
                  <span className="text-xs text-slate-200">{activeCategoryModal.tagline}</span>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-extrabold text-[#0B132B] tracking-tight mb-2">
                  {activeCategoryModal.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {activeCategoryModal.summary}
                </p>
              </div>

              <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200/80">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0B132B] mb-3">
                  What We Produce In This Category
                </p>
                <ul className="space-y-2.5">
                  {activeCategoryModal.contentFormats.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-[#F7931E] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setActiveCategoryModal(null);
                    onNavigate('contact');
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-full bg-[#F7931E] hover:bg-[#E07F0F] text-[#071028] text-sm font-bold transition-colors cursor-pointer"
                >
                  <span>Get in Touch</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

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
