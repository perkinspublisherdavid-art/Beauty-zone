/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, FormEvent } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Mail, 
  Calendar, 
  User, 
  Clock, 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  Star, 
  ChevronRight, 
  Filter, 
  Compass, 
  Activity, 
  Hourglass, 
  ArrowRight, 
  BookOpen, 
  Smile, 
  X,
  XCircle,
  CheckCircle,
  Award,
  BookMarked,
  FileText
} from 'lucide-react';
import { TREATMENTS, PRACTITIONERS, TESTIMONIALS, BLOG_ARTICLES, QUIZ_QUESTIONS } from './data';
import { Treatment, Practitioner, Testimonial, BlogArticle } from './types';

export default function App() {
  // Navigation active tab/section
  const [activeNav, setActiveNav] = useState('home');

  // Search & Filters for Treatments
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTarget, setSelectedTarget] = useState<string>('all');

  // Interactive Detailed Treatment Modal/Selection
  const [selectedDetailTreatment, setSelectedDetailTreatment] = useState<Treatment | null>(null);

  // Diagnostic Assistant Quiz State
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});
  const [quizScoreCalculated, setQuizScoreCalculated] = useState(false);
  const [recommendedTreatments, setRecommendedTreatments] = useState<Treatment[]>([]);

  // Blog Article Modal/Reading Session
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  // Elite Consultation Booking State
  const [bookingTreatmentId, setBookingTreatmentId] = useState<string>(TREATMENTS[0].id);
  const [bookingPractitionerId, setBookingPractitionerId] = useState<string>('any');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingTimeSlot, setBookingTimeSlot] = useState<string>('');
  const [bookingName, setBookingName] = useState<string>('');
  const [bookingEmail, setBookingEmail] = useState<string>('');
  const [bookingPhone, setBookingPhone] = useState<string>('');
  const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);
  const [bookingError, setBookingError] = useState<string>('');

  // Local Time & Clinic Status (Interactive Header Detail)
  const [currentLondonTime, setCurrentLondonTime] = useState<string>('');
  const [isClinicOpen, setIsClinicOpen] = useState<boolean>(true);

  useEffect(() => {
    // Generate simulated live London time in 24 hr format
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Europe/London',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      };
      const formatted = new Intl.DateTimeFormat('en-GB', options).format(new Date());
      setCurrentLondonTime(formatted);

      // Clinic is physically open 08:30 to 19:30 London time
      const hour = parseInt(formatted.split(':')[0], 10);
      const is_open = hour >= 8 && hour < 20;
      setIsClinicOpen(is_open);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Filtered Treatments logic
  const filteredTreatments = useMemo(() => {
    return TREATMENTS.filter(treatment => {
      // Search term match
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        treatment.name.toLowerCase().includes(query) ||
        treatment.shortDescription.toLowerCase().includes(query) ||
        treatment.longDescription.toLowerCase().includes(query) ||
        treatment.benefits.some(b => b.toLowerCase().includes(query));

      // Category filter match
      const matchesCategory = selectedCategory === 'all' || treatment.category === selectedCategory;

      // Target filter match
      const matchesTarget = selectedTarget === 'all' || treatment.target === selectedTarget;

      return matchesSearch && matchesCategory && matchesTarget;
    });
  }, [searchQuery, selectedCategory, selectedTarget]);

  // Quiz submission & recommendations logic
  const handleAnswerQuiz = (questionId: string, answerValue: string) => {
    setQuizAnswers(prev => ({
      ...prev,
      [questionId]: answerValue
    }));
  };

  const calculateRecommendations = () => {
    if (Object.keys(quizAnswers).length < QUIZ_QUESTIONS.length) {
      alert("Please answer all diagnostic questions in order to receive your precise recommendation.");
      return;
    }

    // Tally weights
    const categoryScores: Record<string, number> = { medical: 0, beauty: 0, alternative: 0 };
    const treatmentScores: Record<string, number> = {};

    // Initialize all treatment scores to 0
    TREATMENTS.forEach(t => { treatmentScores[t.id] = 0; });

    // Iterate through answers
    QUIZ_QUESTIONS.forEach(question => {
      const selectedValue = quizAnswers[question.id];
      const selectedOption = question.options.find(opt => opt.value === selectedValue);

      if (selectedOption) {
        // Apply category weights
        if (selectedOption.categoryWeight) {
          Object.entries(selectedOption.categoryWeight).forEach(([cat, weight]) => {
            if (cat in categoryScores) {
              categoryScores[cat] += weight;
            }
          });
        }
        // Apply treatment weights
        if (selectedOption.treatmentWeight) {
          Object.entries(selectedOption.treatmentWeight).forEach(([treatmentId, weight]) => {
            if (treatmentId in treatmentScores) {
              treatmentScores[treatmentId] += weight;
            }
          });
        }
      }
    });

    // Score treatments based on their category
    TREATMENTS.forEach(t => {
      const catWeight = categoryScores[t.category] || 0;
      treatmentScores[t.id] += catWeight;
    });

    // Sort treatments by score descending
    const sortedTreatments = [...TREATMENTS].sort((a, b) => {
      return (treatmentScores[b.id] || 0) - (treatmentScores[a.id] || 0);
    });

    // Get top 2 recommended
    setRecommendedTreatments(sortedTreatments.slice(0, 2));
    setQuizScoreCalculated(true);
    
    // Auto scroll to results
    setTimeout(() => {
      document.getElementById('quiz-results-container')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const resetQuiz = () => {
    setQuizAnswers({});
    setQuizScoreCalculated(false);
    setRecommendedTreatments([]);
  };

  // Submit appointment handle
  const handleBookingSubmit = (e: FormEvent) => {
    e.preventDefault();
    setBookingError('');

    // Validation
    if (!bookingDate) {
      setBookingError('Please select a preferred clinic appointment date.');
      return;
    }
    if (!bookingTimeSlot) {
      setBookingError('Please select your preferred arrival time slot.');
      return;
    }
    if (!bookingName.trim()) {
      setBookingError('Kindly provide your full name for the medical files.');
      return;
    }
    if (!bookingEmail.includes('@')) {
      setBookingError('Please enter a valid email address.');
      return;
    }
    if (!bookingPhone.trim()) {
      setBookingError('Kindly enter a telephone number for validation texts.');
      return;
    }

    // If validations pass
    setBookingSuccess(true);
  };

  const closeBookingConfirmation = () => {
    // Reset inputs
    setBookingDate('');
    setBookingTimeSlot('');
    setBookingName('');
    setBookingEmail('');
    setBookingPhone('');
    setBookingSuccess(false);
  };

  // Handler to jump to booking from a treatment
  const initiateBookingForTreatment = (treatmentId: string) => {
    setBookingTreatmentId(treatmentId);
    setSelectedDetailTreatment(null);
    document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
    setActiveNav('booking');
  };

  // Human category translation
  const formatCategory = (cat: string) => {
    if (cat === 'medical') return 'Medical Aesthetics';
    if (cat === 'beauty') return 'Bioremodelling & Beauty';
    return 'Integrative Wellness';
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-espresso-50 selection:bg-gold-200 selection:text-espresso-900 leading-relaxed overflow-x-hidden">
      
      {/* 1. Ultra Luxury Sticky Announcement Top Bar */}
      <div className="bg-espresso-900 text-gold-100 py-2.5 px-4 text-xs sm:text-sm tracking-wider font-sans border-b border-gold-900/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-light">United Kingdom Flagship Centre • London, Mayfair</span>
          </div>
          <div className="flex items-center gap-5 font-mono text-[11px] text-gold-300">
            <span>GMT/London Time: <span className="font-semibold text-white">{currentLondonTime || "21:14:45"}</span></span>
            <span className="hidden md:inline-block">|</span>
            <span>Status: <span className={`font-semibold uppercase tracking-widest ${isClinicOpen ? 'text-emerald-400' : 'text-amber-400'}`}>{isClinicOpen ? 'Doctors On Duty' : 'Evening Consultations Only'}</span></span>
          </div>
        </div>
      </div>

      {/* 2. Primary Navigation Header */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-gold-200/50 py-4 px-6 md:px-12 transition-all duration-300 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          
          {/* Main Logo Brand - Italicized serif beauty brand */}
          <a href="#" onClick={() => setActiveNav('home')} className="group flex flex-col outline-none">
            <span className="font-serif italic text-3xl md:text-4xl tracking-wide font-semibold text-espresso-900 transition-colors group-hover:text-gold-600">
              Beauty Zone
            </span>
            <span className="text-[10px] md:text-[11px] uppercase tracking-[0.25em] -mt-1 font-mono text-gold-500 font-medium">
              Aesthetic Clinic & Somatics
            </span>
          </a>

          {/* Nav Destinations */}
          <nav className="hidden lg:flex items-center gap-8 text-sm uppercase tracking-widest font-medium text-espresso-800/80">
            <a 
              href="#treatments" 
              onClick={() => { setActiveNav('treatments'); document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`hover:text-gold-500 transition-colors py-1 relative ${activeNav === 'treatments' ? 'text-gold-600 font-semibold' : ''}`}
            >
              Treatments
              {activeNav === 'treatments' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500 rounded-full" />}
            </a>
            <a 
              href="#diagnostic" 
              onClick={() => { setActiveNav('diagnostic'); document.getElementById('diagnostic')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`hover:text-gold-500 transition-colors py-1 relative ${activeNav === 'diagnostic' ? 'text-gold-600 font-semibold' : ''}`}
            >
              Skin Audit Quiz
              {activeNav === 'diagnostic' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500 rounded-full" />}
            </a>
            <a 
              href="#practitioners" 
              onClick={() => { setActiveNav('practitioners'); document.getElementById('practitioners')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`hover:text-gold-500 transition-colors py-1 relative ${activeNav === 'practitioners' ? 'text-gold-600 font-semibold' : ''}`}
            >
              Elite Practitioners
              {activeNav === 'practitioners' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500 rounded-full" />}
            </a>
            <a 
              href="#stories" 
              onClick={() => { setActiveNav('stories'); document.getElementById('stories')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`hover:text-gold-500 transition-colors py-1 relative ${activeNav === 'stories' ? 'text-gold-600 font-semibold' : ''}`}
            >
              Patient Stories
              {activeNav === 'stories' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500 rounded-full" />}
            </a>
            <a 
              href="#science" 
              onClick={() => { setActiveNav('journal'); document.getElementById('science')?.scrollIntoView({ behavior: 'smooth' }); }}
              className={`hover:text-gold-500 transition-colors py-1 relative ${activeNav === 'journal' ? 'text-gold-600 font-semibold' : ''}`}
            >
              Clinical Journal
              {activeNav === 'journal' && <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-gold-500 rounded-full" />}
            </a>
          </nav>

          {/* Right Header Controls / CTA - Gold Filled Button */}
          <div className="flex items-center gap-4">
            <a 
              href="#booking"
              onClick={() => { setActiveNav('booking'); document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' }); }}
              className="bg-espresso-800 text-gold-50 hover:bg-gold-600 hover:text-white px-5 py-2.5 text-xs sm:text-sm tracking-widest uppercase font-medium transition-all duration-300 rounded shadow-md border border-gold-300"
              id="cta-nav-booking"
            >
              Book Consultation
            </a>
          </div>

        </div>
      </header>

      {/* 3. Hero Visual Section - Majestic Split Grid Visualizing Scientific Beauty */}
      <section className="relative bg-[#FAF8F5] py-16 md:py-28 px-6 md:px-12 border-b border-gold-200 overflow-hidden">
        {/* Subtle Luxury Pattern Overlays */}
        <div className="absolute inset-x-0 bottom-0 top-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#9A7B56_1px,transparent_1px)] [background-size:16px_16px]"></div>
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Text Narrative Column */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6 md:space-y-8">
            
            <div className="inline-flex items-center gap-2 bg-gold-100 text-gold-700 px-3.5 py-1.5 rounded-full text-xs uppercase tracking-widest font-semibold border border-gold-200 w-fit">
              <Sparkles className="w-3.5 h-3.5 text-gold-500" />
              Award-Winning United Kingdom Clinic
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-espresso-900 leading-[1.1]">
              Aesthetic Medicine & <br />
              <span className="italic font-normal text-gold-500 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 bg-clip-text text-transparent">Integrative Somatics</span>
            </h1>

            <p className="text-base sm:text-lg text-espresso-800/80 max-w-xl font-light leading-relaxed">
              At <strong className="font-semibold text-espresso-900">Beauty Zone</strong>, our world-class medical doctors and holistic therapists deliver customized bio-remodeled facial aesthetics, cryolipolysis, and alternative remedies designed to harmonize inner cellular health with external aesthetic perfection.
            </p>

            <div className="pt-2 flex flex-wrap gap-4 items-center">
              <a 
                href="#treatments"
                onClick={() => document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-gold-500 text-espresso-900 hover:bg-gold-600 hover:text-white px-8 py-4 text-xs sm:text-sm tracking-widest uppercase font-semibold transition-all duration-300 rounded shadow-lg border border-gold-400"
              >
                Explore Treatments
              </a>
              <a 
                href="#diagnostic"
                onClick={() => document.getElementById('diagnostic')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-transparent border border-espresso-800 text-espresso-800 hover:bg-espresso-800 hover:text-white px-8 py-4 text-xs sm:text-sm tracking-widest uppercase font-semibold transition-all duration-300 rounded"
              >
                Assess My Skin Vitals
              </a>
            </div>

            {/* Quick Badges of Aesthetic Integrity */}
            <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gold-200">
              <div className="flex flex-col">
                <span className="font-serif italic text-3xl font-bold text-gold-600">14+</span>
                <span className="text-[11px] uppercase tracking-wider text-espresso-800/80 font-medium">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif italic text-3xl font-bold text-gold-600">100%</span>
                <span className="text-[11px] uppercase tracking-wider text-espresso-800/80 font-medium">FDA-Cleared Tech</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif italic text-3xl font-bold text-gold-600">UK Registered</span>
                <span className="text-[11px] uppercase tracking-wider text-espresso-800/80 font-medium">Senior Clinicians</span>
              </div>
            </div>

          </div>

          {/* Right Immersive Interactive Banner Column (Exquisite Editorial Frame) */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-sm sm:max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden border-[12px] border-[#F0EAE1] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=600" 
                alt="Luxury Aesthetic Procedure" 
                className="w-full h-full object-cover grayscale-[15%] group-hover:scale-105 transition-all duration-700"
              />
              {/* Dynamic glass overlay card */}
              <div className="absolute bottom-6 inset-x-6 bg-[#1F1714]/85 backdrop-blur-md rounded-2xl p-6 border border-gold-400/30 text-white">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs tracking-widest uppercase font-mono text-gold-300">Beauty Zone Mayfair Directives</span>
                </div>
                <h4 className="font-serif text-xl font-bold tracking-wide">Elite Skin Bioremodelling</h4>
                <p className="text-xs text-gold-100/80 font-light mt-1.5">
                  FDA certified BTL and Profhilo systems mapping physical cells to organic restoration cycles.
                </p>
                <div className="mt-4 pt-3 border-t border-gold-200/20 flex justify-between items-center">
                  <span className="text-xs font-mono text-gold-300">consultations@beautyzone.com</span>
                  <ArrowRight className="w-4 h-4 text-gold-400" />
                </div>
              </div>
            </div>

            {/* Behind floating architectural circle */}
            <div className="absolute -top-6 -right-6 lg:-right-10 w-24 h-24 rounded-full bg-gold-100/80 backdrop-blur-sm border border-gold-200 flex flex-col items-center justify-center p-3 text-center shadow-lg transform rotate-12">
              <span className="text-xs font-serif italic text-gold-800 leading-tight">London Aesthetics Award</span>
              <span className="text-[8px] uppercase tracking-widest font-mono text-espresso-800/80 mt-1">2026 Winner</span>
            </div>
          </div>

        </div>
      </section>

      {/* 4. CLINICAL TREATMENTS EXPLORER SECTION - Filters, search terms and detailed expandable overlay drawer */}
      <section id="treatments" className="py-20 px-6 md:px-12 bg-gold-50/30 border-b border-gold-200">
        <div className="max-w-7xl mx-auto">
          
          {/* Section Heading with Centered Serif Flair */}
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-mono font-bold block">Scientific Treatment Palette</span>
            <h2 className="text-3xl md:text-5xl font-serif text-espresso-900 font-bold">
              Integrated Treatments
            </h2>
            <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-espresso-800/85 font-light text-sm md:text-base">
              Refined medical, aesthetic and holistic treatments customized to meet the exquisite physical goals of patients visiting from all across the United Kingdom.
            </p>
          </div>

          {/* Search bar & Filter Pills Grid */}
          <div className="bg-white rounded-3xl p-6 md:p-8 shadow-md border border-gold-200/60 mb-10">
            <div className="flex flex-col gap-6">
              
              {/* Row 1: Search and Info */}
              <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500 w-4.5 h-4.5" />
                  <input 
                    type="text" 
                    placeholder="Search by treatment name, concern, downtime, or key benefit..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-5 py-3.5 bg-espresso-50 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 border border-gold-200 text-espresso-900 text-sm font-light transition-all duration-300"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery('')}
                      className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-red-500"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                
                <div className="text-xs font-mono text-gold-600/90 text-right shrink-0 flex items-center justify-end gap-1.5 bg-gold-100/40 px-3 py-1.5 rounded-lg border border-gold-100">
                  <Activity className="w-3.5 h-3.5" />
                  Showing {filteredTreatments.length} of {TREATMENTS.length} Elite Procedures
                </div>
              </div>

              {/* Row 2: Category Filter pills */}
              <div className="border-t border-gold-100/80 pt-5 flex flex-col gap-4">
                
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-espresso-800/70 font-bold inline-flex items-center gap-1.5 mr-2">
                    <Filter className="w-3.5 h-3.5" />
                    By Class:
                  </span>
                  {[
                    { val: 'all', label: 'All Fields' },
                    { val: 'medical', label: 'Medical Aesthetics' },
                    { val: 'beauty', label: 'Bioremodelling & Beauty' },
                    { val: 'alternative', label: 'Integrative Wellness' }
                  ].map(btn => (
                    <button
                      key={btn.val}
                      onClick={() => setSelectedCategory(btn.val)}
                      className={`px-4.5 py-1.5 text-xs tracking-wider uppercase rounded-full transition-all duration-300 border ${
                        selectedCategory === btn.val 
                        ? 'bg-espresso-800 border-espresso-800 text-gold-50 font-medium' 
                        : 'bg-[#FAF8F5] border-gold-200 text-espresso-800 hover:border-gold-400'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

                {/* Row 3: Target Areas Filter */}
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-wider text-espresso-800/70 font-bold inline-flex items-center gap-1.5 mr-2">
                    <Compass className="w-3.5 h-3.5" />
                    Target Area:
                  </span>
                  {[
                    { val: 'all', label: 'Full Spectrum' },
                    { val: 'face', label: 'Facial & Eyes' },
                    { val: 'body', label: 'Body Shaping' },
                    { val: 'mind', label: 'Mind & Somatic' }
                  ].map(btn => (
                    <button
                      key={btn.val}
                      onClick={() => setSelectedTarget(btn.val)}
                      className={`px-4.5 py-1.5 text-xs tracking-wider uppercase rounded-full transition-all duration-300 border ${
                        selectedTarget === btn.val 
                        ? 'bg-gold-500 border-gold-500 text-espresso-900 font-bold' 
                        : 'bg-[#FAF8F5] border-gold-200 text-espresso-800 hover:border-gold-400'
                      }`}
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>

              </div>
            </div>
          </div>

          {/* Treatments Grid Layout */}
          {filteredTreatments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTreatments.map((tr) => (
                <div 
                  key={tr.id} 
                  className="group bg-white rounded-3xl border border-gold-200/50 overflow-hidden hover:-translate-y-1.5 hover:shadow-xl transition-all duration-300 flex flex-col h-full"
                  id={`treatment-card-${tr.id}`}
                >
                  
                  {/* Aspect image frame with category text strip */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-espresso-900">
                    <img 
                      src={tr.imageUrl} 
                      alt={tr.name} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-90"
                    />
                    <div className="absolute top-4 left-4">
                      <span className={`px-3 py-1 text-[10px] tracking-widest uppercase font-mono rounded shadow-md border ${
                        tr.category === 'medical' 
                        ? 'bg-red-50 border-red-200 text-red-700' 
                        : tr.category === 'beauty' 
                        ? 'bg-amber-50 border-amber-200 text-amber-700' 
                        : 'bg-emerald-50 border-emerald-200 text-emerald-700'
                      }`}>
                        {tr.category}
                      </span>
                    </div>
                  </div>

                  {/* Body Text Area */}
                  <div className="p-6 md:p-8 flex-1 flex flex-col justify-between space-y-4">
                    
                    <div className="space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="font-serif text-xl md:text-2xl font-bold tracking-wide text-espresso-900 group-hover:text-gold-600 transition-colors">
                          {tr.name}
                        </h3>
                      </div>
                      <p className="text-xs md:text-sm text-espresso-800/80 font-light leading-relaxed line-clamp-3">
                        {tr.shortDescription}
                      </p>
                    </div>

                    {/* Meta Specs panel */}
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4 py-3 border-y border-gold-100 text-xs font-light text-espresso-800/80">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                        <span>{tr.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Hourglass className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                        <span className="truncate" title={tr.downtime}>{tr.downtime}</span>
                      </div>
                      <div className="flex items-center gap-1.5 col-span-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-gold-500 shrink-0" />
                        <span>Pain Level: <strong className="font-semibold text-espresso-900">{tr.painLevel}</strong></span>
                      </div>
                    </div>

                    {/* Interactions panel */}
                    <div className="flex items-center justify-between pt-2">
                      <button 
                        onClick={() => setSelectedDetailTreatment(tr)}
                        className="text-xs uppercase tracking-widest font-mono font-bold text-gold-600 hover:text-espresso-950 transition-colors flex items-center gap-1 group/btn"
                      >
                        Details & Benefits
                        <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                      </button>

                      <button 
                        onClick={() => initiateBookingForTreatment(tr.id)}
                        className="bg-espresso-50 text-espresso-800 hover:bg-gold-100 hover:text-espresso-950 px-3.5 py-2 rounded text-xs uppercase tracking-widest font-semibold transition-all duration-200"
                      >
                        Book
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-12 text-center border border-dashed border-gold-300 max-w-xl mx-auto">
              <XCircle className="w-12 h-12 text-gold-400 mx-auto mb-4" />
              <h4 className="font-serif text-xl font-bold text-espresso-950 mb-2">No treatments match your filters</h4>
              <p className="text-xs text-espresso-800/80 font-light max-w-md mx-auto">
                No procedures matched the search term "{searchQuery}" combined with your current filter selections. Try resetting filters or terms.
              </p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setSelectedTarget('all'); }} 
                className="mt-6 bg-gold-500 text-espresso-950 px-5 py-2.5 rounded text-xs tracking-widest uppercase font-semibold hover:bg-gold-600 hover:text-white transition-colors"
              >
                Reset Filter Settings
              </button>
            </div>
          )}

        </div>
      </section>

      {/* Expandable Treatment Overlay Slide-over Detail Sheet (Modal) */}
      {selectedDetailTreatment && (
        <div className="fixed inset-0 bg-espresso-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden max-w-2xl w-full border border-gold-400/40 relative max-h-[90vh] flex flex-col">
            
            {/* Modal header image strip */}
            <div className="relative h-48 md:h-56 overflow-hidden bg-espresso-950">
              <img 
                src={selectedDetailTreatment.imageUrl} 
                alt={selectedDetailTreatment.name} 
                className="w-full h-full object-cover opacity-80"
              />
              <button 
                onClick={() => setSelectedDetailTreatment(null)}
                className="absolute top-4 right-4 bg-espresso-900/60 hover:bg-espresso-900 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 text-white space-y-1">
                <span className="text-[10px] tracking-[0.2em] font-mono uppercase bg-gold-500 text-espresso-900 font-bold px-2 py-0.5 rounded">
                  {formatCategory(selectedDetailTreatment.category)}
                </span>
                <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-wide">
                  {selectedDetailTreatment.name}
                </h3>
              </div>
            </div>

            {/* Modal Content Scrollable Area */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1">
              
              {/* Short explanation of what the treatment is */}
              <div className="space-y-2">
                <h4 className="text-xs uppercase tracking-wider font-mono text-gold-600 font-bold">Scientific Background</h4>
                <p className="text-sm text-espresso-800/90 font-light leading-relaxed">
                  {selectedDetailTreatment.longDescription}
                </p>
              </div>

              {/* Grid of parameters */}
              <div className="grid grid-cols-3 gap-4 bg-gold-50/50 p-4 rounded-2xl border border-gold-200/50">
                <div className="text-center space-y-0.5">
                  <span className="text-[10px] uppercase font-mono text-espresso-800/40 block">Session Length</span>
                  <span className="text-sm font-semibold text-espresso-900 block">{selectedDetailTreatment.duration}</span>
                </div>
                <div className="text-center space-y-0.5 border-x border-gold-200">
                  <span className="text-[10px] uppercase font-mono text-espresso-800/40 block">Downtime Needed</span>
                  <span className="text-sm font-semibold text-[#866743] block truncate" title={selectedDetailTreatment.downtime}>
                    {selectedDetailTreatment.downtime}
                  </span>
                </div>
                <div className="text-center space-y-0.5">
                  <span className="text-[10px] uppercase font-mono text-espresso-800/40 block">Aesthetic Pain</span>
                  <span className="text-sm font-semibold text-espresso-900 block">{selectedDetailTreatment.painLevel}</span>
                </div>
              </div>

              {/* Core physical benefits */}
              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-mono text-gold-600 font-bold">Targeted Benefits</h4>
                <ul className="space-y-2.5">
                  {selectedDetailTreatment.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm font-light text-espresso-800/95">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

            {/* Sticky Modal action actions */}
            <div className="p-6 bg-gold-50 border-t border-gold-200 flex flex-col md:flex-row justify-between items-center gap-4 shrink-0 rounded-b-[2rem]">
              <div className="text-left">
                <span className="text-[10px] uppercase font-mono text-espresso-800/50 block">Registered UK Flagship</span>
                <span className="text-xs font-light text-espresso-855">Beauty Zone Mayfair, London</span>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setSelectedDetailTreatment(null)}
                  className="px-5 py-2.5 text-xs uppercase tracking-widest font-mono font-medium hover:bg-espresso-100 rounded text-espresso-800 transition-colors"
                >
                  Close
                </button>
                <button 
                  onClick={() => initiateBookingForTreatment(selectedDetailTreatment.id)}
                  className="bg-espresso-900 text-gold-50 hover:bg-gold-500 hover:text-espresso-900 px-6 py-2.5 rounded text-xs uppercase tracking-widest font-semibold transition-all"
                >
                  Reserve Date Online
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 5. INTERACTIVE SKIN KEY DIAGNOSTIC ASSISTANT SECTION (Quiz & Dynamic Recommendations) */}
      <section id="diagnostic" className="py-20 px-6 md:px-12 bg-espresso-900 text-white relative border-b border-gold-900">
        <div className="absolute inset-x-0 top-0 bottom-0 opacity-[0.02] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]"></div>
        
        <div className="max-w-4xl mx-auto">
          
          <div className="text-center space-y-4 mb-14">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-mono font-bold block">Interactive Aesthetic Assistant</span>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">
              Personalized Skin & Somatic Diagnostic
            </h2>
            <div className="w-16 h-[2.5px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-gold-100/70 font-light text-xs sm:text-sm max-w-xl mx-auto">
              Answer 3 brief clinical lifestyle questions below. Our advanced triage engine will instantly map your profiles to compute the top 2 treatments in Beauty Zone London matches your biology.
            </p>
          </div>

          <div className="bg-[#241E1C] rounded-[2.5rem] border border-gold-900/40 overflow-hidden shadow-2xl p-6 md:p-10 relative">
            
            {/* Step quiz questions */}
            <div className="space-y-8">
              {QUIZ_QUESTIONS.map((question, qIdx) => {
                const isAnswered = !!quizAnswers[question.id];
                const selectedAns = quizAnswers[question.id];

                return (
                  <div key={question.id} className="space-y-3.5 pb-6 border-b border-gold-900/20 last:border-b-0 last:pb-0">
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-gold-900 text-gold-400 border border-gold-700/40 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                        {qIdx + 1}
                      </span>
                      <h3 className="font-serif text-lg md:text-xl font-bold text-gold-100">
                        {question.text}
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pl-9">
                      {question.options.map(option => {
                        const isSelected = selectedAns === option.value;
                        return (
                          <button
                            key={option.value}
                            type="button"
                            onClick={() => handleAnswerQuiz(question.id, option.value)}
                            className={`p-4 rounded-xl border text-left text-xs sm:text-sm font-light transition-all duration-300 relative ${
                              isSelected 
                              ? 'bg-gold-500/15 border-gold-500 text-gold-300 font-medium scale-[1.01] shadow-md shadow-gold-500/5' 
                              : 'bg-espresso-900/50 border-gold-900/25 text-gold-100/60 hover:bg-espresso-900/80 hover:border-gold-800'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 ${
                                isSelected ? 'border-gold-400 bg-gold-400' : 'border-gold-700'
                              }`}>
                                {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-espresso-950"></span>}
                              </span>
                              <span>{option.label}</span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quiz Submit Bar */}
            <div className="mt-10 pt-8 border-t border-gold-900/35 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left">
                <div className="text-[10px] tracking-widest font-mono text-gold-400/80 uppercase">Completed Progress</div>
                <div className="text-xs text-gold-100/75 mt-0.5">
                  {Object.keys(quizAnswers).length} of {QUIZ_QUESTIONS.length} Questions Checked
                </div>
              </div>

              <div className="flex gap-3 w-full sm:w-auto">
                <button 
                  type="button"
                  onClick={resetQuiz}
                  className="px-5 py-3 text-xs tracking-widest uppercase font-mono text-gold-400 hover:text-white transition-colors flex-1 sm:flex-none"
                >
                  Reset Form
                </button>
                <button 
                  type="button"
                  disabled={Object.keys(quizAnswers).length < QUIZ_QUESTIONS.length}
                  onClick={calculateRecommendations}
                  className={`px-8 py-3.5 rounded-xl text-xs tracking-widest uppercase font-bold text-center flex-1 sm:flex-none transition-all duration-300 border ${
                    Object.keys(quizAnswers).length === QUIZ_QUESTIONS.length
                    ? 'bg-gold-500 border-gold-400 text-espresso-950 hover:bg-gold-600 hover:text-white shadow-lg cursor-pointer'
                    : 'bg-espresso-900/30 border-gold-900/10 text-gold-100/30 cursor-not-allowed'
                  }`}
                >
                  Calculate Recommendations
                </button>
              </div>
            </div>

          </div>

          {/* DYNAMIC QUIZ RESULTS COMPONENT PANEL */}
          {quizScoreCalculated && recommendedTreatments.length > 0 && (
            <div 
              id="quiz-results-container"
              className="mt-12 bg-gradient-to-br from-gold-100 to-indigo-50/20 text-espresso-900 rounded-[2.5rem] p-6 md:p-10 border border-gold-300 shadow-xl"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-espresso-900 text-gold-100 px-3 py-1 rounded-full text-[10px] tracking-widest uppercase font-mono font-medium leading-none">
                    <Activity className="w-3 h-3 text-gold-400" />
                    Triage Score Formulated successfully
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-espresso-950 mt-2">
                    Your Tailored Beauty Zone Treatment Plan
                  </h3>
                </div>
                <button 
                  onClick={resetQuiz}
                  className="text-xs tracking-widest uppercase font-mono text-gold-700 hover:text-espresso-950 hover:underline inline-flex items-center gap-1"
                >
                  Restart Audit
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-espresso-800/85 font-light mb-8 max-w-2xl">
                Based on your physiological target, acceptable recovery window and somatic rhythms, our medical algorithm has formulated 2 treatments at Beauty Zone UK matching your requirements:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {recommendedTreatments.map((tr, index) => (
                  <div 
                    key={tr.id} 
                    className="bg-white rounded-2xl border border-gold-300/60 overflow-hidden shadow-sm flex flex-col justify-between"
                  >
                    
                    <div>
                      {/* Image header badge */}
                      <div className="relative aspect-[16/7] overflow-hidden bg-espresso-900">
                        <img 
                          src={tr.imageUrl} 
                          alt={tr.name} 
                          className="w-full h-full object-cover opacity-85"
                        />
                        <div className="absolute top-3 left-3">
                          <span className="bg-espresso-900 text-gold-50 px-2.5 py-0.5 rounded text-[9px] tracking-widest uppercase font-mono border border-gold-400/30">
                            Recommendation #{index + 1}
                          </span>
                        </div>
                      </div>

                      <div className="p-6 space-y-3">
                        <h4 className="font-serif text-xl font-bold text-espresso-950">
                          {tr.name}
                        </h4>
                        <p className="text-xs text-espresso-805 font-light line-clamp-3">
                          {tr.shortDescription}
                        </p>

                        <div className="pt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] font-light text-espresso-800/85 border-t border-gold-100">
                          <div>• Duration: <strong className="font-medium text-espresso-900">{tr.duration}</strong></div>
                          <div>• Downtime: <strong className="font-medium text-[#866743]">{tr.downtime}</strong></div>
                        </div>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center justify-between">
                      <button 
                        onClick={() => setSelectedDetailTreatment(tr)}
                        className="text-[11px] uppercase tracking-wider font-mono font-bold text-gold-600 hover:text-espresso-950"
                      >
                        Read Deep Science
                      </button>
                      
                      <button 
                        onClick={() => initiateBookingForTreatment(tr.id)}
                        className="bg-gold-500 hover:bg-gold-600 text-espresso-900 hover:text-white px-4 py-2 rounded-lg text-xs uppercase tracking-widest font-bold transition-all border border-gold-400/20 shadow"
                      >
                        Fast Track Book
                      </button>
                    </div>

                  </div>
                ))}
              </div>

              {/* Recommendation closing advice */}
              <div className="mt-8 bg-white/70 rounded-xl p-4 border border-gold-300/40 text-[11px] sm:text-xs text-espresso-800/80 font-light flex items-center gap-3">
                <Smile className="w-5 h-5 text-gold-600 shrink-0" />
                <span>
                  Please note: These diagnostics are suggestive indicators. Your physical consultation with <strong className="font-semibold text-espresso-900">Beauty Zone’s</strong> medical director will validate clinical compatibility before any active needle therapy starts.
                </span>
              </div>

            </div>
          )}

        </div>
      </section>

      {/* 6. ELITE PRACTITIONERS SHOWCASE */}
      <section id="practitioners" className="py-20 px-6 md:px-12 bg-white border-b border-gold-200">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-mono font-bold block">Medical Directors & Therapists</span>
            <h2 className="text-3xl md:text-5xl font-serif text-espresso-900 font-bold">
              Elite Practitioners
            </h2>
            <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-espresso-800/85 font-light text-sm">
              Our clinical crew combines prestigious academic dermatological study in London with master acupuncturist capabilities from across the world.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {PRACTITIONERS.map((pr) => (
              <div 
                key={pr.id}
                className="group bg-espresso-50/40 rounded-3xl border border-gold-200/50 p-6 sm:p-8 flex flex-col justify-between items-center text-center space-y-6 hover:shadow-lg hover:border-gold-300 transition-all duration-300"
              >
                
                {/* Doctor Avatar Circle */}
                <div className="space-y-4">
                  <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white shadow-md">
                    <img 
                      src={pr.avatarUrl} 
                      alt={pr.name} 
                      className="w-full h-full object-cover grayscale-[10%]"
                    />
                    <div className="absolute bottom-2 inset-x-0 mx-auto w-fit bg-white/95 backdrop-blur-sm px-2 py-0.5 rounded-full border border-gold-200 shadow-sm flex items-center gap-0.5 text-[10px] text-gold-600 font-semibold font-mono">
                      <Star className="w-3 h-3 text-gold-500 fill-gold-500" />
                      <span>{pr.rating}</span>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-2xl font-bold text-espresso-950">
                      {pr.name}
                    </h3>
                    <p className="text-xs font-mono uppercase tracking-widest text-gold-600 font-bold">
                      {pr.title}
                    </p>
                    <p className="text-xs text-espresso-800/80 italic">
                      Specialty: {pr.specialty}
                    </p>
                  </div>
                </div>

                {/* Doctor Bio Text */}
                <p className="text-xs sm:text-sm text-espresso-800/75 leading-relaxed font-light">
                  {pr.bio}
                </p>

                {/* Micro CTA */}
                <div className="pt-4 border-t border-gold-200 w-full">
                  <button 
                    onClick={() => {
                      setBookingPractitionerId(pr.id);
                      document.getElementById('booking-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full bg-white text-espresso-800 hover:bg-espresso-900 hover:text-white border border-gold-300 text-xs uppercase tracking-widest font-semibold py-2.5 rounded transition-all duration-300"
                  >
                    Select {pr.name.split(' ')[0]}
                  </button>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 7. REVIEWS & TESTIMONIALS SECTION (ROYAL CLIENT STORIES) */}
      <section id="stories" className="py-20 px-6 md:px-12 bg-gold-50/25 border-b border-gold-200">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-mono font-bold block">Patient Endorsements</span>
            <h2 className="text-3xl md:text-5xl font-serif text-espresso-900 font-bold">
              Royal Client Endorsements
            </h2>
            <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-espresso-800/85 font-light text-sm">
              Read how people in London and across the United Kingdom experience treatments inside our clinical aesthetic workspace.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div 
                key={t.id} 
                className="bg-white rounded-3xl p-6 md:p-8 border border-gold-200/60 shadow-sm flex flex-col justify-between space-y-6 relative"
              >
                {/* Floating graphic decorative quote mark */}
                <span className="absolute top-6 right-8 font-serif text-6xl text-gold-200/30 select-none pointer-events-none">“</span>

                <div className="space-y-4">
                  
                  {/* Rating Stars */}
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
                    ))}
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-xs sm:text-sm text-espresso-800/90 italic font-light leading-relaxed">
                    "{t.text}"
                  </p>

                </div>

                {/* Reviewer Details */}
                <div className="pt-4 border-t border-gold-100 flex items-center justify-between">
                  <div>
                    <strong className="font-serif text-base font-bold text-espresso-950 block">
                      {t.author}
                    </strong>
                    <span className="text-[10px] tracking-widest uppercase font-mono text-gold-600 block">
                      {t.treatment}
                    </span>
                  </div>
                  
                  <div className="text-right">
                    <span className="text-[10px] text-espresso-800/40 font-mono block">
                      {t.date}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded border border-emerald-100 mt-1 font-mono font-medium">
                      UK verified
                    </span>
                  </div>
                </div>

              </div>
            ))}
          </div>

          {/* Quick clinical safety assertion banner */}
          <div className="mt-14 max-w-4xl mx-auto bg-[#F7F4EF] rounded-2xl p-6 border border-gold-300/40 grid grid-cols-1 md:grid-cols-4 gap-6 items-center">
            <div className="md:col-span-3 flex items-start gap-4">
              <Award className="w-10 h-10 text-gold-500 shrink-0 mt-1" />
              <div className="space-y-1">
                <h4 className="font-serif text-lg font-bold text-espresso-950">Aesthetic Safety & Reassurance Guarantee</h4>
                <p className="text-xs text-espresso-800/85 font-light">
                  Beauty Zone operates fully inside the regulatory frameworks of the United Kingdom, utilizing strictly non-toxic dermal agents, authentic BTL cryo-applicators, and sterile single-use acupuncture needles.
                </p>
              </div>
            </div>
            <div className="text-center md:text-right">
              <span className="text-xs uppercase font-mono tracking-widest text-gold-600 font-bold bg-white px-3.5 py-2 rounded-lg border border-gold-300 border-dashed inline-block">
                MHRA Compliant
              </span>
            </div>
          </div>

        </div>
      </section>

      {/* 8. SCIENTIFIC CLINICAL JOURNAL SECTION (Blog) */}
      <section id="science" className="py-20 px-6 md:px-12 bg-white border-b border-gold-200">
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
            <span className="text-xs uppercase tracking-[0.25em] text-gold-500 font-mono font-bold block">Integrative Medicine Journal</span>
            <h2 className="text-3xl md:text-5xl font-serif text-espresso-900 font-bold">
              The Beauty Zone Journal
            </h2>
            <div className="w-16 h-[2px] bg-gold-400 mx-auto mt-4"></div>
            <p className="text-espresso-800/85 font-light text-sm">
              We translate biological cellular density, vagus nerve therapy and winter moisture protocols into easy-to-read, academic articles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_ARTICLES.map((art) => (
              <article 
                key={art.id} 
                className="group flex flex-col justify-between bg-espresso-50/20 border border-gold-200/50 rounded-3xl overflow-hidden hover:border-gold-300 transition-all duration-300"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-espresso-950">
                    <img 
                      src={art.imageUrl} 
                      alt={art.title} 
                      className="w-full h-full object-cover grayscale-[10%] group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-espresso-950/90 text-gold-100 text-[10px] tracking-wider uppercase font-mono px-2.5 py-1 rounded">
                        {art.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 md:p-8 space-y-3">
                    <div className="flex items-center gap-3 text-xs text-espresso-800/50 font-mono">
                      <span>{art.date}</span>
                      <span>•</span>
                      <span>{art.readTime}</span>
                    </div>
                    
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-espresso-950 tracking-wide line-clamp-2">
                      {art.title}
                    </h3>
                    
                    <p className="text-xs sm:text-sm text-espresso-800/75 font-light leading-relaxed line-clamp-3">
                      {art.summary}
                    </p>
                  </div>
                </div>

                <div className="p-6 md:p-8 pt-0">
                  <button 
                    onClick={() => setActiveArticle(art)}
                    className="text-xs tracking-widest uppercase font-mono font-bold text-gold-600 hover:text-espresso-950 flex items-center gap-1.5"
                  >
                    Read Journal Article
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

              </article>
            ))}
          </div>

        </div>
      </section>

      {/* Blog Reading Modal Portal */}
      {activeArticle && (
        <div className="fixed inset-0 bg-espresso-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden max-w-3xl w-full border border-gold-400/35 max-h-[90vh] flex flex-col">
            
            {/* Modal Image Header Banner */}
            <div className="relative h-48 sm:h-64 bg-espresso-950 shrink-0">
              <img 
                src={activeArticle.imageUrl} 
                alt={activeArticle.title} 
                className="w-full h-full object-cover opacity-80"
              />
              <button 
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 bg-espresso-900/60 hover:bg-espresso-900 text-white p-2 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-5 left-6 md:left-8 pr-12 text-white space-y-1">
                <span className="bg-gold-500 text-espresso-950 text-[9px] tracking-widest font-mono uppercase font-bold px-2 py-0.5 rounded block w-fit">
                  {activeArticle.category}
                </span>
                <h3 className="font-serif text-xl sm:text-3xl font-bold tracking-wide mt-1">
                  {activeArticle.title}
                </h3>
              </div>
            </div>

            {/* Modal Body scroll area */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6 flex-1 text-espresso-900">
              
              <div className="flex items-center gap-4 text-xs font-mono text-espresso-800/50 pb-4 border-b border-gold-100">
                <div>Published: <span className="font-semibold text-espresso-900">{activeArticle.date}</span></div>
                <div>•</div>
                <div>Reading Length: <span className="font-semibold text-espresso-900">{activeArticle.readTime}</span></div>
              </div>

              <p className="font-serif text-lg text-gold-700 italic font-medium">
                "{activeArticle.summary}"
              </p>

              <div className="text-sm sm:text-base text-espresso-850 font-light leading-relaxed space-y-4">
                {activeArticle.content.split('\n\n').map((paragraph, pIdx) => (
                  <p key={pIdx}>
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="bg-gold-50 p-5 rounded-2xl border border-gold-200 text-xs text-espresso-800/80 font-mono space-y-1.5">
                <div className="font-bold text-espresso-950 uppercase tracking-wider">Clinical Reference</div>
                <div>Journal Section: Medical & Dermatological Physics, Volume XIV</div>
                <div>Peer Approval: Approved and Registered for British Aesthetic Standards</div>
              </div>

            </div>

            {/* Modal Sticky Footer Actions */}
            <div className="p-6 bg-gold-50 border-t border-gold-200 flex justify-between items-center sm:rounded-b-[2rem] shrink-0">
              <span className="text-xs text-espresso-800/50 font-mono">Beauty Zone Academic Studies</span>
              <button 
                onClick={() => setActiveArticle(null)}
                className="bg-espresso-900 hover:bg-gold-500 hover:text-espresso-950 text-gold-50 px-6 py-2.5 rounded text-xs tracking-widest uppercase font-semibold transition-all"
              >
                Finished Reading
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 9. ROYAL CONSULTATION BOOKING ENGINE SECTION */}
      <section id="booking" className="py-20 px-6 md:px-12 bg-[#FAF8F5]/90 border-b border-gold-200">
        <div className="max-w-6xl mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch" id="booking-section">
            
            {/* Left Narrative Instruction Block */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8 py-2">
              <div className="space-y-4">
                <span className="text-xs uppercase tracking-[0.2em] text-gold-600 font-mono font-bold block">Reserve Your Consultation</span>
                <h2 className="text-3xl md:text-5xl font-serif text-espresso-900 font-bold leading-none">
                  Online Booking Platform
                </h2>
                <div className="w-16 h-[2px] bg-gold-400 mt-4"></div>
                <p className="text-sm text-espresso-800/85 font-light leading-relaxed">
                  Ready to schedule your premium treatment? Complete the registered appointment request below. Our desk clinicians will immediately validate your slot or propose nearest calendar matches within 2 business hours.
                </p>
              </div>

              {/* Instant Desk Office Details */}
              <div className="space-y-6 pt-6 border-t border-gold-200">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-espresso-950 text-sm">Physical Flagship Clinic</h4>
                    <p className="text-xs text-espresso-800/80 font-light mt-0.5">
                      Mayfair, London, United Kingdom, W1K
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-espresso-950 text-sm">Direct Clinical Email</h4>
                    <p className="text-xs text-espresso-800/80 font-light mt-0.5 font-mono">
                      beautyzone@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Smile className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-espresso-950 text-sm">Telephone Backlines</h4>
                    <p className="text-xs text-espresso-800/80 font-light mt-0.5 font-mono">
                      +44 (0) 20 7946 0958
                    </p>
                  </div>
                </div>
              </div>

              {/* Client note */}
              <div className="bg-gold-50 p-4.5 rounded-2xl border border-gold-200/60 text-xs font-light text-espresso-800/75 leading-relaxed">
                <strong>Attention:</strong> If this is your first procedure under Beauty Zone UK, please reserve an initial 30 minute diagnostic patch test first to prevent dynamic skin rejection.
              </div>

            </div>

            {/* Right Booking Interactive Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-[2rem] border border-gold-200 shadow-xl overflow-hidden p-6 md:p-10 relative">
                
                <h3 className="font-serif text-2xl font-bold text-espresso-950 mb-6 pb-4 border-b border-gold-100">
                  Secure Appointment Request
                </h3>

                {bookingError && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                    <XCircle className="w-4.5 h-4.5 shrink-0" />
                    <span>{bookingError}</span>
                  </div>
                )}

                <form onSubmit={handleBookingSubmit} className="space-y-5">
                  
                  {/* Row 1: Select Treatment */}
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                      Target Treatment:
                    </label>
                    <div className="relative">
                      <select 
                        value={bookingTreatmentId}
                        onChange={(e) => setBookingTreatmentId(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-gold-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 text-espresso-900"
                        id="booking-select-treatment"
                      >
                        {TREATMENTS.map(t => (
                          <option key={t.id} value={t.id}>
                            {t.name} ({formatCategory(t.category)})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Row 2: Select Specialist */}
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                      Preferred Practitioner:
                    </label>
                    <select 
                      value={bookingPractitionerId}
                      onChange={(e) => setBookingPractitionerId(e.target.value)}
                      className="w-full bg-[#FAF8F5] border border-gold-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 text-espresso-900"
                      id="booking-select-practitioner"
                    >
                      <option value="any">First Available Medical Specialist</option>
                      {PRACTITIONERS.map(p => (
                        <option key={p.id} value={p.id}>
                          {p.name} — {p.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 3: Date and Time slots */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                        Preferred Date:
                      </label>
                      <input 
                        type="date" 
                        value={bookingDate}
                        min="2026-05-20"
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-gold-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 text-espresso-900"
                        id="booking-input-date"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                        Preferred Arrival Slot:
                      </label>
                      <select 
                        value={bookingTimeSlot}
                        onChange={(e) => setBookingTimeSlot(e.target.value)}
                        className="w-full bg-[#FAF8F5] border border-gold-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-gold-500 text-espresso-900"
                        id="booking-select-time"
                      >
                        <option value="">-- Choose Slot --</option>
                        <option value="09:30">Morning Slots — 09:30 AM</option>
                        <option value="11:00">Morning Slots — 11:00 AM</option>
                        <option value="14:00">Afternoon Slots — 02:00 PM</option>
                        <option value="15:30">Afternoon Slots — 03:30 PM</option>
                        <option value="17:00">Evening Slots — 05:00 PM</option>
                        <option value="18:30">Evening Slots — 06:30 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Row 4: Client contact */}
                  <div className="space-y-1.5">
                    <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                      Full Legal Name:
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500 w-4 h-4" />
                      <input 
                        type="text" 
                        placeholder="e.g. Charlotte Sterling" 
                        value={bookingName}
                        onChange={(e) => setBookingName(e.target.value)}
                        className="w-full pl-11 pr-5 py-3 bg-[#FAF8F5] border border-gold-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-espresso-900"
                        id="booking-input-name"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                        Direct Email Address:
                      </label>
                      <input 
                        type="email" 
                        placeholder="e.g. client@londonmail.co.uk" 
                        value={bookingEmail}
                        onChange={(e) => setBookingEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-gold-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-espresso-900"
                        id="booking-input-email"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs uppercase tracking-wider font-mono text-espresso-800/60 font-medium block">
                        Telephone Contact Mobile:
                      </label>
                      <input 
                        type="tel" 
                        placeholder="e.g. +44 7911 123456" 
                        value={bookingPhone}
                        onChange={(e) => setBookingPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-gold-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 text-sm text-espresso-900"
                        id="booking-input-phone"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-4">
                    <button 
                      type="submit"
                      className="w-full bg-espresso-900 hover:bg-gold-500 hover:text-espresso-950 text-gold-50 text-sm uppercase tracking-widest font-bold py-4 rounded-xl transition-all duration-300 shadow-md border border-gold-300"
                      id="booking-submit-btn"
                    >
                      Reserve Consultation Date
                    </button>
                  </div>

                </form>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Booking Consultation Success Notification Modal Overlay */}
      {bookingSuccess && (
        <div className="fixed inset-0 bg-espresso-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" id="booking-success-modal">
          <div className="bg-white rounded-[2.5rem] shadow-2xl p-8 max-w-md w-full border border-gold-300 text-espresso-900 text-center relative space-y-5 animate-in fade-in zoom-in duration-300">
            
            <button 
              onClick={closeBookingConfirmation}
              className="absolute top-4 right-4 text-espresso-400 hover:text-espresso-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto border border-emerald-200 shadow-sm animate-bounce">
              <CheckCircle className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-bold text-espresso-950">
                Placement Requested!
              </h3>
              <p className="text-xs uppercase tracking-widest font-mono text-gold-600 font-bold">
                Verification references sent to medical files
              </p>
            </div>

            {/* Structured details of booking summary */}
            <div className="bg-[#FAF8F5] rounded-2xl p-4.5 text-left text-xs space-y-2 border border-gold-200/50">
              <div>• Patient Name: <strong className="font-semibold text-espresso-950">{bookingName}</strong></div>
              <div>• Treatment Selected: <strong className="font-semibold text-espresso-950">
                {TREATMENTS.find(t => t.id === bookingTreatmentId)?.name || 'Consultation Check'}
              </strong></div>
              <div>• Arrival Date: <strong className="font-semibold text-espresso-950">{bookingDate}</strong></div>
              <div>• Timeslot: <strong className="font-semibold text-espresso-950">{bookingTimeSlot} AM/PM</strong></div>
              <div>• Selected Practitioner: <strong className="font-semibold text-gold-700">
                {bookingPractitionerId === 'any' ? 'First Available Specialist' : PRACTITIONERS.find(p => p.id === bookingPractitionerId)?.name}
              </strong></div>
            </div>

            <p className="text-xs text-espresso-805/80 font-light leading-relaxed">
              We have dispatched a validation request to your email <strong className="font-medium text-espresso-950">{bookingEmail}</strong> and mobile line. Once reviewed in Mayfair by our registry desk, your permanent clinical entry card will unlock. We look forward to welcome you soon!
            </p>

            <button 
              onClick={closeBookingConfirmation}
              className="w-full bg-espresso-950 text-gold-50 hover:bg-gold-500 hover:text-espresso-950 text-xs tracking-widest uppercase font-mono font-bold py-3 rounded-xl transition-all"
            >
              Understand & Return
            </button>

          </div>
        </div>
      )}

      {/* 10. LUXURY CLINIC FOOTER */}
      <footer className="bg-espresso-900 text-gold-100/90 pt-16 pb-8 px-6 md:px-12 border-t border-gold-900 relative">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand pitch */}
            <div className="space-y-4">
              <div className="flex flex-col">
                <span className="font-serif italic text-2xl font-bold text-gold-300">Beauty Zone</span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-500">Premium Clinic & Aesthetics</span>
              </div>
              <p className="text-xs text-gold-100/60 font-light leading-relaxed">
                An award-winning clinical health and aesthetic brand operating fully inside London, United Kingdom, designed to help you balance external skin radiance are somatic internal healing.
              </p>
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span className="text-[11px] font-mono text-gold-400">United Kingdom Medical Registry Checked</span>
              </div>
            </div>

            {/* Column 2: Quick navigation */}
            <div className="space-y-3.5 text-xs">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-white font-bold">Navigations</h4>
              <ul className="space-y-2.5 font-light text-gold-100/70">
                <li><a href="#treatments" onClick={() => document.getElementById('treatments')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-gold-400 transition-colors">Treatments Catalog</a></li>
                <li><a href="#diagnostic" onClick={() => document.getElementById('diagnostic')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-gold-400 transition-colors">Interactive Diagnosis Quiz</a></li>
                <li><a href="#practitioners" onClick={() => document.getElementById('practitioners')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-gold-400 transition-colors">Our Elite Practitioners</a></li>
                <li><a href="#science" onClick={() => document.getElementById('science')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-gold-400 transition-colors">The Clinical Bio Journal</a></li>
                <li><a href="#booking" onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-gold-400 transition-colors font-medium">Book Consultation Online</a></li>
              </ul>
            </div>

            {/* Column 3: Custom registered treatments catalog */}
            <div className="space-y-3.5 text-xs">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-white font-bold">Featured Procedures</h4>
              <ul className="space-y-2.5 font-light text-gold-100/70">
                <li><a href="#treatments" onClick={() => initiateBookingForTreatment('btl-exilis')} className="hover:text-gold-400 transition-colors">BTL Exilis Ultra 360</a></li>
                <li><a href="#treatments" onClick={() => initiateBookingForTreatment('profhilo')} className="hover:text-gold-400 transition-colors">Profhilo Hydralift</a></li>
                <li><a href="#treatments" onClick={() => initiateBookingForTreatment('hydrafacial')} className="hover:text-gold-400 transition-colors">Hydrafacial Platinum</a></li>
                <li><a href="#treatments" onClick={() => initiateBookingForTreatment('coolsculpting')} className="hover:text-gold-400 transition-colors">CoolSculpting Elite</a></li>
                <li><a href="#treatments" onClick={() => initiateBookingForTreatment('five-elements')} className="hover:text-gold-400 transition-colors">Five Elements Acupuncture</a></li>
              </ul>
            </div>

            {/* Column 4: Location details & regulatory checks */}
            <div className="space-y-4 text-xs">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-white font-bold">London HQ Contact</h4>
              
              <div className="space-y-2.5 font-light text-gold-100/70">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gold-500 scale-90" />
                  <span>London Office: Mayfair, UK</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gold-500 scale-90" />
                  <span className="font-mono">beautyzone@gmail.com</span>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-gold-400/80 font-bold block">Patient Support Times</span>
                <span className="text-[11px] font-light text-gold-100/50 mt-1 block">Mon - Sat: 08:30 AM to 07:30 PM GMT</span>
              </div>

            </div>

          </div>

          <div className="pt-8 border-t border-gold-900/40 text-center flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gold-100/40 font-mono">
            <div>
              &copy; 2026 Beauty Zone Clinicians Ltd. All rights reserved. Registered in London, United Kingdom.
            </div>
            <div className="flex gap-4">
              <span className="hover:underline hover:text-gold-400 cursor-pointer">Aesthetic Guidelines</span>
              <span>•</span>
              <span className="hover:underline hover:text-gold-400 cursor-pointer">MHRA Compliance</span>
              <span>•</span>
              <span className="hover:underline hover:text-gold-400 cursor-pointer">Privacy Charter</span>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
