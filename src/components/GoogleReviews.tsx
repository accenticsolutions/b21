import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, ExternalLink, CheckCircle, Heart } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// @ts-expect-error: Swiper CSS may not have type declarations in some setups
import 'swiper/css';
// @ts-expect-error: Legacy code, ignore type error for compatibility
import 'swiper/css/pagination';

interface Review {
  author: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

const GoogleReviews = () => {
  const [isLoading, setIsLoading] = useState(true);

  // Sample reviews - will be replaced with real Google Business API data
  const reviews: Review[] = [
    {
      author: 'Priya Sharma',
      rating: 5,
      date: '2 weeks ago',
      text: 'Best salon experience! Professional team, premium products. Highly recommended for bridal makeup!',
      verified: true
    },
    {
      author: 'Ananya Gupta',
      rating: 5,
      date: '1 month ago',
      text: 'Hair smoothening was amazing. My hair feels so smooth and healthy. Will definitely come back!',
      verified: true
    },
    {
      author: 'Kavya Reddy',
      rating: 5,
      date: '3 weeks ago',
      text: 'Facial treatment was exactly what I needed. Knowledgeable staff and relaxing atmosphere. Worth it!',
      verified: true
    },
    {
      author: 'Sneha Patel',
      rating: 4,
      date: '1 week ago',
      text: 'Great service and affordable pricing. Location is convenient. Will visit again for hair spa!',
      verified: true
    },
    {
      author: 'Divya Singh',
      rating: 5,
      date: '5 days ago',
      text: 'Bridal makeup was flawless! The makeup artist understood exactly what I wanted. Thank you B21!',
      verified: true
    },
    {
      author: 'Meera Das',
      rating: 5,
      date: '10 days ago',
      text: 'Amazing color treatment! The results are exactly what I imagined. Highly skilled professionals!',
      verified: true
    },
  ];

  useEffect(() => {
    setIsLoading(false);
  }, []);

  const averageRating = 4.7;
  const totalReviews = 245;

  const RatingStars = ({ rating, size = 14 }: { rating: number; size?: number }) => (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={size}
          className={star <= Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}
        />
      ))}
    </div>
  );

  return (
    <section className="py-8 sm:py-10 md:py-12 bg-gradient-to-br from-background via-background to-accent/3">
      <div className="container mx-auto px-4">
        {/* Compact Header + Rating Combined */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-10"
        >
          {/* Top rating bar */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-6 bg-white rounded-2xl p-5 sm:p-6 shadow-md hover:shadow-lg transition-shadow">
            <div className="flex-1">
              <h2 className="font-heading text-xl sm:text-2xl font-bold text-foreground mb-2">
                Trusted by 1 Lakh+ Customers
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground">
                Google verified reviews
              </p>
            </div>

            {/* Rating Display */}
            <div className="flex items-center gap-3 sm:gap-4 flex-shrink-0">
              <div className="text-right">
                <div className="text-2xl sm:text-3xl font-bold text-foreground">
                  {averageRating}
                </div>
                <div className="flex gap-1 mt-1">
                  <RatingStars rating={averageRating} size={16} />
                </div>
              </div>
              <a
                href="https://www.google.com/search?q=B21+Salon+Bhubaneswar+reviews"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-shrink-0 p-2 sm:p-3 bg-accent hover:bg-accent/90 text-white rounded-full transition-all hover:scale-110 shadow-lg"
                title="View on Google"
              >
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Trust Badge - Lakh+ Customers */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          viewport={{ once: true }}
          className="mb-8 sm:mb-10 text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-50 rounded-full border border-red-200 mb-4">
            <Heart size={16} className="text-red-500 fill-red-500" />
            <span className="text-sm font-semibold text-red-700">Trusted by 1 Lakh+ Happy Customers</span>
          </div>
        </motion.div>

        {/* Compact Reviews Swiper - Card Carousel */}
        {!isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Swiper
              modules={[Pagination, Autoplay]}
              pagination={{ clickable: true }}
              autoplay={{
                delay: 5000,
                disableOnInteraction: false,
              }}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                640: {
                  slidesPerView: 1,
                  spaceBetween: 16,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 16,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 16,
                },
              }}
              className="!pb-12"
            >
              {reviews.map((review, index) => (
                <SwiperSlide key={index}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.05 }}
                    viewport={{ once: true }}
                    className="group h-full bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-4 relative overflow-hidden border border-gray-100"
                  >
                    {/* Top section: Rating + Verified */}
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <RatingStars rating={review.rating} size={12} />
                      {review.verified && (
                        <CheckCircle size={14} className="text-green-600 flex-shrink-0" />
                      )}
                    </div>

                    {/* Author & Date */}
                    <h4 className="font-semibold text-foreground text-xs sm:text-sm mb-1 truncate">
                      {review.author}
                    </h4>
                    <p className="text-xs text-muted-foreground mb-2.5">
                      {review.date}
                    </p>

                    {/* Review Text - Compact */}
                    <p className="text-xs text-muted-foreground leading-snug line-clamp-3">
                      {review.text}
                    </p>

                    {/* Read More Link */}
                    <button
                      className="text-accent text-xs font-semibold mt-2 hover:text-accent/80 transition-colors"
                      onClick={() => window.open('https://www.google.com/search?q=B21+Salon+Bhubaneswar+reviews', '_blank')}
                    >
                      Read on Google →
                    </button>
                  </motion.div>
                </SwiperSlide>
              ))}
            </Swiper>
          </motion.div>
        )}

        {/* Bottom CTA - Compact */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row gap-3 justify-center"
        >
          <a
            href="https://www.google.com/search?q=B21+Salon+Bhubaneswar+reviews"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-accent hover:bg-accent/90 text-white text-sm font-medium rounded-full transition-all hover:scale-105 shadow-md"
          >
            <ExternalLink size={16} />
            View All Reviews
          </a>
          <a
            href="https://www.google.com/search?q=B21+Salon+Bhubaneswar#lrd"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border-2 border-accent text-accent hover:bg-accent hover:text-white text-sm font-medium rounded-full transition-all"
          >
            <Star size={16} />
            Leave a Review
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default GoogleReviews;
