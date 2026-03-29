import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MapPin, Search, Phone, Mail, Globe, Navigation, Building2 } from "lucide-react";
import { useGetInstitutions } from "@workspace/api-client-react";

const MOCK_INSTITUTIONS = [
  { id: 1, name: "Kenya Autism Society", country: "Kenya", city: "Nairobi", type: "NGO", description: "Providing support, therapy referrals, and advocacy for families dealing with autism in East Africa.", phone: "+254 700 123456", email: "info@kenyaautism.org", website: "kenyaautism.org", address: "Westlands, Nairobi" },
  { id: 2, name: "Sunrise Therapy Center", country: "Nigeria", city: "Lagos", type: "Clinic", description: "Specialized pediatric clinic offering speech, occupational, and behavioral therapy.", phone: "+234 801 234 5678", email: "hello@sunrisetherapy.ng", address: "Victoria Island, Lagos" },
  { id: 3, name: "Ubuntu Special Needs School", country: "South Africa", city: "Cape Town", type: "School", description: "Inclusive education center with specially trained staff and tailored curriculum.", website: "ubuntuschool.co.za", address: "Claremont, Cape Town" },
  { id: 4, name: "Ghana Spectrum Support", country: "Ghana", city: "Accra", type: "Support Group", description: "Parent-led organization hosting monthly meetings, workshops, and awareness campaigns.", phone: "+233 24 123 4567" },
  { id: 5, name: "Rwanda Child Dev Center", country: "Rwanda", city: "Kigali", type: "Clinic", description: "Comprehensive developmental assessments and early intervention programs.", email: "care@rcdc.rw", address: "Kacyiru, Kigali" },
];

export default function Directory() {
  const [search, setSearch] = useState("");
  const [countryFilter, setCountryFilter] = useState("All");

  const { data: apiData, isLoading } = useGetInstitutions();
  
  const institutions = apiData && apiData.length > 0 ? apiData : MOCK_INSTITUTIONS;
  const countries = ["All", ...Array.from(new Set(institutions.map(i => i.country)))];

  const filteredData = institutions.filter(inst => 
    (countryFilter === "All" || inst.country === countryFilter) &&
    (inst.name.toLowerCase().includes(search.toLowerCase()) || 
     inst.city.toLowerCase().includes(search.toLowerCase()) ||
     inst.description.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <div className="bg-primary/5 border-b border-border/50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
              <Building2 className="w-6 h-6" />
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground">Support Directory</h1>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Find certified clinics, inclusive schools, and support groups across the continent.
          </p>
        </div>
      </div>

      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Filters Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-card rounded-2xl p-6 border border-border/50 shadow-sm sticky top-28">
              <h3 className="font-display font-bold text-lg mb-4">Filters</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Name, city..." 
                      className="pl-9 bg-background"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-muted-foreground mb-2 block">Country</label>
                  <select 
                    className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    value={countryFilter}
                    onChange={(e) => setCountryFilter(e.target.value)}
                  >
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Results List */}
          <div className="lg:col-span-3 space-y-4">
            {isLoading ? (
              <div className="space-y-4">
                {[1,2,3].map(i => <div key={i} className="h-48 bg-card animate-pulse rounded-2xl" />)}
              </div>
            ) : filteredData.length > 0 ? (
              filteredData.map((inst) => (
                <Card key={inst.id} className="overflow-hidden hover:shadow-lg transition-shadow border-border/50">
                  <div className="md:flex">
                    <div className="p-6 flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <Badge variant="outline" className="mb-2 bg-muted/50 text-muted-foreground">
                            {inst.type}
                          </Badge>
                          <h2 className="text-2xl font-display font-bold text-primary">{inst.name}</h2>
                          <div className="flex items-center text-muted-foreground mt-1 text-sm">
                            <MapPin className="w-4 h-4 mr-1" /> {inst.city}, {inst.country}
                          </div>
                        </div>
                      </div>
                      
                      <p className="mt-4 text-foreground/80 leading-relaxed">
                        {inst.description}
                      </p>
                    </div>
                    
                    <div className="bg-muted/20 p-6 md:w-72 border-t md:border-t-0 md:border-l border-border/50 flex flex-col justify-center gap-3">
                      {inst.phone && (
                        <div className="flex items-center gap-3 text-sm">
                          <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border border-border shadow-sm">
                            <Phone className="w-4 h-4 text-primary" />
                          </div>
                          <span>{inst.phone}</span>
                        </div>
                      )}
                      {inst.email && (
                        <div className="flex items-center gap-3 text-sm">
                          <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border border-border shadow-sm">
                            <Mail className="w-4 h-4 text-primary" />
                          </div>
                          <span className="truncate">{inst.email}</span>
                        </div>
                      )}
                      {inst.website && (
                        <div className="flex items-center gap-3 text-sm">
                          <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border border-border shadow-sm">
                            <Globe className="w-4 h-4 text-primary" />
                          </div>
                          <span className="truncate">{inst.website}</span>
                        </div>
                      )}
                      {inst.address && (
                        <div className="flex items-center gap-3 text-sm">
                          <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border border-border shadow-sm">
                            <Navigation className="w-4 h-4 text-primary" />
                          </div>
                          <span className="truncate">{inst.address}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            ) : (
              <div className="text-center py-24 bg-card rounded-2xl border border-border/50">
                <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-medium mb-2">No institutions found</h3>
                <p className="text-muted-foreground">Try expanding your search criteria.</p>
              </div>
            )}
          </div>
          
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
