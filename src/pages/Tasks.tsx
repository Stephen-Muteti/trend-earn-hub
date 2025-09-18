import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "@/hooks/use-toast";
import { Brain, Trophy, Award, TrendingUp, CheckCircle, Coins, Loader2 } from "lucide-react";
import { triviaAPI } from "@/lib/api";
import type { QuestionResponse, RewardData } from "@/lib/api";
import ResumeSessionModal from "@/components/ResumeSessionModal";
import RewardBreakdownModal from "@/components/RewardBreakdownModal";

const Tasks = () => {
  const [selectedDifficulty, setSelectedDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [selectedType, setSelectedType] = useState<"multiple" | "boolean">("multiple");
  const [selectedCategory, setSelectedCategory] = useState<string>("general");
  const [currentQuestion, setCurrentQuestion] = useState<QuestionResponse | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  
  const [totalTokensEarned, setTotalTokensEarned] = useState(0);
  const [isQuizActive, setIsQuizActive] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<boolean[]>([]);
  const [questionNumber, setQuestionNumber] = useState(1);
  
  // Session management states
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [showResumeModal, setShowResumeModal] = useState(false);
  const [pendingSessionId, setPendingSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Reward modal states
  const [showRewardModal, setShowRewardModal] = useState(false);
  const [rewardData, setRewardData] = useState<RewardData | null>(null);

  // Check for pending session on mount
  useEffect(() => {
    checkForPendingSession();
  }, []);

  const checkForPendingSession = async () => {
    try {
      setIsLoading(true);
      const response = await triviaAPI.checkPendingSession();
      
      if (response.pending && response.session_id) {
        setPendingSessionId(response.session_id);
        setShowResumeModal(true);
      }
    } catch (err) {
      console.error('Error checking pending session:', err);
      // Don't show error for pending check, just proceed normally
    } finally {
      setIsLoading(false);
    }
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

  const handleResumeSession = async () => {
    if (!pendingSessionId) return;
    
    try {
      setIsLoading(true);
      setError(null);
      setShowResumeModal(false);
      
      // Get the next unanswered question
      const question = await triviaAPI.getNextQuestion(pendingSessionId);
      
      setSessionId(pendingSessionId);
      setCurrentQuestion(question);
      setIsQuizActive(true);
      setSelectedAnswer(null);
      
      toast({
        title: "Session Resumed",
        description: "Continue where you left off!",
      });
    } catch (err) {
      setError('Failed to resume session. Please try starting a new quiz.');
      toast({
        title: "Error",
        description: "Failed to resume session",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartNewQuiz = async () => {
    setShowResumeModal(false);
    setPendingSessionId(null);
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Start a new session with backend
      const response = await triviaAPI.startNewSession({
        category: selectedCategory,
        difficulty: selectedDifficulty,
        type: selectedType
      });
      
      setSessionId(response.session_id);
      setCurrentQuestion(response.question);
      setIsQuizActive(true);
      setQuizAnswers([]);
      setSelectedAnswer(null);
      setQuestionNumber(1);
      
      toast({
        title: "Quiz Started!",
        description: `Complete the quiz to earn TGT tokens`,
      });
    } catch (err) {
      setError('Failed to start quiz. Please try again.');
      toast({
        title: "Error",
        description: "Failed to start quiz",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const submitAnswer = async () => {
    if (!selectedAnswer || !currentQuestion || !sessionId) return;
    
    try {
      setIsLoading(true);
      setError(null);
      
      // Submit answer to backend
      const response = await triviaAPI.submitAnswer({
        session_id: sessionId,
        question_id: currentQuestion.question_id,
        user_answer: selectedAnswer
      });
      
      if (response.status === 'completed') {
        // Quiz completed
        setIsQuizActive(false);
        setTotalTokensEarned(totalTokensEarned + (response.tokens_earned || 0));
        
        // Show reward breakdown modal
        if (response.reward) {
          setRewardData(response.reward);
          setShowRewardModal(true);
        } else {
          // Fallback toast if no detailed reward data
          toast({
            title: "Quiz Complete!",
            description: `You earned ${response.tokens_earned} TGT (${response.correct_count}/${response.total_questions} correct)`,
          });
        }
        
        // Reset session
        setSessionId(null);
        setCurrentQuestion(null);
        setQuestionNumber(1);
      } else {
        // Get next question
        const nextQuestion = await triviaAPI.getNextQuestion(sessionId);
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
        setQuestionNumber(questionNumber + 1);
      }
    } catch (err) {
      setError('Failed to submit answer. Please try again.');
      toast({
        title: "Error",
        description: "Failed to submit answer",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseRewardModal = () => {
    setShowRewardModal(false);
    setRewardData(null);
    // Return to quiz home
    setIsQuizActive(false);
  };

  return (
    <Layout>
      {showResumeModal && (
        <ResumeSessionModal
          onResume={handleResumeSession}
          onStartNew={handleStartNewQuiz}
        />
      )}
      
      {/* Reward Breakdown Modal */}
      <RewardBreakdownModal
        isOpen={showRewardModal}
        onClose={handleCloseRewardModal}
        rewardData={rewardData}
      />
      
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
          {/*
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-1">
            <TabsTrigger value="trivia" className="flex items-center gap-2">
              <Brain className="h-4 w-4" />
              Trivia Questions
            </TabsTrigger>
          </TabsList>
          */}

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
                        onClick={handleStartNewQuiz}
                        className="shadow-lg hover:shadow-xl transition-all"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Starting...
                          </>
                        ) : (
                          <>
                            Start Quiz
                            <Trophy className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <>
                {currentQuestion && (
                  <Card className="max-w-2xl mx-auto p-8">
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Question {questionNumber}</span>
                        <Badge variant="secondary">{currentQuestion.category}</Badge>
                      </div>
                      <Progress value={questionNumber * 20} className="h-2" />
                    </div>

                    <div className="text-center mb-8">
                      <h3 className="text-2xl font-semibold mb-2">
                        {currentQuestion.question}
                      </h3>
                    </div>

                    <div className={`grid ${currentQuestion.type === 'boolean' ? 'grid-cols-2' : 'grid-cols-2'} gap-4 mb-6`}>
                      {currentQuestion.answers.map((answer, idx) => (
                        <Button
                          key={idx}
                          variant={selectedAnswer === answer ? "default" : "outline"}
                          className="h-auto py-4 px-6 text-left justify-start"
                          onClick={() => setSelectedAnswer(answer)}
                          disabled={isLoading}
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
                      disabled={selectedAnswer === null || isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        "Submit Answer"
                      )}
                    </Button>

                    {error && (
                      <div className="mt-4 p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-sm text-destructive">
                        {error}
                      </div>
                    )}
                  </Card>
                )}
              </>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Tasks;
