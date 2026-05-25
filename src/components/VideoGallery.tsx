import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Volume2, VolumeX, ChevronLeft, ChevronRight } from 'lucide-react';
import { videos } from '@/lib/videoConfig';
import { useWhatsappConfig, buildWhatsAppUrl } from '@/lib/whatsapp';

// Import Swiper
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, Navigation, EffectCoverflow } from 'swiper/modules';

// Import Swiper styles
// @ts-expect-error: Swiper CSS may not have type declarations in some setups
import 'swiper/css';
// @ts-expect-error: Swiper pagination CSS may not have type declarations in some setups
import 'swiper/css/pagination';
// @ts-expect-error: Swiper navigation CSS may not have type declarations in some setups
import 'swiper/css/navigation';
// @ts-expect-error: Swiper effect-coverflow CSS may not have type declarations in some setups
import 'swiper/css/effect-coverflow';

const VideoGallery = () => {
  const [selectedVideo, setSelectedVideo] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [videoErrors, setVideoErrors] = useState<Record<number, boolean>>({});
  const [videosLoaded, setVideosLoaded] = useState<Record<number, boolean>>({});
  const [isMobile, setIsMobile] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768);
      setIsDesktop(window.innerWidth >= 1024);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Use videoConfig for paths with fallbacks
  const videoData = videos.map((v, i) => ({
    id: i + 1,
    thumbnail: v.poster || '/images/fallback.jpg',
    title: v.title || 'Hair Transformation',
    service: v.title || 'Beauty Treatment',
    stylist: 'B21 Salon',
    preview: v.teaser || '/videos/fallback-preview.mp4',
    full: v.full || '/videos/fallback-full.mp4',
    whatsappMessage: `Hi B21! I'm interested in ${v.title || 'your services'}.`,
  }));

  const { number: whatsappNumber } = useWhatsappConfig();

  const openVideoModal = (videoId: number) => {
    setSelectedVideo(videoId);
    document.body.style.overflow = 'hidden';
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
    document.body.style.overflow = 'auto';
  };

  const selectedVideoData = videoData.find(video => video.id === selectedVideo);
  const fullVideoRef = useRef<HTMLVideoElement | null>(null);
  const previewRefs = useRef<(HTMLVideoElement | null)[]>([]);
  // Swiper instance type workaround for TS
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const swiperRef = useRef<any>(null);

  // Sync mute state to full screen video
  useEffect(() => {
    if (fullVideoRef.current) {
      fullVideoRef.current.muted = isMuted;
    }
  }, [isMuted, selectedVideo]);

  // Handle video error
  const handleVideoError = (videoId: number, type: 'preview' | 'full' | 'thumbnail') => {
    console.error(`Video error for ID ${videoId} (${type}):`, videoData.find(v => v.id === videoId));
    setVideoErrors(prev => ({ ...prev, [videoId]: true }));
  };

  // Handle video loaded
  const handleVideoLoaded = (videoId: number) => {
    setVideosLoaded(prev => ({ ...prev, [videoId]: true }));
  };

  // Pause offscreen preview videos for performance
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((ent) => {
          const el = ent.target as HTMLVideoElement;
          if (ent.isIntersecting) {
            if (!videoErrors[Number(el.dataset.videoId)]) {
              el.play().catch(() => {
                // Silently handle autoplay prevention
              });
            }
          } else {
            el.pause();
          }
        });
      },
      { threshold: 0.25 }
    );

    previewRefs.current.forEach(v => {
      if (v && !videoErrors[Number(v.dataset.videoId)]) {
        io.observe(v);
      }
    });

    return () => io.disconnect();
  }, [videoErrors]);

  const nextSlide = () => {
    if (swiperRef.current && typeof swiperRef.current.slideNext === 'function') {
      swiperRef.current.slideNext();
    }
  };

  const prevSlide = () => {
    if (swiperRef.current && typeof swiperRef.current.slidePrev === 'function') {
      swiperRef.current.slidePrev();
    }
  };

  // Fallback image render
  const renderFallbackImage = (video: typeof videoData[0], className: string) => (
    <img
      src={video.thumbnail}
      alt={video.title}
      className={className}
      onError={(e) => {
        const img = e.currentTarget;
        img.src = 'https://via.placeholder.com/300x400?text=Video+Unavailable';
      }}
        width={300}
        height={400}
        />
  );

  // Swiper loop mode: disable if not enough slides
  const enableLoop = videoData.length > 2;

  // Determine if we should use carousel or grid on desktop
  const useCarouselOnDesktop = isDesktop && videoData.length > 8; // Changed to > 8 since we show 4 per row

  // For mobile: Use centered grid layout
  if (isMobile) {
    return (
      <>
        <section id="gallery" className="py-12 bg-secondary/30">
          <div className="container mx-auto px-4">
            {/* Centered Title Section */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-8"
            >
              <h2 className="text-2xl font-bold mb-3">Video Reels</h2>
              <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                Watch our latest transformations and client stories
              </p>
            </motion.div>

            {/* Centered Grid Container */}
            <div className="flex justify-center">
              <div className="w-full max-w-[500px]">
                <div className="grid grid-cols-2 gap-3">
                  {videoData.map((video, index) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="group cursor-pointer"
                      onClick={() => openVideoModal(video.id)}
                    >
                      <div className="relative aspect-[9/16] bg-black/90 rounded-xl overflow-hidden shadow-md">
                        {!videoErrors[video.id] ? (
                          <video
                            ref={(el) => { previewRefs.current[index] = el; }}
                            data-video-id={video.id}
                            className="w-full h-full object-cover"
                            src={video.preview}
                            playsInline
                            muted
                            loop
                            autoPlay
                            preload="metadata"
                            poster={video.thumbnail}
                            onLoadedData={() => handleVideoLoaded(video.id)}
                            onError={() => handleVideoError(video.id, 'preview')}
                          width={300}
                          height={400}
                          />
                        ) : (
                          renderFallbackImage(video, 'w-full h-full object-cover')
                        )}
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                        {/* Loading Indicator */}
                        {!videosLoaded[video.id] && !videoErrors[video.id] && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          </div>
                        )}

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-2 text-white">
                          <h3 className="font-bold text-xs mb-0.5 line-clamp-1">{video.service}</h3>
                          <div className="flex items-center gap-1 text-[10px] text-white/80">
                            <span className="line-clamp-1">{video.stylist}</span>
                            <span className="w-0.5 h-0.5 bg-white/60 rounded-full"></span>
                            <span className="text-white/60 line-clamp-1">{video.title}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Video Modal */}
        {selectedVideo && selectedVideoData && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
            onClick={closeVideoModal}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <button
                onClick={closeVideoModal}
                className="absolute top-3 right-3 z-20 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 border border-white/20"
              aria-label="Close video"
              >
                <X size={20} />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsMuted(!isMuted);
                }}
                className="absolute top-3 left-3 z-20 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 border border-white/20"
              aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>

              <div className="w-full max-w-[350px] mx-auto p-2">
                <div className="relative">
                  <div className="aspect-[9/16]">
                    {!videoErrors[selectedVideoData.id] ? (
                      <video
                        ref={fullVideoRef}
                        src={selectedVideoData.full}
                        className="w-full h-full object-contain rounded-2xl shadow-2xl"
                        playsInline
                        autoPlay
                        loop
                        muted={isMuted}
                        controls={false}
                        onError={() => handleVideoError(selectedVideoData.id, 'full')}
                      width={300}
                      height={400}
                      />
                    ) : (
                      <div className="relative w-full h-full">
                        <img
                          src={selectedVideoData.thumbnail}
                          alt={selectedVideoData.title}
                          className="w-full h-full object-contain rounded-2xl"
                        width={300}
                        height={400}
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                          <p className="text-white bg-black/70 px-3 py-1.5 rounded-lg text-xs">
                            Video unavailable
                          </p>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-3 rounded-b-2xl">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="text-white text-sm font-bold mb-0.5 line-clamp-1">{selectedVideoData.service}</h3>
                        <p className="text-white/60 text-xs italic line-clamp-1">"{selectedVideoData.title}"</p>
                      </div>
                      <a
                        href={buildWhatsAppUrl(whatsappNumber, selectedVideoData.whatsappMessage, 'video-modal')}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white font-semibold px-3 py-2 rounded-full text-xs whitespace-nowrap"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 1.88.502 3.645 1.362 5.187L2.06 21.94l4.753-1.302C8.355 21.498 10.12 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.57 0-3.07-.42-4.38-1.2l-.32-.2-3.15.86.86-3.15-.2-.32C4.42 15.07 4 13.57 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"/>
                          <path d="M16.6 14.2c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.1-.7.1-.2.2-.8 1-.9 1.1-.2.2-.3.2-.6.1-1.2-.5-2.2-1.3-3-2.3-.3-.3-.6-.7-.8-1.1-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.4.1-.1.1-.2.1-.3 0-.1-.1-.3-.1-.4-.1-.1-.8-2-.9-2.3-.1-.3-.3-.3-.5-.3h-.4c-.2 0-.4.1-.6.2-.8.5-1.3 1.3-1.3 2.2 0 .9.6 1.8.8 2 .2.2 1.3 2 3.1 3.1 1.8 1.1 2.5 1.2 3 1.2.4 0 1.3-.2 1.8-.6.5-.4.7-.8.8-1.1.1-.3.1-.5.1-.6-.2-.2-.5-.3-.8-.4z"/>
                        </svg>
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </>
    );
  }

  // For desktop: Show centered grid with 4 per row if 8 or fewer videos, otherwise show carousel
  return (
    <>
      <section id="gallery" className="py-12 sm:py-16 md:py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          {/* Centered Title Section */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8 sm:mb-12 md:mb-16"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 md:mb-6">Video Reels</h2>
            <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
              Watch our latest transformations and client stories
            </p>
          </motion.div>

          {useCarouselOnDesktop ? (
            /* Centered Carousel Container - For more than 8 videos */
            <div className="flex justify-center">
              <div className="w-full max-w-[1600px]">
                <div className="relative px-2 sm:px-4 md:px-8 lg:px-12">
                  <Swiper
                    modules={[Pagination, Autoplay, Navigation, EffectCoverflow]}
                    spaceBetween={20}
                    slidesPerView={4}
                    centeredSlides={true}
                    breakpoints={{
                      1024: { 
                        slidesPerView: 4, 
                        spaceBetween: 20,
                        effect: 'coverflow',
                        centeredSlides: true,
                        coverflowEffect: {
                          rotate: 0,
                          stretch: 0,
                          depth: 100,
                          modifier: 1.5,
                          slideShadows: false,
                        }
                      },
                      1280: { 
                        slidesPerView: 4, 
                        spaceBetween: 24,
                        effect: 'coverflow',
                        centeredSlides: true,
                        coverflowEffect: {
                          rotate: 0,
                          stretch: 0,
                          depth: 150,
                          modifier: 2,
                          slideShadows: false,
                        }
                      },
                      1536: { 
                        slidesPerView: 5, 
                        spaceBetween: 24,
                        effect: 'coverflow',
                        centeredSlides: true,
                        coverflowEffect: {
                          rotate: 0,
                          stretch: 0,
                          depth: 150,
                          modifier: 2,
                          slideShadows: false,
                        }
                      }
                    }}
                    autoplay={{
                      delay: 5000,
                      disableOnInteraction: false,
                      pauseOnMouseEnter: true
                    }}
                    pagination={{ 
                      clickable: true,
                      dynamicBullets: true 
                    }}
                    navigation={{
                      nextEl: '.reel-button-next',
                      prevEl: '.reel-button-prev',
                    }}
                    loop={enableLoop}
                    className="reel-swiper pb-12 sm:pb-14"
                    onSwiper={(swiper) => {
                      swiperRef.current = swiper;
                    }}
                  >
                    {videoData.map((video, index) => (
                      <SwiperSlide key={video.id}>
                        <motion.div
                          initial={{ opacity: 0, y: 30 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.5, delay: index * 0.1 }}
                          viewport={{ once: true }}
                          className="group cursor-pointer relative rounded-xl sm:rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 mx-auto"
                          onClick={() => openVideoModal(video.id)}
                        >
                          <div className="relative aspect-[9/16] bg-black/90 rounded-xl sm:rounded-2xl overflow-hidden">
                            {!videoErrors[video.id] ? (
                              <video
                                ref={(el) => { previewRefs.current[index] = el; }}
                                data-video-id={video.id}
                                className="w-full h-full object-cover"
                                src={video.preview}
                                playsInline
                                muted
                                loop
                                autoPlay
                                preload="metadata"
                                poster={video.thumbnail}
                                onLoadedData={() => handleVideoLoaded(video.id)}
                                onError={() => handleVideoError(video.id, 'preview')}
                              width={300}
                              height={400}
                              />
                            ) : (
                              renderFallbackImage(video, 'w-full h-full object-cover')
                            )}
                            
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent rounded-xl sm:rounded-2xl"></div>

                            {!videosLoaded[video.id] && !videoErrors[video.id] && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl sm:rounded-2xl">
                                <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                              </div>
                            )}
                          </div>

                          <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                            <h3 className="font-bold text-sm sm:text-base md:text-lg mb-0.5 sm:mb-1 line-clamp-1">{video.service}</h3>
                            <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/80">
                              <span className="line-clamp-1">{video.stylist}</span>
                              <span className="w-1 h-1 bg-white/60 rounded-full flex-shrink-0"></span>
                              <span className="text-white/60 text-xs line-clamp-1">{video.title}</span>
                            </div>
                          </div>
                        </motion.div>
                      </SwiperSlide>
                    ))}
                  </Swiper>

                  <button
                    onClick={prevSlide}
                    className="reel-button-prev absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors -ml-3 sm:-ml-4 lg:-ml-5 sm:flex"
                    aria-label="Previous slide"
                  >
                    <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="reel-button-next absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 sm:w-10 sm:h-10 bg-white/90 rounded-full shadow-lg flex items-center justify-center hover:bg-white transition-colors -mr-3 sm:-mr-4 lg:-mr-5 sm:flex"
                    aria-label="Next slide"
                  >
                    <ChevronRight size={20} className="sm:w-6 sm:h-6" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Centered Grid Container - For 8 or fewer videos - 4 per row */
            <div className="flex justify-center">
              <div className="w-full max-w-[1400px]">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                  {videoData.map((video, index) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: index * 0.1 }}
                      viewport={{ once: true }}
                      className="group cursor-pointer mx-auto w-full max-w-[280px]"
                      onClick={() => openVideoModal(video.id)}
                    >
                      <div className="relative aspect-[9/16] bg-black/90 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                        {!videoErrors[video.id] ? (
                          <video
                            ref={(el) => { previewRefs.current[index] = el; }}
                            data-video-id={video.id}
                            className="w-full h-full object-cover"
                            src={video.preview}
                            playsInline
                            muted
                            loop
                            autoPlay
                            preload="metadata"
                            poster={video.thumbnail}
                            onLoadedData={() => handleVideoLoaded(video.id)}
                            onError={() => handleVideoError(video.id, 'preview')}
                          />
                        ) : (
                          renderFallbackImage(video, 'w-full h-full object-cover')
                        )}
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>

                        {/* Loading Indicator */}
                        {!videosLoaded[video.id] && !videoErrors[video.id] && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                            <div className="w-6 h-6 sm:w-8 sm:h-8 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          </div>
                        )}

                        {/* Content Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 text-white">
                          <h3 className="font-bold text-sm sm:text-base mb-0.5 sm:mb-1 line-clamp-1">{video.service}</h3>
                          <div className="flex items-center gap-1.5 text-xs sm:text-sm text-white/80">
                            <span className="line-clamp-1">{video.stylist}</span>
                            <span className="w-1 h-1 bg-white/60 rounded-full"></span>
                            <span className="text-white/60 text-xs line-clamp-1">{video.title}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {selectedVideo && selectedVideoData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeVideoModal}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            <button
              onClick={closeVideoModal}
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors border border-white/20"
              aria-label="Close video"
            >
              <X size={20} className="sm:w-6 sm:h-6" />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsMuted(!isMuted);
              }}
              className="absolute top-3 left-3 sm:top-4 sm:left-4 z-20 w-10 h-10 sm:w-12 sm:h-12 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors border border-white/20"
              aria-label={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? <VolumeX size={20} className="sm:w-6 sm:h-6" /> : <Volume2 size={20} className="sm:w-6 sm:h-6" />}
            </button>

            <div className="w-full max-w-[400px] sm:max-w-[450px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px] mx-auto p-2 sm:p-4">
              <div className="relative">
                <div className="aspect-[9/16]">
                  {!videoErrors[selectedVideoData.id] ? (
                    <video
                      ref={fullVideoRef}
                      src={selectedVideoData.full}
                      className="w-full h-full object-contain rounded-2xl sm:rounded-3xl shadow-2xl"
                      playsInline
                      autoPlay
                      loop
                      muted={isMuted}
                      controls={false}
                      onError={() => handleVideoError(selectedVideoData.id, 'full')}
                    />
                  ) : (
                    <div className="relative w-full h-full">
                      <img
                        src={selectedVideoData.thumbnail}
                        alt={selectedVideoData.title}
                        className="w-full h-full object-contain rounded-2xl sm:rounded-3xl"
                      />
                      <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl sm:rounded-3xl">
                        <p className="text-white bg-black/70 px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm">
                          Video unavailable
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-4 sm:p-5 md:p-6 rounded-b-2xl sm:rounded-b-3xl">
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 sm:gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-white text-base sm:text-lg md:text-xl font-bold mb-1 line-clamp-1">{selectedVideoData.service}</h3>
                      <p className="text-white/80 text-xs sm:text-sm mb-1 sm:mb-2">{selectedVideoData.stylist}</p>
                      <p className="text-white/60 text-xs sm:text-sm italic line-clamp-2">"{selectedVideoData.title}"</p>
                    </div>
                    <a
                      href={buildWhatsAppUrl(whatsappNumber, selectedVideoData.whatsappMessage, 'video-modal')}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 rounded-full shadow-lg transition-colors text-xs sm:text-sm whitespace-nowrap"
                    >
                      <svg className="w-4 h-4 sm:w-5 sm:h-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 1.88.502 3.645 1.362 5.187L2.06 21.94l4.753-1.302C8.355 21.498 10.12 22 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18c-1.57 0-3.07-.42-4.38-1.2l-.32-.2-3.15.86.86-3.15-.2-.32C4.42 15.07 4 13.57 4 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8-8 8z"/>
                        <path d="M16.6 14.2c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.1-.7.1-.2.2-.8 1-.9 1.1-.2.2-.3.2-.6.1-1.2-.5-2.2-1.3-3-2.3-.3-.3-.6-.7-.8-1.1-.1-.2 0-.4.1-.5.1-.1.2-.2.3-.4.1-.1.1-.2.1-.3 0-.1-.1-.3-.1-.4-.1-.1-.8-2-.9-2.3-.1-.3-.3-.3-.5-.3h-.4c-.2 0-.4.1-.6.2-.8.5-1.3 1.3-1.3 2.2 0 .9.6 1.8.8 2 .2.2 1.3 2 3.1 3.1 1.8 1.1 2.5 1.2 3 1.2.4 0 1.3-.2 1.8-.6.5-.4.7-.8.8-1.1.1-.3.1-.5.1-.6-.2-.2-.5-.3-.8-.4z"/>
                      </svg>
                      <span className="hidden xs:inline">Book via</span> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      <style>{`
        .reel-swiper .swiper-pagination-bullet {
          background: #000 !important;
          opacity: 0.4;
        }
        .reel-swiper .swiper-pagination-bullet-active {
          background: #000 !important;
          opacity: 1;
          width: 16px;
          border-radius: 4px;
        }
        .reel-swiper .swiper-pagination {
          bottom: 0 !important;
          position: relative !important;
          margin-top: 16px;
          text-align: center;
        }
        @media (min-width: 640px) {
          .reel-swiper .swiper-pagination {
            margin-top: 20px;
          }
        }
        .reel-swiper .swiper-button-prev::after,
        .reel-swiper .swiper-button-next::after {
          display: none;
        }
        .reel-swiper .swiper-slide {
          transition: all 0.3s ease;
        }
        .reel-swiper .swiper-slide-active {
          transform: scale(1.02);
          z-index: 2;
        }
        @media (min-width: 1024px) {
          .reel-swiper .swiper-slide {
            opacity: 0.8;
            transition: all 0.4s ease;
          }
          .reel-swiper .swiper-slide-active {
            opacity: 1;
            transform: scale(1.05);
          }
          .reel-swiper .swiper-slide-next,
          .reel-swiper .swiper-slide-prev {
            opacity: 0.9;
          }
        }
        .line-clamp-1 {
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .xs\\:inline {
          display: none;
        }
        @media (min-width: 480px) {
          .xs\\:inline {
            display: inline;
          }
        }
        
        .reel-swiper .swiper-slide > div {
          border-radius: 12px;
        }
        @media (min-width: 640px) {
          .reel-swiper .swiper-slide > div {
            border-radius: 16px;
          }
        }
        @media (min-width: 1024px) {
          .reel-swiper .swiper-slide > div {
            border-radius: 20px;
          }
        }
      `}</style>
    </>
  );
};

export default VideoGallery;