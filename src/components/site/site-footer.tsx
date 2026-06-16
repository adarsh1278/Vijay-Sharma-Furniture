import Link from "next/link";
import Image from "next/image";
import { Instagram, Facebook, Youtube, MapPin, Phone, Mail } from "lucide-react";
import { publicConfig } from "@/lib/config";
import { InstallAppButton } from "@/components/site/install-button";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ink text-sand mt-24">
      <div className="shell py-16 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1: Logo & Branding */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative h-12 w-12 overflow-hidden rounded-full border border-bark bg-paper shadow-md">
              <Image
                src="/logo.jpg"
                alt="VS Logo"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-display text-xl font-600 leading-tight text-paper">{publicConfig.shopName}</p>
              <p className="text-[10px] uppercase tracking-wider text-brass font-medium">Quality & Trust</p>
            </div>
          </div>
          <p className="text-sm text-line/75 max-w-xs leading-relaxed">{publicConfig.tagline}</p>
          
          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com/sharma_furniture_house"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-8 w-8 rounded-full bg-bark hover:bg-brass text-line hover:text-paper transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={16} />
            </a>
            <a
              href="https://facebook.com/sharmafurniturehouse"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-8 w-8 rounded-full bg-bark hover:bg-brass text-line hover:text-paper transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={16} />
            </a>
            <a
              href="https://youtube.com/@sharmafurniturehouse"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center h-8 w-8 rounded-full bg-bark hover:bg-brass text-line hover:text-paper transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={16} />
            </a>
          </div>
        </div>

        {/* Column 2: Explore */}
        <div>
          <p className="eyebrow text-brass font-semibold">Explore</p>
          <div className="mt-4 flex flex-col gap-2.5">
            <Link href="/" className="text-sm text-line/80 hover:text-paper transition-colors">
              Home
            </Link>
            <Link href="/products" className="text-sm text-line/80 hover:text-paper transition-colors">
              Collection
            </Link>
            <Link href="/about" className="text-sm text-line/80 hover:text-paper transition-colors">
              Our Story
            </Link>
            <Link href="/contact" className="text-sm text-line/80 hover:text-paper transition-colors">
              Visit Us
            </Link>
          </div>
        </div>

        {/* Column 3: Contact */}
        <div className="space-y-3.5">
          <p className="eyebrow text-brass font-semibold">Visit Us</p>
          <div className="flex items-start gap-2.5 text-sm text-line/80">
            <MapPin size={16} className="text-brass mt-0.5 shrink-0" />
            <a 
              href="https://www.google.com/maps/place/Sharma+Furniture+House/@26.1528713,80.1716014,17z"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-paper transition-colors"
            >
              {publicConfig.address}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-line/80">
            <Phone size={16} className="text-brass shrink-0" />
            <a href={`tel:${publicConfig.whatsappNumber}`} className="hover:text-paper transition-colors">
              {publicConfig.phoneDisplay}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-sm text-line/80">
            <Mail size={16} className="text-brass shrink-0" />
            <a href={`mailto:${publicConfig.email}`} className="hover:text-paper transition-colors">
              {publicConfig.email}
            </a>
          </div>
        </div>

        {/* Column 4: Embed Map */}
        <div>
          <p className="eyebrow text-brass font-semibold">Find Us</p>
          <div className="mt-4 rounded-lg overflow-hidden border border-bark/60 bg-bark/35 shadow-inner">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.4057868010375!2d80.1716014!3d26.1528713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c55003d4b001d%3A0x899ff623e0b44bb7!2sSharma%20Furniture%20House!5e0!3m2!1sen!2sin!4v1718446000000!5m2!1sen!2sin"
              width="100%"
              height="150"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Sharma Furniture House Google Map Location"
            ></iframe>
          </div>
        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-bark">
        <div className="shell py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-line/50">
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
            <span>&copy; {new Date().getFullYear()} {publicConfig.shopName}. All rights reserved.</span>
            <span className="hidden sm:inline text-bark">|</span>
            <InstallAppButton className="inline-flex items-center gap-1.5 text-brass hover:text-paper transition-colors duration-300 font-medium cursor-pointer" />
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <span>Made with</span>
            <span className="text-brass animate-pulse">❤️</span>
            <span>by</span>
            <a
              href="https://adarsh1278.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass hover:text-paper font-medium transition-colors duration-300 underline decoration-dotted decoration-brass hover:decoration-paper underline-offset-4"
            >
              Adarsh
            </a>
            <span>&</span>
            <a
              href="https://github.com/meaaditiya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brass hover:text-paper font-medium transition-colors duration-300 underline decoration-dotted decoration-brass hover:decoration-paper underline-offset-4"
            >
              Aditya
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
