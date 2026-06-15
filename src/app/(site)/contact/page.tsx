import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook, Youtube } from "lucide-react";
import { publicConfig } from "@/lib/config";

export default function ContactPage() {
  const whatsappLink = `https://wa.me/${publicConfig.whatsappNumber}?text=${encodeURIComponent(
    `Namaste ${publicConfig.shopName}, I would like to know more about your furniture.`
  )}`;

  return (
    <div className="shell py-16 space-y-16">
      {/* Header and description */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xs uppercase tracking-widest text-clay font-semibold">Get in Touch</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl text-ink leading-tight">
            Come see the wood in person.
          </h1>
          <p className="mt-4 text-sm sm:text-base text-bark leading-relaxed">
            The best way to choose furniture is to touch it, feel the weight, and see the honest grain. 
            Visit our workshop showroom or drop us a message. We are happy to talk about wood, sizes, and custom designs.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-ink text-paper px-8 py-4 text-sm font-medium hover:bg-bark transition-all duration-300 shadow-md"
            >
              <MessageCircle size={18} />
              Message on WhatsApp
            </a>
            
            {/* Quick social links */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/sharma_furniture_house"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center h-12 w-12 rounded-full border border-line bg-paper text-slate hover:text-brass hover:border-brass transition-all duration-300 shadow-sm"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="https://facebook.com/sharmafurniturehouse"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center h-12 w-12 rounded-full border border-line bg-paper text-slate hover:text-brass hover:border-brass transition-all duration-300 shadow-sm"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href="https://youtube.com/@sharmafurniturehouse"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center h-12 w-12 rounded-full border border-line bg-paper text-slate hover:text-brass hover:border-brass transition-all duration-300 shadow-sm"
                aria-label="YouTube"
              >
                <Youtube size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border-2 border-line overflow-hidden shadow-lg bg-line/20 aspect-[4/3] relative">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3575.4057868010375!2d80.1716014!3d26.1528713!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c55003d4b001d%3A0x899ff623e0b44bb7!2sSharma%20Furniture%20House!5e0!3m2!1sen!2sin!4v1718446000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={true}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Sharma Furniture House Google Map Location Card"
          ></iframe>
        </div>
      </div>

      {/* Info Cards Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="rounded-2xl border border-line bg-paper p-8 hover:shadow-md transition-shadow duration-300">
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-sand text-brass">
            <MapPin size={24} />
          </div>
          <p className="mt-6 text-xs uppercase tracking-widest text-clay font-semibold">Our Showroom</p>
          <a
            href="https://www.google.com/maps/place/Sharma+Furniture+House/@26.1528713,80.1716014,17z"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 block text-base text-ink font-semibold hover:text-brass transition-colors leading-relaxed"
          >
            {publicConfig.address}
          </a>
          <p className="mt-2 text-xs text-slate">Tap for driving directions & map reviews</p>
        </div>

        <div className="rounded-2xl border border-line bg-paper p-8 hover:shadow-md transition-shadow duration-300">
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-sand text-brass">
            <Phone size={24} />
          </div>
          <p className="mt-6 text-xs uppercase tracking-widest text-clay font-semibold">Call or Message</p>
          <a 
            href={`tel:${publicConfig.whatsappNumber}`} 
            className="mt-2 block text-2xl font-display text-ink font-semibold hover:text-brass transition-colors"
          >
            {publicConfig.phoneDisplay}
          </a>
          <p className="mt-2 text-xs text-slate">Available 10:00 AM to 8:00 PM (Weekly Off: Tuesday)</p>
        </div>

        <div className="rounded-2xl border border-line bg-paper p-8 hover:shadow-md transition-shadow duration-300">
          <div className="h-12 w-12 flex items-center justify-center rounded-xl bg-sand text-brass">
            <Mail size={24} />
          </div>
          <p className="mt-6 text-xs uppercase tracking-widest text-clay font-semibold">Email Us</p>
          <a 
            href={`mailto:${publicConfig.email}`} 
            className="mt-2 block text-lg text-ink font-semibold hover:text-brass transition-colors break-words"
          >
            {publicConfig.email}
          </a>
          <p className="mt-2 text-xs text-slate">For corporate quotes, designs & billing queries</p>
        </div>
      </div>
    </div>
  );
}
