import { ArrowUpRight } from 'lucide-react';
import { MoodLogo } from './MoodLogo.tsx';

interface FooterProps {
  whatsappNumber: string;
  onNavigate: (path: string) => void;
}

export function Footer({ whatsappNumber, onNavigate }: FooterProps) {
  const cleanWa = whatsappNumber.replace(/\D/g, '') || '254700000000';

  return (
    <footer className="border-t border-white/10 bg-[#071220] text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              aria-label="mOOd Boutique Home"
              className="inline-block transition-opacity hover:opacity-90"
            >
              <MoodLogo variant="onDark" className="h-12 w-auto" />
            </button>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#7AA2CC] uppercase">
              WHAT IS YOUR MOOD TODAY?
            </p>
            <p className="max-w-xs text-sm leading-relaxed text-[#CBD6E2]">
              Your style. Your statement. Your mood. Contemporary urban street fashion curated for confident everyday expression.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#7AA2CC] uppercase">
              Shop
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EBF0F5]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/shop')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  All Pieces
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/new-arrivals')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/collections')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Collections
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Brand Story
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support & Policies */}
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#7AA2CC] uppercase">
              Customer Care
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EBF0F5]">
              <li>Same-day Nairobi rider dispatch (KES 350 flat fee)</li>
              <li>Next-day Kenya parcel delivery via verified couriers</li>
              <li>7-day size exchange on unworn tagged garments</li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('/contact')}
                  className="underline underline-offset-4 transition-colors hover:text-white"
                >
                  Shipping, Returns & Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Connect & Payments */}
          <div className="space-y-4">
            <h3 className="text-xs font-semibold tracking-[0.18em] text-[#7AA2CC] uppercase">
              Connect & Payments
            </h3>
            <div className="space-y-2 text-sm">
              <a
                href="https://www.instagram.com/mood_boutique2/"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-white transition-opacity hover:opacity-80"
              >
                Instagram (@mood_boutique2) <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-white transition-opacity hover:opacity-80"
              >
                WhatsApp Order Desk <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="border-t border-[#1D446E] pt-4 text-xs text-[#CBD6E2]">
              <p className="font-semibold tracking-[0.12em] text-white uppercase">
                Accepted Channels
              </p>
              <p className="mt-1.5 leading-relaxed">
                WhatsApp Concierge · M-Pesa (Safaricom Daraja STK) · Pay on Delivery (Nairobi)
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#1D446E] pt-8 text-xs text-[#9FB4C9] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} mOOd BOUTIQUE. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.instagram.com/mood_boutique2/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
            >
              @mood_boutique2
            </a>
            <a href="/sitemap.xml" className="hover:text-white">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
