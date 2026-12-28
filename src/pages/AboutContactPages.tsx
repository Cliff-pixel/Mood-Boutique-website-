import { ArrowRight, ArrowUpRight, Instagram, MapPin, MessageCircle, Truck } from 'lucide-react';
import { buildWhatsAppUrl } from '../lib/format.ts';

const STOREFRONT_IMAGE = '/assets/aistudio/Store_Front_MOOD_f96352ad.png';
const LOOKBOOK_PORTRAIT = '/src/assets/images/mood_atelier_lookbook_1798423277388.jpg';

export function AboutPage({ onNavigate }: { onNavigate: (path: string) => void }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-center space-y-6 lg:col-span-5">
          <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
            What Is Your Mood Today?
          </p>
          <h1 className="font-display text-4xl leading-[0.96] font-bold tracking-wide text-[#071220] uppercase sm:text-6xl">
            Quiet Confidence. Built For Everyday Streets.
          </h1>
          <p className="text-base leading-relaxed text-[#4A5B6E]">
            mOOd BOUTIQUE is an independent contemporary street fashion destination rooted in clean form and urban self-expression. Every silhouette—from heavyweight brushed hoodies and crisp white tees to tailored dark indigo denim—is chosen to carry presence without noise.
          </p>
          <p className="text-base leading-relaxed text-[#4A5B6E]">
            We pair refined editorial presentation with seamless mobile ordering, serving customers across Nairobi and wider Kenya with transparent KES pricing, same-day rider dispatch, and personal WhatsApp support.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('/shop')}
              className="inline-flex h-12 items-center gap-2 bg-[#071220] px-7 text-xs font-semibold tracking-[0.16em] text-white uppercase hover:bg-[#173454]"
            >
              Shop Collection <ArrowRight className="h-4 w-4" />
            </button>
            <a
              href="https://www.instagram.com/mood_boutique2/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-[#071220] bg-white px-7 text-xs font-semibold tracking-[0.16em] text-[#071220] uppercase hover:bg-[#EAEFF5]"
            >
              <Instagram className="h-4 w-4" /> Instagram
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
          <div className="flex aspect-[3/4] items-center justify-center overflow-hidden border border-[#D6DEE8] bg-[#F8FAFC] p-4">
            <img
              src={STOREFRONT_IMAGE}
              alt="mOOd BOUTIQUE physical corner storefront with signage and window display"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain drop-shadow-[0_14px_22px_rgba(7,18,32,0.12)]"
            />
          </div>
          <div className="aspect-[3/4] overflow-hidden bg-[#EAEFF5]">
            <img
              src={LOOKBOOK_PORTRAIT}
              alt="Model wearing heavyweight white hoodie and dark indigo denim against midnight-navy wall"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactPage({ whatsappNumber }: { whatsappNumber: string }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <div className="border-b border-[#D6DEE8] pb-8">
        <p className="text-xs font-medium tracking-[0.22em] text-[#1E446D] uppercase">
          Customer Concierge
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold tracking-wide text-[#071220] uppercase sm:text-5xl">
          Contact & Delivery Info
        </h1>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="space-y-4 border border-[#D6DEE8] bg-[#EAEFF5] p-6">
          <MessageCircle className="h-5 w-5 text-[#0E233A]" />
          <h2 className="font-display text-xl font-bold text-[#071220] uppercase">
            WhatsApp Order Desk
          </h2>
          <p className="text-sm leading-relaxed text-[#4A5B6E]">
            Need sizing advice, fit photos, or urgent Nairobi rider coordination? Message our desk directly on WhatsApp.
          </p>
          <a
            href={buildWhatsAppUrl(
              whatsappNumber,
              'Hi mOOd BOUTIQUE, I have a question about sizing and availability.'
            )}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 bg-[#071220] px-6 text-xs font-semibold tracking-[0.14em] text-white uppercase hover:bg-[#173454]"
          >
            Message on WhatsApp <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="space-y-4 border border-[#D6DEE8] bg-[#EAEFF5] p-6">
          <Instagram className="h-5 w-5 text-[#0E233A]" />
          <h2 className="font-display text-xl font-bold text-[#071220] uppercase">
            Instagram Community
          </h2>
          <p className="text-sm leading-relaxed text-[#4A5B6E]">
            See lookbook previews, styling reels, and new arrival announcements on our official page.
          </p>
          <a
            href="https://www.instagram.com/mood_boutique2/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center gap-2 border border-[#071220] bg-white px-6 text-xs font-semibold tracking-[0.14em] text-[#071220] uppercase hover:bg-[#071220] hover:text-white"
          >
            Visit Instagram <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="space-y-3 border border-[#D6DEE8] bg-white p-6">
          <Truck className="h-5 w-5 text-[#0E233A]" />
          <h2 className="font-display text-xl font-bold text-[#071220] uppercase">
            Shipping & Dispatch
          </h2>
          <p className="text-sm leading-relaxed text-[#4A5B6E]">
            Orders placed before 3:00 PM EAT qualify for same-day Nairobi rider dispatch (KES 350 flat fee). Upcountry parcels across Kenya ship next day via trusted parcel couriers.
          </p>
        </div>

        <div className="space-y-3 border border-[#D6DEE8] bg-white p-6">
          <MapPin className="h-5 w-5 text-[#0E233A]" />
          <h2 className="font-display text-xl font-bold text-[#071220] uppercase">
            Returns & Exchanges
          </h2>
          <p className="text-sm leading-relaxed text-[#4A5B6E]">
            Unworn items with original tags may be exchanged for a different size within 7 days of delivery. Contact our WhatsApp desk with your order number to arrange an exchange.
          </p>
        </div>
      </div>
    </div>
  );
}
