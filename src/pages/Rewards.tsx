import { useState } from "react";
import Layout from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Trophy, Coins, Target, Award, TrendingUp, Users, Calendar, Clock, Star, Zap } from "lucide-react";

const Rewards = () => {
  const [userStats] = useState({
    totalTokens: 2450,
    levelsCompleted: 23,
    currentStreak: 5,
    longestStreak: 12,
    leaderboardPosition: 47,
    totalPlayers: 1250,
    badges: [
      { name: "Early Adopter", icon: Star, earned: true },
      { name: "Quiz Master", icon: Trophy, earned: true },
      { name: "Click Champion", icon: Target, earned: false },
      { name: "Streak Legend", icon: Zap, earned: false },
    ]
  });

  const [tokenHistory] = useState([
    {
      id: "TK001",
      category: "Geography",
      type: "Multiple Choice",
      difficulty: "Hard",
      tokens: 80,
      date: "2024-01-20",
      time: "14:30"
    },
    {
      id: "TK002",
      category: "Science",
      type: "True/False",
      difficulty: "Medium",
      tokens: 48,
      date: "2024-01-20",
      time: "14:15"
    },
    {
      id: "TK003",
      category: "General Knowledge",
      type: "Multiple Choice",
      difficulty: "Easy",
      tokens: 44,
      date: "2024-01-20",
      time: "13:45"
    },
    {
      id: "TK004",
      category: "History",
      type: "True/False",
      difficulty: "Easy",
      tokens: 16,
      date: "2024-01-19",
      time: "18:20"
    },
    {
      id: "TK005",
      category: "Art",
      type: "Multiple Choice",
      difficulty: "Medium",
      tokens: 35,
      date: "2024-01-19",
      time: "12:00"
    }
  ]);

  const [leaderboard] = useState([
    { rank: 1, name: "AITrainer_Pro", tokens: 15420, level: 142 },
    { rank: 2, name: "QuizMaster2024", tokens: 14850, level: 138 },
    { rank: 3, name: "TokenCollector", tokens: 13200, level: 125 },
    { rank: 46, name: "You", tokens: 2450, level: 23, isCurrentUser: true },
    { rank: 47, name: "NextPlayer", tokens: 2440, level: 22 },
  ]);

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
            Your Rewards Dashboard
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Track your progress, achievements, and TrendGrid Token earnings
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-4 mb-8 max-w-6xl mx-auto">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Tokens
                </CardTitle>
                <Coins className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-primary">{userStats.totalTokens.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">TGT earned all time</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Levels Completed
                </CardTitle>
                <Target className="h-4 w-4 text-secondary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-secondary">{userStats.levelsCompleted}</div>
              {/*
              <Progress value={65} className="h-1 mt-2" />
              */}
              <p className="text-xs text-muted-foreground mt-1">7 to next level</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Current Streak
                </CardTitle>
                <Zap className="h-4 w-4 text-accent" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-accent">{userStats.currentStreak} days</div>
              <p className="text-xs text-muted-foreground mt-1">Best: {userStats.longestStreak} days</p>
            </CardContent>
          </Card>

          {/*
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Leaderboard
                </CardTitle>
                <Trophy className="h-4 w-4 text-primary" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">#{userStats.leaderboardPosition}</div>
              <p className="text-xs text-muted-foreground mt-1">of {userStats.totalPlayers.toLocaleString()} trainers</p>
            </CardContent>
          </Card>
          */}
        </div>

        {/* Badges Section */}
        {/*
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5" />
              Badges & Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {userStats.badges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div
                    key={badge.name}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      badge.earned
                        ? "border-primary bg-primary/5"
                        : "border-border bg-muted/20 opacity-50"
                    }`}
                  >
                    <Icon className={`h-8 w-8 mx-auto mb-2 ${
                      badge.earned ? "text-primary" : "text-muted-foreground"
                    }`} />
                    <p className="text-sm font-medium">{badge.name}</p>
                    {badge.earned && (
                      <Badge className="mt-2" variant="secondary">Earned</Badge>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
        */}
        {/* Token History - Full Width */}
        <Card className="w-full max-w-6xl mx-auto">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Token History
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Task ID</TableHead>
                  <TableHead>Category/Field</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Difficulty</TableHead>
                  <TableHead className="text-right">Tokens</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tokenHistory.map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="font-medium">
                      <Badge variant="outline">{entry.id}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="font-medium">{entry.category}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={entry.type === "Multiple Choice" ? "secondary" : "default"} className="whitespace-nowrap">
                        {entry.type}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline"
                        className={
                          entry.difficulty === "Easy" ? "border-green-500 text-green-600" :
                          entry.difficulty === "Medium" ? "border-yellow-500 text-yellow-600" :
                          "border-red-500 text-red-600"
                        }
                      >
                        {entry.difficulty}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Coins className="h-4 w-4 text-primary" />
                        <span className="font-bold text-primary">+{entry.tokens}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      <div className="text-sm">{entry.date}</div>
                      <div className="text-xs opacity-70">{entry.time}</div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

      </div>
    </Layout>
  );
};

export default Rewards;
