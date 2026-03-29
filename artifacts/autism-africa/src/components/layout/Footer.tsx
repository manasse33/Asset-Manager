import { Link } from "wouter";
import { HeartHandshake } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border/50 py-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-lg text-foreground">
              Autism Africa
            </span>
          </div>
          
          <div className="flex gap-6">
            <Link href="/awareness" className="text-sm text-muted-foreground hover:text-primary transition-colors">Awareness</Link>
            <Link href="/directory" className="text-sm text-muted-foreground hover:text-primary transition-colors">Directory</Link>
            <Link href="/testimonials" className="text-sm text-muted-foreground hover:text-primary transition-colors">Testimonials</Link>
          </div>
          
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Autism Africa Platform. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
