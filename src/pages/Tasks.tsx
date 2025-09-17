import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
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
          {/*<div className="flex items-center justify-center gap-4 mt-6">
            <Card className="px-6 py-3">
              <div className="flex items-center gap-2">
                <Coins className="h-5 w-5 text-primary" />
                <span className="text-2xl font-bold">{totalTokensEarned}</span>
                <span className="text-muted-foreground">TGT Earned</span>
              </div>
            </Card>
          </div>*/}
        </div>

        <Tabs defaultValue="trivia" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-1">
            <TabsTrigger value="trivia" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Trivia Questions
            </TabsTrigger>
          </TabsList>

          <TabsContent value="trivia" className="mt-6">
            {!isQuizActive ? (
              <div className="max-w-6xl mx-auto">
                {/* Quiz Configuration - Elegant Design */}
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  {/* Difficulty Selection */}
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-semibold">Select Difficulty</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Higher difficulty = More tokens
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-3 gap-2">
                        {(["easy", "medium", "hard"] as const).map((diff) => (
                          <Button
                            key={diff}
                            variant={selectedDifficulty === diff ? "default" : "outline"}
                            onClick={() => setSelectedDifficulty(diff)}
                            className={`capitalize border h-12 ${
                              selectedDifficulty === diff ? "shadow-md" : ""
                            }`}
                          >
                            <div className="flex gap-2 flex-row items-center">
                              
                              <span className="flex items-center gap-2 mb">                                
                                {/*<Trophy className={`h-4 w-4 ${
                                  diff === "easy" ? "text-green-500" :
                                  diff === "medium" ? "text-yellow-500" :
                                  "text-red-500"
                                }`} />
                                */}
                                {diff}
                              </span>
                              {/*
                              <Badge variant="secondary" className="text-xs">
                                <Coins className="h-3 w-3 mr-1" />
                                {tokenRewards[diff][selectedType]} TGT
                              </Badge>
                              */}
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  {/* Question Type Selection */}
                  <Card className="hover:shadow-lg transition-all duration-300">
                    <CardHeader className="pb-3">
                      <div className="flex items-center gap-2">
                        <Brain className="h-5 w-5 text-primary" />
                        <h3 className="text-lg font-semibold">Question Format</h3>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">
                        Choose your preferred quiz style
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant={selectedType === "multiple" ? "default" : "outline"}
                          onClick={() => setSelectedType("multiple")}
                          className={`h-auto border py-3 px-4 ${
                            selectedType === "multiple" ? "shadow-md" : ""
                          }`}
                        >
                          <div className="flex flex-row gap-2 items-center">
                            <CheckCircle className="h-4 w-4" />
                            <span className="font-medium text-sm">Multiple</span>
                            <span className="text-xs text-muted-foreground">4 options</span>
                          </div>
                        </Button>
                        <Button
                          variant={selectedType === "boolean" ? "default" : "outline"}
                          onClick={() => setSelectedType("boolean")}
                          className={`h-auto border py-3 px-4 ${
                            selectedType === "boolean" ? "shadow-md" : ""
                          }`}
                        >
                          <div className="flex flex-row gap-2 items-center">
                            <CheckCircle className="h-4 w-4" />
                            <span className="font-medium text-sm">True/False</span>
                            <span className="text-xs text-muted-foreground">Binary</span>
                          </div>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Summary Card */}
                <Card className="bg-gradient-to-r from-primary/5 to-secondary/5 border-primary/20 mb-8">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-semibold mb-2">Ready to Start?</h3>
                        <div className="flex flex-wrap gap-3">
                          <Badge variant="secondary" className="px-3 py-1">
                            <Trophy className="h-3 w-3 mr-1" />
                            {selectedDifficulty.charAt(0).toUpperCase() + selectedDifficulty.slice(1)}
                          </Badge>
                          <Badge variant="secondary" className="px-3 py-1">
                            <Brain className="h-3 w-3 mr-1" />
                            {selectedType === "multiple" ? "Multiple Choice" : "True/False"}
                          </Badge>
                          <Badge className="bg-primary/10 text-primary px-3 py-1">
                            <Coins className="h-3 w-3 mr-1" />
                            {getTokenReward()} TGT per question
                          </Badge>
                        </div>
                      </div>
                      <Button 
                        size="lg"
                        variant="gradient"
                        onClick={startTrivia}
                        className="shadow-lg hover:shadow-xl transition-all"
                      >
                        Start Quiz
                        <Trophy className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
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
