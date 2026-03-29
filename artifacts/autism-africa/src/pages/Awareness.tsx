import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Play, Square, Search, BookOpen, Video, Info } from "lucide-react";
import { useGetAwarenessContent } from "@workspace/api-client-react";

// Mock data fallback if API returns empty
const MOCK_CONTENT = [
  { id: 1, title: "Understanding Early Signs of Autism in Toddlers", category: "Education", type: "article", content: "Early signs of autism can appear before a child's first birthday. Look out for differences in eye contact, response to their name, and imitation of actions." },
  { id: 2, title: "Creating a Sensory-Friendly Home Environment", category: "Parenting", type: "tip", content: "Dim lighting, soft textures, and quiet spaces can significantly reduce sensory overload for children on the spectrum." },
  { id: 3, title: "The Importance of Routine in Daily Life", category: "Lifestyle", type: "article", content: "Children with autism often thrive on predictability. Establishing visual schedules can ease transitions between daily activities." },
  { id: 4, title: "Navigating Cultural Stigmas in African Communities", category: "Community", type: "article", content: "Education is key to breaking down myths surrounding autism in our communities. Share knowledge to foster acceptance and inclusion." },
  { id: 5, title: "Dietary Approaches and Nutritional Support", category: "Health", type: "tip", content: "While no specific diet cures autism, many parents report improvements in behavior and digestion by monitoring certain food sensitivities." },
  { id: 6, title: "Speech Therapy Techniques to Practice at Home", category: "Therapy", type: "article", content: "Incorporate speech exercises into playtime. Use exaggerated expressions and simple repetitive sounds to encourage vocalization." }
];

export default function Awareness() {
  const [filter, setFilter] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [playingId, setPlayingId] = useState<number | null>(null);

  const { data: apiContent, isLoading } = useGetAwarenessContent();
  
  const contentToDisplay = apiContent && apiContent.length > 0 ? apiContent : MOCK_CONTENT;

  const categories = ["All", ...Array.from(new Set(contentToDisplay.map(item => item.category)))];

  const filteredContent = contentToDisplay.filter(item => 
    (activeCategory === "All" || item.category === activeCategory) &&
    (item.title.toLowerCase().includes(filter.toLowerCase()) || item.content.toLowerCase().includes(filter.toLowerCase()))
  );

  const handleSpeak = (id: number, text: string) => {
    if (playingId === id) {
      window.speechSynthesis.cancel();
      setPlayingId(null);
      return;
    }

    window.speechSynthesis.cancel(); // Stop any current speech
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9; // Slightly slower for better comprehension
    utterance.pitch = 1;
    
    utterance.onend = () => setPlayingId(null);
    utterance.onerror = () => setPlayingId(null);
    
    setPlayingId(id);
    window.speechSynthesis.speak(utterance);
  };

  const getIconForType = (type: string) => {
    switch (type) {
      case 'video': return <Video className="w-4 h-4" />;
      case 'tip': return <Info className="w-4 h-4" />;
      default: return <BookOpen className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      {/* Header Banner */}
      <div className="relative h-64 md:h-80 overflow-hidden bg-foreground">
        <img 
          src={`${import.meta.env.BASE_URL}images/awareness.png`}
          alt="Awareness"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 pb-12">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-display font-bold text-foreground">Awareness & Resources</h1>
            <p className="text-lg text-muted-foreground mt-2 max-w-2xl">Educational content, parenting tips, and community stories designed for the African context.</p>
          </div>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full -mt-8 relative z-10">
        
        {/* Controls */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-10 bg-card p-4 rounded-2xl shadow-sm border border-border/50">
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input 
              placeholder="Search articles, tips..." 
              className="pl-10 h-12 rounded-xl bg-background border-border/60"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </div>
          
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 hide-scrollbar">
            {categories.map(cat => (
              <Badge 
                key={cat}
                variant={activeCategory === cat ? "default" : "outline"}
                className={`px-4 py-2 text-sm cursor-pointer whitespace-nowrap rounded-lg ${activeCategory === cat ? 'shadow-md shadow-primary/20' : 'bg-background hover:bg-muted'}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </Badge>
            ))}
          </div>
        </div>

        {/* Content Grid */}
        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <Card key={i} className="h-64 animate-pulse bg-card" />
            ))}
          </div>
        ) : filteredContent.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredContent.map(item => (
              <Card key={item.id} className="flex flex-col h-full hover:shadow-xl hover:border-primary/30 transition-all duration-300 group overflow-hidden bg-card">
                <div className="h-2 w-full bg-gradient-to-r from-primary to-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
                <CardContent className="p-6 flex-grow flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <Badge variant="secondary" className="bg-secondary/20 text-secondary-foreground">
                      {item.category}
                    </Badge>
                    <div className="text-muted-foreground">
                      {getIconForType(item.type as string)}
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-display font-bold leading-tight mb-3 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow">
                    {item.content}
                  </p>
                  
                  <div className="pt-4 border-t border-border/50 flex justify-between items-center mt-auto">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className={`rounded-xl gap-2 transition-all ${playingId === item.id ? 'border-primary text-primary bg-primary/5' : ''}`}
                      onClick={() => handleSpeak(item.id, `${item.title}. ${item.content}`)}
                    >
                      {playingId === item.id ? (
                        <><Square className="w-4 h-4 fill-current" /> Stop</>
                      ) : (
                        <><Play className="w-4 h-4 fill-current" /> Listen</>
                      )}
                    </Button>
                    <span className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{item.type}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-card rounded-3xl border border-border/50">
            <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h3 className="text-xl font-medium mb-2">No resources found</h3>
            <p className="text-muted-foreground">Try adjusting your search or category filters.</p>
            <Button variant="outline" className="mt-4" onClick={() => { setFilter(""); setActiveCategory("All"); }}>
              Clear Filters
            </Button>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
