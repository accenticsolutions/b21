import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useWhatsappConfig, buildWhatsAppUrl } from '@/lib/whatsapp';

// Import Swiper core and components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles
// @ts-expect-error: Legacy code, ignore type error for compatibility
import 'swiper/css';
// @ts-expect-error: Legacy code, ignore type error for compatibility
import 'swiper/css/pagination';

const Services = () => {
  const services = [
    {
      title: 'Bridal',
      description: 'Premium bridal looks by our experts tailored to your special day.',
      image: '/images/services/bridal.jpg',
      price: '₹5,999',
      priceSuffix: 'onwards',
      whatsappMessage: 'Hi B21! I\'m interested in Bridal services.'
    },
    {
      title: 'BTX',
      description: 'Revitalize your hair with our professional BTX hair treatment.',
      image: '/images/services/botox.jpeg',
      price: '₹3,999',
      priceSuffix: 'onwards',
      whatsappMessage: 'Hi B21! I want to know more about Hair BTX.'
    },
    {
      title: 'Straightening',
      description: 'Get smooth, sleek hair with our advanced straightening services.',
      image: '/images/services/straightning.jpeg',
      price: '₹3,777',
      priceSuffix: 'onwards',
      whatsappMessage: 'Hi B21! I\'m interested in Hair Straightening.'
    },
    {
      title: 'Hair Colour',
      description: 'Express your style with vibrant shades and expert coloring.',
      image: '/images/services/haircolor.jpeg',
      price: '₹300',
      priceSuffix: 'per streak',
      whatsappMessage: 'Hi B21! I want to enquire about Hair Colouring.'
    }
  ];

  const { number: whatsappNumber } = useWhatsappConfig();

  return (
    <section id="services" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-10 sm:mb-12 md:mb-16"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 md:mb-6">Our Premium Services</h2>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto px-4">
            Discover our range of Affordable beauty services designed to enhance your natural radiance
          </p>
        </motion.div>

        {/* Mobile Swiper - visible only on mobile */}
        <div className="block sm:hidden">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            slidesPerView={1.2}
            centeredSlides={false}
            pagination={{ 
              clickable: true,
              dynamicBullets: true 
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="pb-12"
          >
            {services.map((service) => (
              <SwiperSlide key={service.title}>
                <div className="card-luxury card-hover group cursor-pointer relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 h-full">
                  <div className="overflow-hidden rounded-t-2xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      loading="lazy"
                      decoding="async"
                      width={1200}
                      height={800}
                      onError={(e) => {
                        const el = e.currentTarget as HTMLImageElement;
                        if (el.src.endsWith('/placeholder.svg')) return;
                        el.src = '/placeholder.svg';
                      }}
                      className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                  
                  <div className="p-5 pb-12">
                    <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                      {service.description}
                    </p>
                    
                    <div className="flex items-baseline justify-start">
                      <div className="flex items-end gap-2">
                        <div className="text-2xl font-extrabold text-accent">{service.price}</div>
                        {service.priceSuffix && (
                          <span className="text-xs text-muted-foreground mb-1">{service.priceSuffix}</span>
                        )}
                      </div>
                    </div>

                    {/* Floating circular CTA */}
                    <a
                      href={buildWhatsAppUrl(whatsappNumber, service.whatsappMessage, 'service-inquiry')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute -bottom-5 right-4 w-16 h-16 rounded-full bg-accent text-black shadow-xl flex flex-col items-center justify-center gap-0.5 hover:brightness-95 transition"
                    >
                      <span className="text-[9px] font-bold tracking-widest">BOOK</span>
                      <span className="text-[9px] font-bold tracking-widest">NOW</span>
                      <ArrowRight size={12} className="mt-0.5" />
                    </a>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid - visible on sm and above */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="card-luxury card-hover group cursor-pointer relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="overflow-hidden rounded-t-2xl">
                <img
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  width={1200}
                  height={800}
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement;
                    if (el.src.endsWith('/placeholder.svg')) return;
                    el.src = '/placeholder.svg';
                  }}
                  className="w-full h-48 sm:h-52 md:h-56 lg:h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              
              <div className="p-4 sm:p-5 md:p-6 pb-8 sm:pb-10 md:pb-12">
                <h3 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 sm:mb-3">{service.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
                  {service.description}
                </p>
                
                <div className="flex items-baseline justify-start">
                  <div className="flex items-end gap-1 sm:gap-2">
                    <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-accent">{service.price}</div>
                    {service.priceSuffix && (
                      <span className="text-[10px] sm:text-xs text-muted-foreground mb-0.5 sm:mb-1">{service.priceSuffix}</span>
                    )}
                  </div>
                </div>

                {/* Floating circular CTA */}
                <a
                  href={buildWhatsAppUrl(whatsappNumber, service.whatsappMessage, 'service-inquiry')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute -bottom-4 sm:-bottom-5 md:-bottom-6 right-3 sm:right-4 md:right-5 w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-accent text-black shadow-xl flex flex-col items-center justify-center gap-0.5 hover:brightness-95 transition"
                >
                  <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold tracking-widest">BOOK</span>
                  <span className="text-[8px] sm:text-[9px] md:text-[10px] font-bold tracking-widest">NOW</span>
                  <ArrowRight size={10} className="sm:hidden md:block md:size-3 lg:size-3.5 mt-0.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add custom styles for Swiper pagination */}
      {/* Inline global styles for section, not using styled-jsx */}
      <style>{`
        .swiper-pagination-bullet {
          background: #000 !important;
          opacity: 0.5;
        }
        .swiper-pagination-bullet-active {
          background: #000 !important;
          opacity: 1;
        }
        .swiper-pagination {
          bottom: 0 !important;
          position: relative !important;
          margin-top: 20px;
        }
      `}</style>
    </section>
  );
};

export default Services;