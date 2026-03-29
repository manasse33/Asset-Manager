import { useState } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ArrowRight, CheckCircle2, ShieldAlert } from "lucide-react";
import { useGetChildren, useSubmitScreening } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const QUESTIONS = [
  { id: 1, text: "Does your child respond when you call their name?", reverse: false },
  { id: 2, text: "Does your child make eye contact when talking to you?", reverse: false },
  { id: 3, text: "Does your child point to objects to show interest?", reverse: false },
  { id: 4, text: "Does your child play pretend or make-believe games?", reverse: false },
  { id: 5, text: "Does your child flap their hands, rock their body, or spin in circles?", reverse: true },
  { id: 6, text: "Does your child get unusually upset by everyday noises?", reverse: true },
  { id: 7, text: "Does your child constantly line up toys or objects?", reverse: true },
  { id: 8, text: "Does your child smile back at you when you smile at them?", reverse: false },
  { id: 9, text: "Does your child try to copy the things that you do?", reverse: false },
  { id: 10, text: "Does your child understand simple instructions?", reverse: false },
];

export default function Screening() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  const [step, setStep] = useState(0); // 0 = select child, 1-10 = questions, 11 = processing/result
  const [selectedChildId, setSelectedChildId] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [result, setResult] = useState<any>(null);

  const { data: children, isLoading: isLoadingChildren } = useGetChildren();
  const submitMutation = useSubmitScreening();

  const handleAnswer = (val: string) => {
    setAnswers(prev => ({ ...prev, [QUESTIONS[step - 1].id]: val }));
    
    if (step < QUESTIONS.length) {
      setStep(prev => prev + 1);
    } else {
      submitAssessment({ ...answers, [QUESTIONS[step - 1].id]: val });
    }
  };

  const submitAssessment = async (finalAnswers: Record<number, string>) => {
    setStep(QUESTIONS.length + 1); // Loading state
    try {
      const formattedAnswers = Object.entries(finalAnswers).map(([qId, ans]) => ({
        questionId: parseInt(qId),
        answer: ans
      }));
      
      const res = await submitMutation.mutateAsync({
        data: {
          childId: selectedChildId!,
          answers: formattedAnswers
        }
      });
      setResult(res);
    } catch (e) {
      toast({ title: "Error", description: "Failed to submit assessment. Calculating local fallback.", variant: "destructive" });
      
      // Fallback calculation if API fails
      let score = 0;
      Object.entries(finalAnswers).forEach(([qId, ans]) => {
        const q = QUESTIONS.find(q => q.id === parseInt(qId));
        if (q) {
          if (q.reverse) {
            if (ans === "Yes") score += 1;
          } else {
            if (ans === "No") score += 1;
          }
        }
      });
      
      let riskLevel = "low";
      if (score >= 4 && score <= 6) riskLevel = "moderate";
      if (score >= 7) riskLevel = "high";
      
      setResult({
        score,
        riskLevel,
        recommendations: [
          "Consult with a pediatric specialist.",
          "Explore early intervention therapies in your area.",
          "Check out our Directory for local support groups."
        ]
      });
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          
          {step === 0 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <div className="text-center mb-10">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h1 className="text-3xl font-display font-bold mb-4">Autism Early Screening</h1>
                <p className="text-muted-foreground text-lg">
                  A simple 10-question assessment to help identify early signs of autism. 
                  This tool is for guidance only and does not replace professional medical diagnosis.
                </p>
              </div>

              <Card className="border-border/50 shadow-xl shadow-black/5">
                <CardContent className="p-8">
                  <h3 className="font-semibold mb-4 text-lg">Select child to screen:</h3>
                  {isLoadingChildren ? (
                    <div className="animate-pulse h-12 bg-muted rounded-xl w-full" />
                  ) : children && children.length > 0 ? (
                    <div className="space-y-3">
                      {children.map(child => (
                        <Button 
                          key={child.id}
                          variant={selectedChildId === child.id ? "default" : "outline"}
                          className={`w-full justify-start h-14 text-base ${selectedChildId === child.id ? 'shadow-md shadow-primary/20' : ''}`}
                          onClick={() => setSelectedChildId(child.id)}
                        >
                          <div className="w-8 h-8 rounded-full bg-background/20 mr-3 flex items-center justify-center text-sm">
                            {child.name.charAt(0)}
                          </div>
                          {child.name}
                        </Button>
                      ))}
                      
                      <Button 
                        className="w-full mt-6 h-12 rounded-xl text-base" 
                        disabled={!selectedChildId}
                        onClick={() => setStep(1)}
                      >
                        Start Assessment <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </div>
                  ) : (
                    <div className="text-center py-6">
                      <p className="text-muted-foreground mb-4">You need to add a child profile first.</p>
                      <Button onClick={() => setLocation('/dashboard')}>Go to Dashboard</Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )}

          {step > 0 && step <= QUESTIONS.length && (
            <div className="w-full">
              <div className="mb-8">
                <div className="flex justify-between text-sm font-medium mb-2 text-muted-foreground">
                  <span>Question {step} of {QUESTIONS.length}</span>
                  <span>{Math.round((step / QUESTIONS.length) * 100)}%</span>
                </div>
                <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-primary transition-all duration-300 ease-out"
                    style={{ width: `${(step / QUESTIONS.length) * 100}%` }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  <Card className="border-border/50 shadow-xl shadow-black/5 overflow-hidden">
                    <CardContent className="p-8 md:p-12 text-center">
                      <h2 className="text-2xl md:text-3xl font-display font-medium text-foreground leading-tight mb-12">
                        {QUESTIONS[step - 1].text}
                      </h2>
                      
                      <div className="grid grid-cols-2 gap-4">
                        <Button 
                          variant="outline" 
                          className="h-16 text-lg hover:bg-primary hover:text-primary-foreground border-border/60 transition-colors"
                          onClick={() => handleAnswer("Yes")}
                        >
                          Yes
                        </Button>
                        <Button 
                          variant="outline" 
                          className="h-16 text-lg hover:bg-primary hover:text-primary-foreground border-border/60 transition-colors"
                          onClick={() => handleAnswer("No")}
                        >
                          No
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                  
                  {step > 1 && (
                    <Button 
                      variant="ghost" 
                      className="mt-6 text-muted-foreground hover:text-foreground"
                      onClick={() => setStep(prev => prev - 1)}
                    >
                      <ArrowLeft className="w-4 h-4 mr-2" /> Previous Question
                    </Button>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {step > QUESTIONS.length && (
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
              {!result ? (
                <div className="text-center py-20">
                  <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-6" />
                  <h3 className="text-xl font-display font-semibold">Analyzing responses...</h3>
                </div>
              ) : (
                <Card className="border-border/50 shadow-2xl shadow-primary/5 overflow-hidden">
                  <div className={`h-3 w-full ${
                    result.riskLevel === 'high' ? 'bg-destructive' : 
                    result.riskLevel === 'moderate' ? 'bg-secondary' : 'bg-accent'
                  }`} />
                  <CardContent className="p-8 md:p-10">
                    <div className="flex flex-col items-center text-center mb-8">
                      <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 ${
                        result.riskLevel === 'high' ? 'bg-destructive/10 text-destructive' : 
                        result.riskLevel === 'moderate' ? 'bg-secondary/20 text-secondary-foreground' : 'bg-accent/10 text-accent'
                      }`}>
                        <CheckCircle2 className="w-10 h-10" />
                      </div>
                      
                      <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Screening Complete</h2>
                      <h3 className="text-4xl font-display font-bold capitalize mb-4">
                        {result.riskLevel} Risk Result
                      </h3>
                      <p className="text-muted-foreground max-w-md">
                        Based on your responses, the calculated risk score is {result.score} out of 10.
                        {result.riskLevel === 'high' && " We strongly recommend scheduling an appointment with a pediatric specialist."}
                        {result.riskLevel === 'moderate' && " We recommend monitoring and discussing these results with your doctor."}
                        {result.riskLevel === 'low' && " The responses indicate typical developmental patterns in these areas."}
                      </p>
                    </div>

                    <div className="bg-muted/30 rounded-2xl p-6 mb-8 border border-border/50">
                      <h4 className="font-bold text-lg mb-4">Recommended Next Steps</h4>
                      <ul className="space-y-3">
                        {result.recommendations.map((rec: string, i: number) => (
                          <li key={i} className="flex items-start gap-3">
                            <div className="mt-1 bg-background rounded-full p-1 shadow-sm border border-border/50">
                              <ArrowRight className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-foreground/80 text-sm leading-relaxed">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Button 
                        className="flex-1 h-12 rounded-xl"
                        onClick={() => setLocation('/directory')}
                      >
                        Find Specialists
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1 h-12 rounded-xl"
                        onClick={() => setLocation('/dashboard')}
                      >
                        Return to Dashboard
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </motion.div>
          )}

        </div>
      </main>
    </div>
  );
}
