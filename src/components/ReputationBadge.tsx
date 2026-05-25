import React from 'react';
import { Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

interface ReputationBadgeProps {
  rating?: number;
  reviewCount?: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  onClick?: () => void;
}

const ReputationBadge: React.FC<ReputationBadgeProps> = ({
  rating = 4.7,
  reviewCount = 245,
  size = 'md',
  animated = true,
  onClick,
}) => {
  const sizeClasses = {
    sm: {
      badge: 'px-3 py-2 rounded-lg',
      rating: 'text-base',
      text: 'text-xs',
      star: 14,
    },
    md: {
      badge: 'px-4 py-3 rounded-xl',
      rating: 'text-lg sm:text-xl',
      text: 'text-xs sm:text-sm',
      star: 16,
    },
    lg: {
      badge: 'px-6 py-4 rounded-2xl',
      rating: 'text-2xl sm:text-3xl',
      text: 'text-sm sm:text-base',
      star: 20,
    },
  };

  const classes = sizeClasses[size];
  const Component = animated ? motion.a : 'a';

  return (
    <Component
      href="https://www.google.com/search?q=B21+Salon+Bhubaneswar+reviews"
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      whileHover={animated ? { scale: 1.05 } : {}}
      whileTap={animated ? { scale: 0.95 } : {}}
      className={`${classes.badge} bg-white shadow-lg hover:shadow-xl transition-all duration-300 inline-flex items-center gap-3 cursor-pointer group`}
    >
      {/* Stars */}
      <div className="flex gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={classes.star}
            className={star <= Math.floor(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-300'}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <span className={`font-bold text-foreground ${classes.rating}`}>
            {rating}
          </span>
          <TrendingUp size={14} className="text-green-600" />
        </div>
        <span className={`text-muted-foreground ${classes.text}`}>
          {reviewCount.toLocaleString()} reviews
        </span>
      </div>

      {/* Google Badge */}
      <svg width={classes.star} height={classes.star} viewBox="0 0 24 24" fill="currentColor" className="text-blue-600 ml-1">
        <path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zm0 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z" opacity="0.4" />
        <rect x="10" y="10" width="4" height="4" fill="currentColor" />
      </svg>
    </Component>
  );
};

export default ReputationBadge;
