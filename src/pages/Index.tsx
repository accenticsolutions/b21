import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import LocationsSection from '@/components/LocationsSection';
import SectionSeparator from '@/components/SectionSeparator';
import { Suspense, lazy } from 'react';
const FestiveBanner = lazy(() => import('@/components/FestiveBanner'));
const VideoGallery = lazy(() => import('@/components/VideoGallery'));
const JourneySection = lazy(() => import('@/components/JourneySection'));
const Testimonials = lazy(() => import('@/components/Testimonials'));
const GoogleReviews = lazy(() => import('@/components/GoogleReviews'));
const InstagramFeed = lazy(() => import('@/components/InstagramFeed'));
const BookingPopup = lazy(() => import('@/components/BookingPopup'));
import Footer from '@/components/Footer';
// import ReviewsSection from '@/components/ReviewsSection';

const Index = () => {
  const location = useLocation();
  useEffect(() => {
    // Smooth scroll reveal animation
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    // Observe all elements with reveal-up class
    const revealElements = document.querySelectorAll('.reveal-up');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  useEffect(() => {
    // On route change, if there's a hash, scroll to that section smoothly
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 0);
      }
    } else {
      // If no hash and we're on home, scroll to top on navigation
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <SectionSeparator />
        <Services />
        <PricingSection />
        <SectionSeparator style="curve" />
        <Suspense fallback={null}><FestiveBanner /></Suspense>
        <Suspense fallback={null}><VideoGallery /></Suspense>
        <Suspense fallback={null}><JourneySection /></Suspense>
        <SectionSeparator style="angle" />
        <Suspense fallback={null}><Testimonials /></Suspense>
        <Suspense fallback={null}><GoogleReviews /></Suspense>
        <Suspense fallback={null}><InstagramFeed /></Suspense>
        <LocationsSection />
        <FAQSection />
      </main>
      <Footer />
      <Suspense fallback={null}><BookingPopup /></Suspense>
    </div>
  );
};

export default Index;
