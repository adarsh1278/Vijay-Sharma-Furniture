"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Instagram, Facebook, Youtube, Phone } from "lucide-react";
import { publicConfig } from "@/lib/config";
import { InstallAppButton } from "@/components/site/install-button";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Collection" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Visit Us" }
];

export function SiteHeader({
  announcementText,
  announcementActive,
  announcementLink
}: {
  announcementText?: string;
  announcementActive?: boolean;
  announcementLink?: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 flex flex-col w-full">
      {announcementActive && announcementText && (
        announcementLink ? (
          <Link
            href={announcementLink}
            className="bg-bark text-sand text-[11px] sm:text-xs font-semibold py-2.5 text-center uppercase tracking-widest px-4 border-b border-bark/20 shadow-sm hover:bg-ink hover:text-paper transition-all duration-300 block"
          >
            {announcementText}
          </Link>
        ) : (
          <div className="bg-bark text-sand text-[11px] sm:text-xs font-semibold py-2.5 text-center uppercase tracking-widest px-4 border-b border-bark/20 shadow-sm">
            {announcementText}
          </div>
        )
      )}
      <header className="border-b border-line bg-sand/90 backdrop-blur-md transition-all duration-300 w-full">
      <div className="shell flex items-center justify-between py-4">
        {/* Branding & Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-10 w-10 overflow-hidden rounded-full border border-line bg-paper shadow-sm transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo.jpg"
              alt="VS Logo"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-lg font-600 text-ink tracking-tight transition-colors group-hover:text-brass">
              Vijay Sharma
            </span>
            <span className="text-[10px] font-medium tracking-wider uppercase text-clay mt-0.5">
              Furniture House
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-bark hover:text-brass transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:h-[2px] after:w-0 hover:after:w-full after:bg-brass after:transition-all after:duration-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Call To Action & Social Icons */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/sharma_furniture_house"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-brass transition-colors"
              aria-label="Instagram"
            >
              <Instagram size={18} />
            </a>
            <a
              href="https://facebook.com/sharmafurniturehouse"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-brass transition-colors"
              aria-label="Facebook"
            >
              <Facebook size={18} />
            </a>
            <a
              href="https://youtube.com/@sharmafurniturehouse"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate hover:text-brass transition-colors"
              aria-label="YouTube"
            >
              <Youtube size={18} />
            </a>
          </div>

          <InstallAppButton className="hidden lg:inline-flex items-center gap-2 text-xs font-semibold text-brass border border-brass/40 rounded-full px-4 py-2 hover:bg-brass hover:text-paper transition-all duration-300 shadow-sm cursor-pointer" />

          <a
            href={`tel:${publicConfig.whatsappNumber}`}
            className="inline-flex items-center gap-2 text-sm font-medium text-ink border border-ink rounded-full px-5 py-2 hover:bg-ink hover:text-paper transition-all duration-300 shadow-sm hover:shadow"
          >
            <Phone size={14} />
            <span>{publicConfig.phoneDisplay}</span>
          </a>
        </div>

        {/* Hamburger Menu Toggle (Mobile Only) */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 -mr-2 text-ink md:hidden hover:text-brass transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-line bg-sand/98 backdrop-blur-xl transition-all duration-300 animate-in fade-in duration-300">
          <div className="shell py-6 flex flex-col gap-6">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-base font-medium text-bark hover:text-brass py-1 transition-colors border-b border-line/45"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-5 pt-2">
              <InstallAppButton className="flex items-center justify-center gap-2 rounded-full border border-brass/40 text-brass py-3 text-sm font-medium hover:bg-brass hover:text-paper transition-colors shadow-sm cursor-pointer" />

              <a
                href={`tel:${publicConfig.whatsappNumber}`}
                className="flex items-center justify-center gap-2 rounded-full bg-ink text-paper py-3 text-sm font-medium hover:bg-bark transition-colors shadow-sm"
              >
                <Phone size={16} />
                <span>Call {publicConfig.phoneDisplay}</span>
              </a>

              <div className="flex items-center justify-center gap-6 py-2">
                <a
                  href="https://instagram.com/sharma_furniture_house"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 w-10 rounded-full border border-line bg-paper text-slate hover:text-brass transition-colors shadow-sm"
                  aria-label="Instagram"
                >
                  <Instagram size={20} />
                </a>
                <a
                  href="https://facebook.com/sharmafurniturehouse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 w-10 rounded-full border border-line bg-paper text-slate hover:text-brass transition-colors shadow-sm"
                  aria-label="Facebook"
                >
                  <Facebook size={20} />
                </a>
                <a
                  href="https://youtube.com/@sharmafurniturehouse"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center h-10 w-10 rounded-full border border-line bg-paper text-slate hover:text-brass transition-colors shadow-sm"
                  aria-label="YouTube"
                >
                  <Youtube size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
    </div>
  );
}
