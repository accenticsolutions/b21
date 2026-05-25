import Image from 'next/image';
import Link from 'next/link';

export default function Footer(){
  return (
    <footer className="bg-black text-white mt-32">
      <div className="max-w-7xl mx-auto px-6 py-16 grid gap-10 md:grid-cols-4">
        <div>
          <div className="relative w-32 h-14 mb-4">
            <Image src="/logo-white.webp" alt="B21" fill style={{ objectFit:'contain' }} sizes="128px" />
          </div>
          <p className="text-sm text-white/60">Elevating Hair | Beauty | Spa experiences.</p>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Explore</h3>
          <ul className="space-y-2 text-sm">
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/gallery">Gallery</Link></li>
            <li><Link href="/locations">Locations</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/blog">Blog</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold mb-3">Contact</h3>
          <p className="text-sm space-y-1">
            <span className="block">+91 98765 43210</span>
            <span className="block">hello@b21salon.com</span>
          </p>
        </div>
        <div className="text-sm">
          <h3 className="font-semibold mb-3">Follow</h3>
          <p>Instagram • Facebook • Twitter</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/50 flex flex-col items-center gap-2">
        <span>© {new Date().getFullYear()} B21. All rights reserved.</span>
        <div className="flex flex-wrap gap-4 justify-center mt-2">
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-green-700/80 text-white/90 text-[11px] font-semibold" title="Site uses HTTPS and SSL/TLS encryption">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" rx="10" fill="#22C55E"/><path d="M6.5 10.5L9 13L14 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            HTTPS Secure
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-blue-700/80 text-white/90 text-[11px] font-semibold" title="Optimized for Core Web Vitals (LCP, FID, CLS)">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" rx="10" fill="#2563EB"/><path d="M6.5 10.5L9 13L14 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Core Web Vitals
          </span>
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-amber-600/80 text-white/90 text-[11px] font-semibold" title="Mobile usability verified">
            <svg width="14" height="14" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" rx="10" fill="#F59E42"/><path d="M6.5 10.5L9 13L14 8" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
            Mobile Friendly
          </span>
        </div>
      </div>
    </footer>
  );
}
