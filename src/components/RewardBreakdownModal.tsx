import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, XCircle, Trophy, TrendingUp, Coins, Sparkles } from "lucide-react";
import type { RewardData } from "@/lib/api";

interface RewardBreakdownModalProps {
  isOpen: boolean;
  onClose: () => void;
  rewardData: RewardData | null;
}

const RewardBreakdownModal = ({ isOpen, onClose, rewardData }: RewardBreakdownModalProps) => {
  if (!rewardData) return null;

  const accuracy = Math.round((rewardData.correct_count / rewardData.total_questions) * 100);
  
  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'easy': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'hard': return 'text-red-500';
      default: return 'text-muted-foreground';
    }
  };

  const formatType = (type: string) => {
    return type.replace('_', ' ').split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] p-0 overflow-hidden">
        {/* Header with gradient background */}
        <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-background p-6 pb-4">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-2xl">
              <div className="p-2 bg-primary/10 rounded-full">
                <Trophy className="h-6 w-6 text-primary" />
              </div>
              Session Complete!
            </DialogTitle>
          </DialogHeader>
          
          {/* Total Reward Display */}
          <div className="mt-6 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-background/50 backdrop-blur rounded-full border border-primary/20">
              <Sparkles className="h-5 w-5 text-primary animate-pulse" />
              <span className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                {rewardData.total_reward.toFixed(2)}
              </span>
              <span className="text-lg text-muted-foreground">TGT Earned</span>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <Card className="border-muted">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Base Gain</p>
                    <p className="text-2xl font-semibold">{rewardData.base_gain.toFixed(3)}</p>
                  </div>
                  <Coins className="h-8 w-8 text-muted-foreground/30" />
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-muted">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Tier Multiplier</p>
                    <p className="text-2xl font-semibold">{rewardData.tier_multiplier}x</p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-muted-foreground/30" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Accuracy Progress */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold">Accuracy</h3>
              <Badge variant={accuracy >= 80 ? "default" : accuracy >= 60 ? "secondary" : "outline"}>
                {accuracy}% Correct
              </Badge>
            </div>
            <Progress value={accuracy} className="h-3" />
            <p className="text-sm text-muted-foreground text-center">
              {rewardData.correct_count} out of {rewardData.total_questions} questions answered correctly
            </p>
          </div>

          <Separator />

          {/* Question Breakdown */}
          <div className="space-y-3">
            <h3 className="font-semibold flex items-center gap-2">
              Question Breakdown
              <Badge variant="outline" className="ml-auto">
                {rewardData.question_breakdown.length} Questions
              </Badge>
            </h3>
            
            <ScrollArea className="h-[200px] pr-4">
              <div className="space-y-2">
                {rewardData.question_breakdown.map((question, index) => (
                  <Card key={index} className="border-muted hover:border-primary/20 transition-colors">
                    <CardContent className="p-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          {question.correct ? (
                            <CheckCircle2 className="h-5 w-5 text-green-500" />
                          ) : (
                            <XCircle className="h-5 w-5 text-red-500" />
                          )}
                          <div className="space-y-1">
                            <div className="flex items-center gap-2">
                              <Badge variant="outline" className={`text-xs ${getDifficultyColor(question.difficulty)}`}>
                                {question.difficulty}
                              </Badge>
                              <Badge variant="outline" className="text-xs">
                                {formatType(question.type)}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>Diff: {question.diff_mult}x</span>
                              <span>•</span>
                              <span>Type: {question.type_mult}x</span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm">
                            +{question.reward_for_question.toFixed(4)}
                          </p>
                          <p className="text-xs text-muted-foreground">TGT</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Action Button */}
          <Button
            onClick={onClose}
            className="w-full"
            size="lg"
            variant="gradient"
          >
            Continue to Dashboard
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RewardBreakdownModal;