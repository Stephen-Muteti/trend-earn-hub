import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Brain, Play, RefreshCw } from "lucide-react";

interface ResumeSessionModalProps {
  onResume: () => void;
  onStartNew: () => void;
}

const ResumeSessionModal = ({ onResume, onStartNew }: ResumeSessionModalProps) => {
  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="max-w-md w-full p-8 animate-in fade-in-0 zoom-in-95">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
            <Brain className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Resume Your Quiz?</h2>
          <p className="text-muted-foreground">
            You have an unfinished trivia session. Would you like to continue where you left off?
          </p>
        </div>

        <div className="space-y-3">
          <Button
            onClick={onResume}
            variant="gradient"
            size="lg"
            className="w-full"
          >
            <Play className="mr-2 h-4 w-4" />
            Resume Session
          </Button>
          {/*
          <Button
            onClick={onStartNew}
            variant="outline"
            size="lg"
            className="w-full"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Start New Quiz
          </Button>
          */}
        </div>
      </Card>
    </div>
  );
};

export default ResumeSessionModal;
