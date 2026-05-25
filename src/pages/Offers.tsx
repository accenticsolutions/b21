import React, { useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useWhatsappConfig, buildWhatsAppUrl } from '@/lib/whatsapp';
import { motion } from 'framer-motion';
import { Gift, Clock, Star } from 'lucide-react';

const Offers = () => {
  const { number: whatsappNumber } = useWhatsappConfig();
  const [selectedOffer, setSelectedOffer] = useState<number | null>(null);

  const offers = [
    {
      id: 1,
      title: '20% OFF Last-Minute Bookings',
      description: 'Book your appointment today and enjoy 20% discount on premium services. Perfect for last-minute touch-ups or pampering sessions!',
      discount: '20%',
      validity: 'Valid for today only',
      services: ['Hair Spa', 'Facials', 'Massage'],
      code: 'LASTMINUTE20',
      whatsappMessage: 'Hi B21! I want to avail the 20% OFF Last-Minute Bookings offer. Please let me know the available slots.',
    },
    {
      id: 2,
      title: 'Bridal Glow Package',
      description: 'Complete bridal transformation package including hair, makeup, skincare prep, and styling for your special day.',
      discount: '15%',
      validity: 'Valid until end of month',
      services: ['Bridal Makeup', 'Hair Styling', 'Facials', 'Threading'],
      code: 'BRIDAL15',
      whatsappMessage: 'Hi B21! I am interested in the Bridal Glow Package. Can you provide details and available dates?',
    },
    {
      id: 3,
      title: 'Hair Care Budget Pack',
      description: 'Affordable hair care package combining scalp treatment, hair spa, and conditioning in one session.',
      discount: '25%',
      validity: 'Valid whole month',
      services: ['Scalp Treatment', 'Hair Spa', 'Head Massage'],
      code: 'HAIR25',
      whatsappMessage: 'Hi B21! I would like to book the Hair Care Budget Pack. What are the pricing details?',
    },
    {
      id: 4,
      title: 'Skin Rejuvenation Special',
      description: 'Transform your skin with our premium facial and skincare treatment combo designed for all skin types.',
      discount: '30%',
      validity: 'Limited time offer',
      services: ['Facial', 'Skin Treatment', 'Detan'],
      code: 'SKIN30',
      whatsappMessage: 'Hi B21! I am interested in the Skin Rejuvenation Special. Please suggest suitable treatments for my skin type.',
    },
    {
      id: 5,
      title: 'Pre-Wedding Glow Series',
      description: 'Complete pre-wedding package with multiple sessions including skin prep, hair treatment, and confidence boost.',
      discount: '22%',
      validity: 'Valid 60 days before wedding',
      services: ['Hair Treatment', 'Facial Series', 'Makeup Trial'],
      code: 'PREWED22',
      whatsappMessage: 'Hi B21! I am planning my wedding and interested in the Pre-Wedding Glow Series. When can I book?',
    },
    {
      id: 6,
      title: 'Festive Beauty Refresh',
      description: 'Get ready for festivals with our special beauty packages including makeup, hair, and grooming.',
      discount: '18%',
      validity: 'Festival season special',
      services: ['Festive Makeup', 'Hair Styling', 'Grooming'],
      code: 'FESTIVE18',
      whatsappMessage: 'Hi B21! I want to avail the Festive Beauty Refresh offer. What are the package options?',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Section */}
        <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-br from-accent/20 via-background to-background">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">Exclusive Offers</h1>
              <p className="text-base sm:text-lg text-muted-foreground mb-2">
                Discover amazing deals on our premium beauty and salon services
              </p>
              <p className="text-sm sm:text-base text-muted-foreground max-w-2xl mx-auto">
                From bridal packages to hair care specials, find the perfect offer for you
              </p>
            </motion.div>
          </div>
        </section>

        {/* Offers Grid */}
        <section className="py-16 sm:py-20 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {offers.map((offer, index) => (
                <motion.div
                  key={offer.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer"
                  onClick={() => setSelectedOffer(selectedOffer === offer.id ? null : offer.id)}
                >
                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4 z-10 bg-accent text-white px-4 py-2 rounded-full font-bold text-lg flex items-center gap-2">
                    <Star size={16} />
                    {offer.discount}
                  </div>

                  {/* Gradient Background */}
                  <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="relative p-6 sm:p-8">
                    {/* Icon */}
                    <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mb-4">
                      <Gift className="text-accent" size={24} />
                    </div>

                    {/* Title */}
                    <h3 className="text-lg sm:text-xl font-bold mb-2 text-foreground">
                      {offer.title}
                    </h3>

                    {/* Validity */}
                    <div className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground mb-4">
                      <Clock size={14} />
                      <span>{offer.validity}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">
                      {offer.description}
                    </p>

                    {/* Services Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {offer.services.map((service) => (
                        <span
                          key={service}
                          className="px-3 py-1 bg-accent/10 text-accent text-xs rounded-full font-medium"
                        >
                          {service}
                        </span>
                      ))}
                    </div>

                    {/* Expandable Details */}
                    {selectedOffer === offer.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-border space-y-3"
                      >
                        <p className="text-sm text-muted-foreground">
                          <strong>Offer Code:</strong> {offer.code}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Click the button below to book your slot via WhatsApp
                        </p>
                      </motion.div>
                    )}

                    {/* CTA Button */}
                    <a
                      href={buildWhatsAppUrl(whatsappNumber, offer.whatsappMessage, `offer-${offer.id}`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full btn-luxury block text-center py-3 rounded-lg transition-all duration-300 hover:scale-105"
                      onClick={(e) => e.stopPropagation()}
                    >
                      Book Now
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 sm:py-20 bg-foreground text-background">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Don't Miss Out!
              </h2>
              <p className="text-base sm:text-lg mb-8 opacity-90">
                These exclusive offers are available for a limited time only. Book your appointment now and enjoy premium beauty services at unbeatable prices.
              </p>
              <a
                href={buildWhatsAppUrl(whatsappNumber, "Hi B21! I'd like to know about your current offers and book an appointment.", 'offers-cta')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block px-8 py-4 bg-accent text-white rounded-lg font-semibold hover:bg-accent/90 transition-all duration-300 hover:scale-105"
              >
                Contact Us Now
              </a>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Offers;
