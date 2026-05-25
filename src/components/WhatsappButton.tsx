import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

const WhatsappButton = () => {
  return (
    <a
      href="https://wa.me/918093081930?text=Hello%20B21!%20I%20would%20like%20to%20book%20an%20appointment."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-6 md:right-8 bottom-20 md:bottom-28 z-50 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg flex items-center px-4 py-3 md:px-5 md:py-4 text-sm md:text-lg font-semibold transition-colors animate-bounce"
      style={{ boxShadow: "0 4px 16px rgba(0,0,0,0.15)", transition: 'bottom 0.3s' }}
      aria-label="Chat on WhatsApp for bookings"
    >
      <FontAwesomeIcon icon={faWhatsapp} className="mr-2" size="lg" />
      For bookings
    </a>
  );
};

export default WhatsappButton;
