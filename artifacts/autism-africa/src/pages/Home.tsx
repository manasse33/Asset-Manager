import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookOpen, MapPin, HeartPulse, ShieldAlert } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img 
              src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
              alt="Warm African landscape"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/95 to-background" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
                  Empowering Families Across Africa
                </span>
                <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-tight mb-6">
                  Support, Resources, and <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Connection</span> for Autism
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
                  A comprehensive platform providing culturally relevant screening, community directories, 
                  awareness content, and innovative safety tracking for children on the spectrum.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/register">
                    <Button size="lg" className="w-full sm:w-auto rounded-xl text-base px-8 h-14 bg-gradient-to-r from-primary to-orange-500 shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all hover:-translate-y-1">
                      Join Our Community <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                  <Link href="/screening">
                    <Button size="lg" variant="outline" className="w-full sm:w-auto rounded-xl text-base px-8 h-14 border-primary/20 text-primary hover:bg-primary/5">
                      Take Assessment
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Everything You Need in One Place</h2>
              <p className="text-muted-foreground text-lg">We combine digital tools with community resources to provide holistic support for families.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <HeartPulse className="w-8 h-8" />,
                  title: "Early Screening",
                  desc: "Culturally sensitive multi-step assessments to help identify early signs of autism.",
                  color: "text-rose-500",
                  bg: "bg-rose-50"
                },
                {
                  icon: <ShieldAlert className="w-8 h-8" />,
                  title: "Smart Tracking",
                  desc: "Real-time IoT bracelet integration to monitor your child's safe zones.",
                  color: "text-primary",
                  bg: "bg-primary/10"
                },
                {
                  icon: <BookOpen className="w-8 h-8" />,
                  title: "Awareness Library",
                  desc: "Articles, videos, and tips with text-to-speech accessibility features.",
                  color: "text-accent",
                  bg: "bg-accent/10"
                },
                {
                  icon: <MapPin className="w-8 h-8" />,
                  title: "Local Directory",
                  desc: "Find certified institutions, therapists, and support groups in your country.",
                  color: "text-secondary-foreground",
                  bg: "bg-secondary"
                }
              ].map((feature, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-8 rounded-3xl bg-background border border-border/50 shadow-lg shadow-black/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  <div className={`w-16 h-16 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
