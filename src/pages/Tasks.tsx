import { useState, useEffect } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { toast } from "@/hooks/use-toast";
import { 
  Brain, 
  Trophy, 
  Award, 
  TrendingUp, 
  CheckCircle, 
  Coins, 
  Loader2,
  Lock,
  AlertCircle,
  Crown
} from "lucide-react";
import { triviaAPI } from "@/lib/api";
import { userAPI, type UserAccess } from "@/lib/userApi";
import type { QuestionResponse, RewardData } from "@/lib/api";
import ResumeSessionModal from "@/components/ResumeSessionModal";
import RewardBreakdownModal from "@/components/RewardBreakdownModal";
import { useNavigate } from "react-router-dom";

const Tasks = () => {
  const navigate = useNavigate();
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
  
  // User access state
  const [userAccess, setUserAccess] = useState<UserAccess | null>(null);
  const [loadingAccess, setLoadingAccess] = useState(true);

  // Configuration
  const difficulties = [
    { value: "easy", label: "Easy", tier: null, multiplier: "1.0x" },
    { value: "medium", label: "Medium", tier: "Silver", multiplier: "1.5x" },
    { value: "hard", label: "Hard", tier: "Gold", multiplier: "2.0x" }
  ];
  
  const maxTasksPerTier: Record<string, number> = {
    free: 3,
    basic: 5,
    silver: 10,
    gold: 15,
    platinum: 25
  };

  // Check for pending session and user access on mount
  useEffect(() => {
    fetchUserAccess();
    checkForPendingSession();
  }, []);
  
  const fetchUserAccess = async () => {
    setLoadingAccess(true);
    try {
      const access = await userAPI.getUserAccess();
      setUserAccess(access);
    } catch (error) {
      console.error('Error fetching user access:', error);
      setUserAccess({
        subscription_level: 'free',
        allowed_difficulties: ['easy'],
        free_tasks: 3,
        completed_tasks: 0,
        max_tasks_per_day: 3
      });
    } finally {
      setLoadingAccess(false);
    }
  };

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
    const multiplier = 1;
    const streakBonus = 1.1;
    return Math.floor(base * multiplier * streakBonus);
  };
  
  const isDifficultyLocked = (difficulty: string): boolean => {
    if (!userAccess) return difficulty !== 'easy';
    return !userAccess.allowed_difficulties.includes(difficulty);
  };
  
  const isTasksLimitReached = (): boolean => {
    if (!userAccess) return false;
    const maxTasks = maxTasksPerTier[userAccess.subscription_level] || 3;
    return userAccess.completed_tasks >= maxTasks;
  };
  
  const getRemainingFreeTasks = (): number => {
    if (!userAccess) return 0;
    return Math.max(0, userAccess.free_tasks - userAccess.completed_tasks);
  };

  const handleResumeSession = async () => {
    if (!pendingSessionId) return;
    
    try {
      setIsLoading(true);
      setError(null);
      setShowResumeModal(false);
      
      const response = await triviaAPI.getNextQuestion(pendingSessionId);
      
      // Handle the full question format from /api/trivia/next
      const formattedQuestion = {
        question_id: response.id || response.question_id,
        question: response.question,
        answers: response.answers,
        category: response.category,
        difficulty: response.difficulty,
        type: response.type
      };
      
      setSessionId(pendingSessionId);
      setCurrentQuestion(formattedQuestion);
      setIsQuizActive(true);
      setSelectedAnswer(null);
      
      // Set question number based on position if available
      if (response.position !== undefined) {
        setQuestionNumber(response.position + 1);
      }
      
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
    // Check daily limit
    if (isTasksLimitReached()) {
      toast({
        title: "Daily Limit Reached",
        description: userAccess?.subscription_level === 'platinum' 
          ? "You've reached your daily task limit."
          : "Upgrade to a higher tier to access more tasks today.",
        variant: "destructive"
      });
      return;
    }
    
    setShowResumeModal(false);
    setPendingSessionId(null);
    
    try {
      setIsLoading(true);
      setError(null);
      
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
      
      const response = await triviaAPI.submitAnswer({
        session_id: sessionId,
        question_id: currentQuestion.question_id,
        user_answer: selectedAnswer
      });
      
      if (response.status === 'completed') {
        setIsQuizActive(false);
        setTotalTokensEarned(totalTokensEarned + (response.tokens_earned || 0));
        
        if (response.reward) {
          setRewardData(response.reward);
          setShowRewardModal(true);
        } else {
          toast({
            title: "Quiz Complete!",
            description: `You earned ${response.tokens_earned} TGT (${response.correct_count}/${response.total_questions} correct)`,
          });
        }
        
        setSessionId(null);
        setCurrentQuestion(null);
        setQuestionNumber(1);
        fetchUserAccess(); // Refresh user access after completion
      } else {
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
        </div>

        <Tabs defaultValue="trivia" className="w-full">
          <TabsContent value="trivia" className="mt-6">
            {!isQuizActive ? (
              <div className="max-w-6xl mx-auto">
                {/* Task Limit Warning */}
                {userAccess && isTasksLimitReached() && (
                  <Alert className="mb-6 border-destructive/20 bg-destructive/10">
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      {userAccess.subscription_level === 'platinum' 
                        ? "You've reached your daily task limit of 25 tasks."
                        : (
                          <div className="flex items-center justify-between">
                            <span>Daily limit reached. Upgrade to access more tasks today.</span>
                            <Button 
                              variant="default" 
                              size="sm"
                              onClick={() => navigate('/premium')}
                              className="ml-4"
                            >
                              Upgrade Now
                            </Button>
                          </div>
                        )}
                    </AlertDescription>
                  </Alert>
                )}
                
                {/* Free Tasks Counter */}
                {userAccess && userAccess.subscription_level === 'free' && !isTasksLimitReached() && (
                  <Card className="p-4 mb-6 border-primary/20 bg-primary/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">Free Tasks Remaining</p>
                        <p className="text-xs text-muted-foreground">Upgrade for unlimited access</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <p className="text-2xl font-bold text-primary">{getRemainingFreeTasks()}</p>
                          <p className="text-xs text-muted-foreground">of {userAccess.free_tasks}</p>
                        </div>
                        <Progress 
                          value={(userAccess.completed_tasks / userAccess.free_tasks) * 100} 
                          className="w-24"
                        />
                      </div>
                    </div>
                  </Card>
                )}
                
                {/* Quiz Configuration */}
                <div className={`grid md:grid-cols-2 gap-6 mb-8 ${isTasksLimitReached() ? 'opacity-50' : ''}`}>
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
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {difficulties.map((diff) => {
                          const isLocked = isDifficultyLocked(diff.value);
                          return (
                            <Button
                              key={diff.value}
                              variant={selectedDifficulty === diff.value ? "default" : "outline"}
                              onClick={() => !isLocked && setSelectedDifficulty(diff.value as "easy" | "medium" | "hard")}
                              className={`w-full justify-between border h-auto py-3 px-4 ${isLocked ? 'opacity-60 cursor-not-allowed' : ''}`}
                              disabled={isLocked || isTasksLimitReached()}
                            >
                              <div className="flex items-center">
                                {isLocked ? (
                                  <Lock className="h-5 w-5 mr-3" />
                                ) : (
                                  <Trophy className="h-5 w-5 mr-3" />
                                )}
                                <div className="text-left">
                                  <span className="capitalize block">{diff.label}</span>
                                  {diff.tier && isLocked && (
                                    <span className="text-xs text-muted-foreground">
                                      {diff.tier}+ required
                                    </span>
                                  )}
                                </div>
                              </div>
                              <Badge variant={isLocked ? "secondary" : "outline"} className="ml-2">
                                {diff.multiplier}
                              </Badge>
                            </Button>
                          );
                        })}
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
                          disabled={isTasksLimitReached()}
                        >
                          <div className="flex flex-col items-center">
                            <CheckCircle className="h-4 w-4 mb-1" />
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
                          disabled={isTasksLimitReached()}
                        >
                          <div className="flex flex-col items-center">
                            <CheckCircle className="h-4 w-4 mb-1" />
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
                        disabled={isLoading || isTasksLimitReached()}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Starting...
                          </>
                        ) : isTasksLimitReached() ? (
                          <>
                            <Lock className="mr-2 h-4 w-4" />
                            Daily Limit Reached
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
