import Image from "next/image";
import { ShieldCheck, Users, Calendar } from "lucide-react";
import { publicConfig } from "@/lib/config";

const portrait =
  "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1000&auto=format&fit=crop";

export default function AboutPage() {
  const historyMilestones = [
    {
      title: "30+ Years Experience",
      desc: "Our workshop was founded three decades ago. Over the years, we have designed and built thousands of custom wooden beds, tables, and cabinets.",
      icon: Calendar
    },
    {
      title: "Family Traditions",
      desc: "We are local craftsmen who believe in strong values. Families return to us for generations because they trust our materials and prices.",
      icon: Users
    },
    {
      title: "Sagwan & Sal Specialist",
      desc: "We choose and season high-grade Teak (Sagwan) and Indian Sal wood ourselves. This guarantees your furniture stays straight and strong.",
      icon: ShieldCheck
    }
  ];

  return (
    <div className="shell py-16 space-y-16">
      {/* Introduction */}
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-widest text-clay font-semibold">Our Story</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl text-ink leading-tight">
          Over 30 years at the carpentry workbench.
        </h1>
        <p className="mt-4 text-sm sm:text-base text-bark leading-relaxed">
          At {publicConfig.shopName}, we believe in creating furniture that becomes a part of your family history. 
          We work with seasoned hardwoods, construct strong joints by hand, and finish each piece to perfection.
        </p>
      </div>

      {/* Main Content Layout */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div className="relative aspect-[4/3] sm:aspect-[4/5] rounded-2xl overflow-hidden border-2 border-line bg-line/20 shadow-lg group">
          <Image
            src={portrait}
            alt="Craftsman working in workshop"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent"></div>
        </div>
        
        <div className="space-y-6 text-sm sm:text-base text-bark leading-relaxed">
          <p>
            For more than {publicConfig.experienceYears} years, we have been crafting furniture 
            the traditional way. No mass production lines, no cheap shortcuts. Every piece gets personal attention 
            from start to finish.
          </p>
          <p>
            We specialize in Teak (Sagwan) and Indian Sal. These woods are highly valued for their strength, 
            natural resistance to pests, and beautiful grains that look richer as years pass.
          </p>
          <p>
            Whether it is a heavy king-size platform bed, a classic cushioned sofa set, or a custom dining 
            table, we build it to support the weight and activity of busy family life.
          </p>
          <p className="font-semibold text-brass">
            Have a custom requirement or specific size measurements? We are happy to build it for you. 
            Browse our collection and tap the WhatsApp link to get a clear and direct quote!
          </p>
        </div>
      </div>

      {/* Milestones / Cards */}
      <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-line/60">
        {historyMilestones.map((item, i) => {
          const Icon = item.icon;
          return (
            <div key={i} className="rounded-2xl border border-line bg-paper p-8 hover:shadow-md transition-shadow duration-300 space-y-4">
              <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-sand text-brass">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-xl text-ink font-semibold">{item.title}</h3>
              <p className="text-sm text-bark leading-relaxed">{item.desc}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
