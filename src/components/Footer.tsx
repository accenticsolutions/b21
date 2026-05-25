import { motion } from 'framer-motion';
import { Link as RouterLink } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Youtube } from 'lucide-react';
import { GrDirections } from 'react-icons/gr';
import { useWhatsappConfig } from '@/lib/whatsapp';

const Footer = () => {
  const { url: whatsappUrl } = useWhatsappConfig("Hello B21! I'd like to get in touch.", 'footer-contact');

  // SEO Keywords - rendered visually hidden for accessibility & SEO
  const seoKeywords = [
    "b21", "b21 salon", "b21 salon bhubaneswar", "b21 hair beauty spa industrial area kharvela nagar bhubaneswar odisha",
    "b21 bhubaneswar", "b21 near me", "b21 salon near me", "b21 salon price list", "b21 salon ram mandir",
    "b21 salon satya nagar", "b21 bhubaneswar near ram mandir", "b21 bhubaneswar price list", "b21 cuttack",
    "b21 nail extension", "b21 parlour", "b21 parlour near me", "b21 ram mandir", "b21 ram mandir square",
    "b21 salon in bhubaneswar", "b21 salon patia", "b21 salon biju pattnaik college road jayadev vihar bhubaneswar odisha",
    "b21 spa", "b12 salon bhubaneswar", "b12 salon",
    "salon near me", "salon near me for men", "salons near me", "saloon near by me", "saloon near me",
    "salon", "salons", "hair salon", "hair salon near me", "hair salon for men near me within 400m",
    "hair cutting salon near me", "barber shop near me", "nearest salon near me", "nearest salon for men",
    "best salon near me for men", "unisex salon near me open now", "parlour near me", "beauty parlour near me",
    "ladies parlour near me", "gents parlour near me", "gents salon near me", "men salon near me",
    "mens hair salon near me", "mens saloon near by me", "nearby salon for men", "salon near me under 200 price",
    "salon in bhubaneswar", "salon bhubaneswar", "bbsr salon", "hair salon in bhubaneswar",
    "hair spa in bhubaneswar", "hair spa bhubaneswar", "spa in bhubaneswar",
    "top 10 salon in bhubaneswar with price list", "beauty parlour in bhubaneswar", "parlour in bhubaneswar",
    "best salon in bhubaneswar", "best salon bhubaneswar", "best hair salon bhubaneswar",
    "best hair spa in bhubaneswar", "best haircut salon in bhubaneswar", "bhubaneswar hair cut center",
    "hair smoothening price in bhubaneswar", "hair smoothening price", "hair spa price in bhubaneswar", "hair spa price",
    "hair spa price in odisha", "hair and face spa price in bhubaneswar", "hair straightening price in bhubaneswar",
    "hair straightening in bhubaneswar", "hair straightening in bbsr", "permanent hair straightening price in bhubaneswar",
    "keratin treatment price in salon near me", "hair botox treatment price in bhubaneswar", "hair botox price in bhubaneswar",
    "nanoplastia hair treatment price in bhubaneswar", "korean hair spa price bhubaneswar",
    "hair keratin treatment price near bhubaneswar odisha", "hair keratin offer bhubaneswar",
    "hair colour price in bhubaneswar", "hair colour in b21 salon price", "hair extensions in bhubaneswar price list",
    "permanent hair extensions price in bhubaneswar", "dandruff treatment at parlour bhubaneswar price",
    "hair wash price in parlour", "hair cut price in bhubaneswar", "hair cut prices at b21 bhubaneswar",
    "butterfly haircut price in bhubaneswar", "layered cut price in bhubaneswar", "hair crimping price in parlour bbsr",
    "pedicure price in bhubaneswar best", "nail extension bhubaneswar price list", "hair spa offers near me",
    "nail extension", "nail extension bhubaneswar", "nail extension near me", "hair extensions bhubaneswar",
    "hair extensions in bhubaneswar", "hair colouring", "hair dye", "hair ironing", "hair straightener",
    "hair volume spa", "hair spa", "haircut", "hair cut", "straightening hair", "hair straightening",
    "perm hair", "ear piercing near me", "ear piercing bhubaneswar", "bridal makeup in bhubaneswar",
    "beard colour near me", "beard trimming for men", "massage men bbsr", "spa near me", "saloon and spa", "spa",
    "Best salon in Bhubaneswar", "Salons in Saheed Nagar", "Salon in Saheed Nagar", "Hair spa near me Bhubaneswar", "Best salon in Sahidnagar"
  ].join(", ");

  return (
    <footer className="bg-luxury-black text-white py-12">
      {/* SEO Keywords - Visually hidden but accessible to search engines & screen readers */}
      <span className="sr-only">{seoKeywords}</span>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {/* Brand Section - 3 columns */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-heading text-3xl font-bold mb-4 text-accent">B21</h3>
            <p className="text-white/80 mb-6 leading-relaxed text-sm">
              Experience Affordable and redefine beauty at B21. Your personal escape to elegance 
              and style in the heart of the city.
            </p>
            <div className="flex space-x-3">
              <a href="https://www.instagram.com/b21india/?hl=en" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="https://www.facebook.com/share/19NxUrEv5R/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="https://youtube.com/@b21india?si=4jeH5c6LQDX2CL0-" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors" aria-label="YouTube">
                <Youtube size={16} />
              </a>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors" aria-label="WhatsApp">
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12.004 2.003c-5.523 0-9.997 4.474-9.997 9.997 0 1.762.468 3.484 1.354 4.995l-1.432 5.238a1.001 1.001 0 0 0 1.232 1.232l5.238-1.432a9.96 9.96 0 0 0 4.995 1.354c5.523 0 9.997-4.474 9.997-9.997s-4.474-9.997-9.997-9.997zm0 18.001a8.01 8.01 0 0 1-4.073-1.13l-.29-.17-3.104.849.849-3.104-.17-.29a8.01 8.01 0 0 1-1.13-4.073c0-4.418 3.582-8 8-8s8 3.582 8 8-3.582 8-8 8zm4.406-5.845c-.242-.121-1.434-.707-1.655-.788-.222-.081-.384-.121-.546.121-.161.242-.626.788-.768.95-.141.161-.283.181-.525.06-.242-.121-1.022-.377-1.946-1.202-.719-.641-1.205-1.433-1.347-1.675-.141-.242-.015-.373.106-.494.109-.108.242-.283.363-.424.121-.141.161-.242.242-.404.081-.161.04-.303-.02-.424-.06-.121-.545-1.314-.747-1.799-.197-.474-.398-.41-.545-.418-.141-.007-.303-.009-.464-.009s-.424.06-.646.303c-.222.242-.848.828-.848 2.018 0 1.19.868 2.341.988 2.502.121.161 1.707 2.607 4.14 3.553.579.199 1.029.317 1.38.406.579.147 1.106.126 1.522.077.464-.054 1.434-.586 1.637-1.152.202-.566.202-1.051.141-1.152-.06-.101-.22-.161-.462-.282z"/></svg>
              </a>
            </div>
          </motion.div>

          {/* Services Section - 3 columns */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li><RouterLink to="/#services" className="text-white/80 hover:text-accent transition-colors">Hair Styling</RouterLink></li>
              <li><RouterLink to="/#services" className="text-white/80 hover:text-accent transition-colors">Skin Care</RouterLink></li>
              <li><RouterLink to="/#services" className="text-white/80 hover:text-accent transition-colors">Nail Art</RouterLink></li>
              <li><RouterLink to="/#services" className="text-white/80 hover:text-accent transition-colors">Bridal Packages</RouterLink></li>
              <li><RouterLink to="/#services" className="text-white/80 hover:text-accent transition-colors">Makeup Services</RouterLink></li>
            </ul>
            {/* SEO Keywords - Non-clickable */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <p className="text-[10px] text-white/30 leading-relaxed">
                Best salon in Bhubaneswar • Best hair salon Bhubneswar • Hair spa price in Bhubaneswar • Hair smoothening price in Bhubaneswar • Hair straightening price in Bhubaneswar • Hair botox treatment price • Keratin treatment price • Permanent hair straightening • Nail extension Bhubaneswar • Bridal makeup in Bhubaneswar • Salon near me • Hair salon in Bhubaneswar • Salons in Saheed Nagar • B21 Salon Bhubaneswar • Beauty parlour near me • Top salon in BBSR • Hair extensions Bhubaneswar • Hair colouring price • Unisex salon near me • Gents salon near me • Hair cut price Bhubaneswar
              </p>
            </div>
          </motion.div>

          {/* Quick Links - 2 columns */}
          <motion.div
            className="lg:col-span-2"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><RouterLink to="/services" className="text-white/80 hover:text-accent transition-colors">Services</RouterLink></li>
              <li><RouterLink to="/gallery" className="text-white/80 hover:text-accent transition-colors">Gallery</RouterLink></li>
              <li><RouterLink to="/blog" className="text-white/80 hover:text-accent transition-colors">Blog</RouterLink></li>
              <li><RouterLink to="/about" className="text-white/80 hover:text-accent transition-colors">About Us</RouterLink></li>
            </ul>
          </motion.div>

          {/* Contact Info - 4 columns with maps on right */}
          <motion.div
            className="lg:col-span-4"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="font-semibold text-lg mb-4">Contact Us</h4>
            <div className="space-y-4">
              
              {/* B21 Saheed Nagar */}
              <div className="flex items-start gap-2 mb-1">
                <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <h5 className="font-semibold text-white text-sm">B21 Salon - Saheed Nagar</h5>
                    <a 
                      href="https://maps.app.goo.gl/AerZh9QuwzMPJWdh8" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-accent hover:text-white transition-colors flex-shrink-0"
                      aria-label="Get directions"
                    >
                      <GrDirections size={14} />
                    </a>
                  </div>
                  <a 
                    href="https://maps.app.goo.gl/AerZh9QuwzMPJWdh8" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-accent transition-colors text-xs block"
                  >
                    Opposite BMC Bhawani Mall Exitgate<br />
                    Saheed Nagar, Bhubaneswar 751007
                  </a>
                  <span className="text-[9px] text-white/20 block mt-1">Salons in Saheed Nagar • Best salon</span>
                </div>
              </div>

              {/* B21 Hair Beauty Spa */}
              <div className="flex items-start gap-2 mb-1">
                <MapPin size={16} className="text-accent mt-0.5 flex-shrink-0" />
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <h5 className="font-semibold text-white text-sm">B21 Hair Beauty Spa</h5>
                    <a 
                      href="https://maps.app.goo.gl/WQsAh75ccsRMUd3z5" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-accent hover:text-white transition-colors flex-shrink-0"
                      aria-label="Get directions"
                    >
                      <GrDirections size={14} />
                    </a>
                  </div>
                  <a 
                    href="https://maps.app.goo.gl/WQsAh75ccsRMUd3z5" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white/70 hover:text-accent transition-colors text-xs block"
                  >
                    Subham Market Complex, Industrial Area<br />
                    Kharvela Nagar, Bhubaneswar 751001
                  </a>
                  <span className="text-[9px] text-white/20 block mt-1">Salon near me • Best salon</span>
                </div>
              </div>

              {/* Phone Numbers */}
              <div className="pt-3 border-t border-white/10 space-y-1">
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-accent flex-shrink-0" />
                  <a href="tel:+918093081930" className="text-white/80 hover:text-accent transition-colors text-sm">
                    +91 80930-81930
                  </a>
                </div>
                <div className="flex items-center gap-2 ml-6">
                  <a href="tel:+919090034567" className="text-white/80 hover:text-accent transition-colors text-sm">
                    +91 90900-34567
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-accent flex-shrink-0" />
                <a href="mailto:contact@b21india.com" className="text-white/80 hover:text-accent transition-colors text-sm">
                  contact@b21india.com
                </a>
              </div>

              {/* Hours */}
              <div className="text-xs text-white/50 pt-2 flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                Open Daily 10:30 AM – 8:30 PM
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-white/10 mt-8 pt-6 text-center"
        >
          <p className="text-white/50 text-xs">
            Copyright © 2026 B21 Salon All rights reserved.
          </p>
          <p className="text-[10px] text-white/20 mt-1">
            Serving Saheed Nagar • Kharvela Nagar • Bhubaneswar • Odisha
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;