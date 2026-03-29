import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Quote, PlayCircle } from "lucide-react";
import { useGetTestimonials } from "@workspace/api-client-react";

const MOCK_TESTIMONIALS = [
  { id: 1, authorName: "Grace O.", country: "Kenya", content: "The early screening tool gave me the confidence to seek a professional diagnosis for my son. The directory helped me find a wonderful therapist just two towns away. We are so grateful.", avatarUrl: "https://images.unsplash.com/photo-1531123897727-8f129e1bf98a?w=150&h=150&fit=crop" },
  { id: 2, authorName: "Kwame & Abena", country: "Ghana", content: "Understanding autism in our culture can be difficult due to stigmas. The awareness content here helped our extended family finally understand what our daughter experiences.", videoUrl: "true" },
  { id: 3, authorName: "Samuel M.", country: "Nigeria", content: "The smart bracelet integration is a lifesaver. My boy tends to wander, and getting an alert when he leaves the compound gives me immense peace of mind while I work.", avatarUrl: "https://images.unsplash.com/photo-1506277886164-e25aa3f4ef7f?w=150&h=150&fit=crop" },
  { id: 4, authorName: "Amina T.", country: "Rwanda", content: "I love the text-to-speech feature on the articles. I can listen to parenting tips while making dinner. It makes the resources so much more accessible for busy parents.", avatarUrl: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?w=150&h=150&fit=crop" },
  { id: 5, authorName: "Dr. Osei", country: "South Africa", content: "As a pediatrician, I regularly recommend this platform to newly diagnosed families. It provides a culturally sensitive starting point for their journey.", avatarUrl: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&h=150&fit=crop" }
];

export default function Testimonials() {
  const { data, isLoading } = useGetTestimonials();
  const testimonials = data && data.length > 0 ? data : MOCK_TESTIMONIALS;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Header Banner */}
      <div className="relative h-[40vh] min-h-[300px] overflow-hidden bg-primary">
        <img 
          src={`${import.meta.env.BASE_URL}images/testimonials.png`}
          alt="Testimonials background"
          className="w-full h-full object-cover mix-blend-overlay opacity-80"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 bg-black/20">
          <Quote className="w-12 h-12 text-primary-foreground/80 mb-4" />
          <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
            Community Voices
          </h1>
          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl">
            Hear from families and professionals across Africa who are navigating the autism journey together.
          </p>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 w-full">
        {isLoading ? (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="bg-card h-64 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : (
          <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
            {testimonials.map((t) => (
              <Card key={t.id} className="break-inside-avoid border-border/50 hover:shadow-xl transition-shadow bg-card relative overflow-hidden">
                {t.videoUrl && (
                  <div className="relative aspect-video bg-muted flex items-center justify-center group cursor-pointer border-b border-border/50">
                    {/* Unsplash abstract image for video placeholder */}
                    <img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop" className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity" alt="Video thumbnail" />
                    <div className="absolute inset-0 bg-black/20" />
                    <PlayCircle className="absolute w-16 h-16 text-white opacity-90 group-hover:scale-110 transition-transform shadow-sm rounded-full" />
                  </div>
                )}
                
                <CardContent className={`p-8 ${t.videoUrl ? 'pt-6' : ''}`}>
                  {!t.videoUrl && <Quote className="w-8 h-8 text-primary/20 mb-4" />}
                  
                  <p className="text-foreground/90 text-lg leading-relaxed mb-8 italic">
                    "{t.content}"
                  </p>
                  
                  <div className="flex items-center gap-4">
                    {t.avatarUrl ? (
                      <img src={t.avatarUrl} alt={t.authorName} className="w-12 h-12 rounded-full object-cover border-2 border-background shadow-sm" />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-primary-foreground font-bold text-lg shadow-sm">
                        {t.authorName.charAt(0)}
                      </div>
                    )}
                    <div>
                      <h4 className="font-bold text-foreground">{t.authorName}</h4>
                      <p className="text-sm text-primary font-medium">{t.country}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
      
      <Footer />
    </div>
  );
}
