import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { Brain, Trophy, Award, TrendingUp, CheckCircle, Coins } from "lucide-react";

const Tasks = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [selectedType, setSelectedType] = useState<"multiple" | "boolean">("multiple");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  
  const [totalTokensEarned, setTotalTokensEarned] = useState(0);
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);

  // Mock data for demonstration
  const mockTrivia = {
    questions: [
      {
        question: "What is the capital of France?",
        answers: ["London", "Berlin", "Paris", "Madrid"],
        correct: 2,
        category: "Geography"
      },
      {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1,
        category: "Science"
      },
      {
        question: "What year did World War II end?",
        answers: ["1943", "1944", "1945", "1946"],
        correct: 2,
        category: "History"
      },
      {
        question: "Who painted the Mona Lisa?",
        answers: ["Van Gogh", "Da Vinci", "Picasso", "Rembrandt"],
        correct: 1,
        category: "Art"
      },
      {
        question: "What is the largest ocean on Earth?",
        answers: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correct: 3,
        category: "Geography"
      }
    ]
  };

  const tokenRewards = {
    easy: { multiple: 15, boolean: 10 },
    medium: { multiple: 30, boolean: 20 },
    hard: { multiple: 50, boolean: 35 }
  };

  const getTokenReward = () => {
    const base = tokenRewards[selectedDifficulty][selectedType];
    const multiplier = 1; // Would be based on subscription tier
    const streakBonus = 1.1; // 10% streak bonus for demo
    return Math.floor(base * multiplier * streakBonus);
  };

  const startTrivia = () => {
    setIsQuizActive(true);
    setCurrentQuestion(0);
    setQuizAnswers([]);
    setSelectedAnswer(null);
    toast({
      title: "Quiz Started!",
      description: `Complete 5 questions to earn ${getTokenReward() * 5} TGT`,
    });
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = parseInt(selectedAnswer) === mockTrivia.questions[currentQuestion].correct;
    setQuizAnswers([...quizAnswers, isCorrect]);
    
    if (currentQuestion < 4) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
    } else {
      // Quiz complete
      const correctCount = [...quizAnswers, isCorrect].filter(a => a).length;
      const tokensEarned = getTokenReward() * correctCount;
      setTotalTokensEarned(totalTokensEarned + tokensEarned);
      setIsQuizActive(false);
      
      toast({
        title: "Quiz Complete!",
        description: `You earned ${tokensEarned} TGT (${correctCount}/5 correct)`,
      });
    }
  };


  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Train AI & Earn Rewards
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Complete simple tasks to help improve AI models and earn TrendGrid Tokens (TGT)
          </p>
          <div className="flex items-center justify-center gap-4 mt-6">
            <Card className="px-6 py-3">
              <div className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">{totalTokensEarned}</span>
                <span className="text-muted-foreground">TGT Earned</span>
              </div>
            </Card>
          </div>
        </div>

        <Tabs defaultValue="trivia" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-1">
            <TabsTrigger value="trivia" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Trivia Game
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trivia" className="mt-6">
            {!isQuizActive ? (
              <div className="grid gap-6 max-w-4xl mx-auto">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Configure Your Quiz</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium mb-2 block">Difficulty</label>
                      <div className="flex gap-2">
                        {(["easy", "medium", "hard"] as const).map((diff) => (
                          <Button
                            key={diff}
                            variant={selectedDifficulty === diff ? "default" : "outline"}
                            onClick={() => setSelectedDifficulty(diff)}
                            className="capitalize"
                          >
                            {diff}
                          </Button>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium mb-2 block">Question Type</label>
                      <div className="flex gap-2">
                        <Button
                          variant={selectedType === "multiple" ? "default" : "outline"}
                          onClick={() => setSelectedType("multiple")}
                        >
                          Multiple Choice
                        </Button>
                        <Button
                          variant={selectedType === "boolean" ? "default" : "outline"}
                          onClick={() => setSelectedType("boolean")}
                        >
                          True/False
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>

                <div className="grid md:grid-cols-3 gap-4">
                  {["Geography", "Science", "History"].map((category) => (
                    <Card key={category} className="p-6 hover:shadow-lg transition-shadow">
                      <div className="flex items-start justify-between mb-4">
                        <Badge variant="secondary">{category}</Badge>
                        <Badge className="bg-primary/10 text-primary">
                          <Coins className="h-3 w-3 mr-1" />
                          {getTokenReward()} TGT
                        </Badge>
                      </div>
                      
                      <h3 className="font-semibold text-lg mb-2">5 Questions</h3>
                      <p className="text-sm text-muted-foreground mb-4">
                        {selectedDifficulty} • {selectedType === "multiple" ? "Multiple Choice" : "True/False"}
                      </p>
                      
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                        <Trophy className="h-4 w-4" />
                        <span>Streak Bonus: +10%</span>
                      </div>
                      
                      <Button 
                        className="w-full" 
                        variant="gradient"
                        onClick={startTrivia}
                      >
                        Play Now
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>
            ) : (
              <Card className="max-w-2xl mx-auto p-8">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Question {currentQuestion + 1} of 5</span>
                    <Badge variant="secondary">{mockTrivia.questions[currentQuestion].category}</Badge>
                  </div>
                  <Progress value={(currentQuestion + 1) * 20} className="h-2" />
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-semibold mb-2">
                    {mockTrivia.questions[currentQuestion].question}
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {mockTrivia.questions[currentQuestion].answers.map((answer, idx) => (
                    <Button
                      key={idx}
                      variant={selectedAnswer === idx.toString() ? "default" : "outline"}
                      className="h-auto py-4 px-6 text-left justify-start"
                      onClick={() => setSelectedAnswer(idx.toString())}
                    >
                      {answer}
                    </Button>
                  ))}
                </div>

                <Button
                  className="w-full"
                  variant="gradient"
                  size="lg"
                  onClick={submitAnswer}
                  disabled={selectedAnswer === null}
                >
                  {currentQuestion < 4 ? "Next Question" : "Complete Quiz"}
                </Button>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Tasks;