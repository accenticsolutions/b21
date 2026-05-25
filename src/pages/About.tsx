import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import LocationsSection from '@/components/LocationsSection';
import JourneySection from '@/components/JourneySection';

export default function AboutPage(){
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24">
        {/* Hero Image Section */}
        <section className="relative h-32 sm:h-40 md:h-48 lg:h-56 w-full overflow-hidden">
          <img 
            src="/images/DSC05021.jpg" 
            alt="B21 India Salon & Spa - Premium Beauty Services in Bhubaneswar"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/40"></div>
        </section>

        <section className="py-16 sm:py-20 md:py-24 container mx-auto px-4 max-w-5xl">
          <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-8 sm:mb-10 md:mb-12 leading-tight">
            About B21 India – Best Unisex Salon & Spa in Bhubaneswar
          </h1>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-8">
              B21 Unisex Salon was established in 2014 in Saheednagar, Bhubaneswar, Odisha. It is one of the most affordable unisex salons in the area, offering haircut, threading, facial, waxing, hair color, and styling services for men and women. If you are looking for a salon in saheed nagar or the best salon in Bhubaneswar, B21 is your ultimate destination. We are also recognized as the best salon in saheed nagar and a top choice for anyone searching for a salon near me in Bhubaneswar.
            </p>
            <JourneySection />
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mt-12 mb-6">Our Story</h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-6">
              Established in 2014, B21 India has become one of the most trusted and top-rated salons in Odisha, known for its blend of modern style, premium products, and expert professionals. We are widely regarded as the best salon in Bhubaneswar and the best salon in saheednagar, catering to all your grooming needs.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-8">
              Founded by Mr. Satish Patra, B21 was created with one vision — to bring world-class beauty and grooming experiences to Bhubaneswar at affordable prices.
            </p>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mt-12 mb-6">Why Choose B21 Salon</h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-6">
              At B21, we believe beauty is more than appearance — it's confidence, comfort, and care. We are the best unisex salon in Bhubaneswar and a trusted salon in sahidnagar for men and women alike.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-4">Our salon offers:</p>
            <ul className="space-y-3 mb-8 text-muted-foreground">
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Professional hair styling, haircuts, and treatments. Check our competitive hair smoothening price in Bhubaneswar and hair straightening price in Bhubaneswar for premium quality results.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Advanced hair treatments including hair btx treatment Bhubaneswar and hair btx treatment price in Bhubaneswar at affordable rates. We also specialize in permanent hair straightening Sahidnagar and permanent hair straightening price in Bhubaneswar.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Looking for a hair spa near me Bhubaneswar? We offer relaxing hair spa therapies at the best hair spa price in Bhubaneswar to rejuvenate your locks.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Expert hair smoothening Bhubaneswar and hair straightening Sahidnagar services using international techniques and premium brands.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Bridal and party makeup services by expert makeup artists in Bhubaneswar.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Advanced facial and skincare treatments customized for every skin type.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Body spa and massage therapies for relaxation and wellness.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Men's grooming, beard shaping, and hairstyling by trained stylists.</span>
              </li>
              <li className="flex items-start">
                <span className="text-accent mr-3 mt-1">•</span>
                <span>Pedicure, manicure, and body polishing with top hygiene standards.</span>
              </li>
            </ul>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-8">
              Each service is performed with precision and care by our team of professional stylists, beauticians, and therapists, ensuring every visit to B21 becomes a truly memorable experience. Whether you are searching for salons in saheednagar or salons in saheed nagar, our expertise is unmatched. We are proud to be the best salon in saheednagar and a trusted salon in saheed nagar for the local community.
            </p>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mt-12 mb-6">Our USP – Redefining Salon Experience in Bhubaneswar</h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-6">
              What makes B21 India unique is our commitment to personalized care, premium quality, and hygiene. We use only globally trusted brands for all hair, skin, and spa services.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-6">
              From bridal makeup packages to hair smoothening, keratin, hair btx treatment, and color treatments, every service is handled with perfection and professionalism. We offer the most competitive hair straightening price in Bhubaneswar and permanent hair straightening price in Bhubaneswar without compromising on quality.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-8">
              Our luxurious ambiance, customer-first approach, and continuous innovation have made us one of the best-rated salons in Bhubaneswar. When you search for a salon in saheed nagar, salon in sahidnagar, or simply salon near me, B21 India is the name that stands out.
              Whether it's your wedding look, monthly grooming, or a relaxing spa day, B21 India is your go-to destination for beauty, style, and self-care.
            </p>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mt-12 mb-6">Our Mission</h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-6">
              To redefine beauty standards in Odisha by offering affordable salon services that blend global trends with Indian elegance. We strive to be the top-rated salon in Bhubaneswar for every grooming need.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-8">
              We aim to make every client feel pampered, confident, and refreshed after every visit.
            </p>

            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl font-bold mt-12 mb-6">Visit Us Today</h2>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-6">
              If you're searching for the best salon in Bhubaneswar, a trusted unisex salon near me, or a top bridal makeup artist in Odisha, B21 India is the name you can trust. Our branches in Saheednagar and other prime locations make us the most convenient salon in saheed nagar for residents. We are proudly recognized as the best salon in sahidnagar and a top-rated salon in saheed nagar for all your beauty and grooming needs.
            </p>
            <p className="text-base sm:text-lg leading-relaxed text-muted-foreground mb-12">
              Experience the art of transformation and let our experts help you discover your most beautiful self. Book your appointment today for hair smoothening Bhubaneswar, hair straightening Sahidnagar, or any of our premium services at the best salon in Sahidnagar and beyond.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}