import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { format } from "date-fns";
import { 
  Plus, User as UserIcon, Activity, MapPin, 
  Calendar, FileText, ChevronRight, X, AlertCircle
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import { useGetChildren, useCreateChild, useGetScreeningHistory } from "@workspace/api-client-react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const childSchema = z.object({
  name: z.string().min(2, "Name required"),
  dateOfBirth: z.string().min(1, "DOB required"),
  gender: z.string().min(1, "Gender required"),
  diagnosis: z.string().optional(),
  notes: z.string().optional(),
});

type ChildForm = z.infer<typeof childSchema>;

export default function Dashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Data queries
  const { data: children, isLoading: isLoadingChildren, refetch: refetchChildren } = useGetChildren();
  const { data: screenings, isLoading: isLoadingScreenings } = useGetScreeningHistory();
  const createChild = useCreateChild();

  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ChildForm>({
    resolver: zodResolver(childSchema),
  });

  if (!user) return null; // Handled by ProtectedRoute ideally

  const onSubmitChild = async (data: ChildForm) => {
    try {
      await createChild.mutateAsync({ data });
      toast({ title: "Success", description: "Child profile created." });
      setIsAddModalOpen(false);
      reset();
      refetchChildren();
    } catch (e: any) {
      toast({ title: "Error", description: "Failed to create profile.", variant: "destructive" });
    }
  };

  const getRiskBadgeColor = (level: string) => {
    switch (level) {
      case 'high': return 'bg-destructive/10 text-destructive border-destructive/20';
      case 'moderate': return 'bg-secondary/20 text-secondary-foreground border-secondary/30';
      case 'low': return 'bg-accent/10 text-accent border-accent/20';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Welcome back, {user.name}</h1>
            <p className="text-muted-foreground mt-2">Manage your children's profiles, track safety, and view screenings.</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)} className="rounded-xl shadow-md">
            <Plus className="w-4 h-4 mr-2" /> Add Child Profile
          </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content Area */}
          <div className="lg:col-span-2 space-y-8">
            {/* Children List */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold">Children Profiles</h2>
              </div>
              
              {isLoadingChildren ? (
                <div className="h-40 flex items-center justify-center border border-border/50 rounded-2xl bg-card">
                  <div className="animate-pulse flex flex-col items-center">
                    <div className="h-8 w-8 bg-muted rounded-full mb-3" />
                    <div className="h-4 w-24 bg-muted rounded" />
                  </div>
                </div>
              ) : children && children.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-4">
                  {children.map(child => (
                    <Card key={child.id} className="group hover:border-primary/30 transition-all cursor-default">
                      <CardContent className="p-6">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                              {child.name.charAt(0)}
                            </div>
                            <div>
                              <h3 className="font-bold text-lg">{child.name}</h3>
                              <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <Calendar className="w-3 h-3" /> 
                                {format(new Date(child.dateOfBirth), 'MMM d, yyyy')}
                              </p>
                            </div>
                          </div>
                        </div>
                        
                        <div className="pt-4 border-t border-border/50 flex gap-2">
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 rounded-lg hover:text-primary hover:border-primary/30"
                            onClick={() => setLocation(`/bracelet/${child.id}`)}
                          >
                            <MapPin className="w-3.5 h-3.5 mr-1.5" /> Tracker
                          </Button>
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="flex-1 rounded-lg"
                            onClick={() => setLocation(`/screening?childId=${child.id}`)}
                          >
                            <Activity className="w-3.5 h-3.5 mr-1.5" /> Screen
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center p-12 border border-dashed border-border/60 rounded-3xl bg-card/50">
                  <UserIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h3 className="text-lg font-medium mb-2">No children added yet</h3>
                  <p className="text-muted-foreground text-sm mb-6 max-w-sm mx-auto">
                    Add a child profile to track their location, record screening results, and get personalized recommendations.
                  </p>
                  <Button variant="outline" onClick={() => setIsAddModalOpen(true)}>
                    <Plus className="w-4 h-4 mr-2" /> Create First Profile
                  </Button>
                </div>
              )}
            </section>

            {/* Quick Actions */}
            <section className="grid sm:grid-cols-2 gap-4">
              <Link href="/directory">
                <Card className="bg-gradient-to-br from-primary/5 to-transparent hover:shadow-md transition-shadow cursor-pointer border-primary/10">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold">Find Institutions</h3>
                      <p className="text-sm text-muted-foreground">Support centers near you</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
              <Link href="/awareness">
                <Card className="bg-gradient-to-br from-accent/5 to-transparent hover:shadow-md transition-shadow cursor-pointer border-accent/10">
                  <CardContent className="p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                      <FileText className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-bold">Awareness Content</h3>
                      <p className="text-sm text-muted-foreground">Resources & education</p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </section>
          </div>

          {/* Sidebar / History */}
          <div className="space-y-8">
            <Card className="border-border/50 shadow-sm sticky top-28">
              <CardHeader className="pb-4 border-b border-border/50">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" /> Recent Screenings
                </CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                {isLoadingScreenings ? (
                  <div className="p-6 text-center text-muted-foreground animate-pulse">Loading...</div>
                ) : screenings && screenings.length > 0 ? (
                  <div className="divide-y divide-border/50">
                    {screenings.slice(0, 5).map(s => (
                      <div key={s.id} className="p-4 hover:bg-muted/30 transition-colors">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-sm font-medium">Child #{s.childId}</span>
                          <Badge variant="outline" className={`capitalize ${getRiskBadgeColor(s.riskLevel)}`}>
                            {s.riskLevel} Risk
                          </Badge>
                        </div>
                        <div className="text-xs text-muted-foreground flex justify-between">
                          <span>Score: {s.score}/10</span>
                          <span>{format(new Date(s.completedAt), 'MMM d, yyyy')}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-8 text-center">
                    <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto mb-3 opacity-50" />
                    <p className="text-sm text-muted-foreground">No screening history found.</p>
                    <Link href="/screening">
                      <Button variant="link" className="text-primary mt-2">Take Assessment</Button>
                    </Link>
                  </div>
                )}
                
                {screenings && screenings.length > 0 && (
                  <div className="p-4 border-t border-border/50 bg-muted/20">
                    <Button variant="ghost" className="w-full text-xs text-muted-foreground flex justify-between items-center group">
                      View full history <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      {/* Add Child Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-background/80 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-card w-full max-w-md rounded-3xl shadow-2xl border border-border overflow-hidden"
          >
            <div className="flex items-center justify-between p-6 border-b border-border/50">
              <h3 className="text-xl font-display font-bold">Add Child Profile</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleSubmit(onSubmitChild)} className="p-6 space-y-4">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <Input {...register("name")} placeholder="Child's name" />
                {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date of Birth</Label>
                  <Input type="date" {...register("dateOfBirth")} />
                  {errors.dateOfBirth && <p className="text-xs text-destructive">{errors.dateOfBirth.message}</p>}
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <select 
                    {...register("gender")}
                    className="flex h-10 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="">Select...</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                  {errors.gender && <p className="text-xs text-destructive">{errors.gender.message}</p>}
                </div>
              </div>
              
              <div className="space-y-2">
                <Label>Current Diagnosis (if any)</Label>
                <Input {...register("diagnosis")} placeholder="e.g. ASD Level 1" />
              </div>
              
              <div className="space-y-2">
                <Label>Notes</Label>
                <textarea 
                  {...register("notes")} 
                  className="flex min-h-[80px] w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  placeholder="Any special accommodations or notes"
                />
              </div>

              <div className="pt-4 flex gap-3">
                <Button type="button" variant="outline" className="flex-1" onClick={() => setIsAddModalOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-primary text-primary-foreground" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : "Save Profile"}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
