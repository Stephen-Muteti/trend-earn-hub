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
      id: 1,
      task: "Geography Trivia - Hard",
      baseReward: 50,
      multiplier: 1.5,
      streakBonus: 5,
      total: 80,
      date: "2024-01-20",
      time: "14:30"
    },
    {
      id: 2,
      task: "Science Quiz - Medium",
      baseReward: 30,
      multiplier: 1.5,
      streakBonus: 3,
      total: 48,
      date: "2024-01-20",
      time: "14:15"
    },
    {
      id: 3,
      task: "Click Progression",
      baseReward: 40,
      multiplier: 1.0,
      streakBonus: 4,
      total: 44,
      date: "2024-01-20",
      time: "13:45"
    },
    {
      id: 4,
      task: "History Trivia - Easy",
      baseReward: 15,
      multiplier: 1.0,
      streakBonus: 1,
      total: 16,
      date: "2024-01-19",
      time: "18:20"
    },
    {
      id: 5,
      task: "Premium Subscription",
      baseReward: 0,
      multiplier: 0,
      streakBonus: 0,
      total: -99,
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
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
              <Progress value={65} className="h-1 mt-2" />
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
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Token History */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Token History
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Task</TableHead>
                    <TableHead className="text-right">Tokens</TableHead>
                    <TableHead className="text-right">Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tokenHistory.map((entry) => (
                    <TableRow key={entry.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{entry.task}</p>
                          {entry.multiplier > 0 && (
                            <div className="flex gap-2 mt-1">
                              <Badge variant="outline" className="text-xs">
                                Base: {entry.baseReward}
                              </Badge>
                              {entry.multiplier > 1 && (
                                <Badge variant="outline" className="text-xs">
                                  x{entry.multiplier}
                                </Badge>
                              )}
                              {entry.streakBonus > 0 && (
                                <Badge variant="outline" className="text-xs">
                                  +{entry.streakBonus}
                                </Badge>
                              )}
                            </div>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <span className={`font-bold ${entry.total > 0 ? "text-secondary" : "text-destructive"}`}>
                          {entry.total > 0 ? "+" : ""}{entry.total}
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground text-sm">
                        <div>{entry.date}</div>
                        <div className="text-xs">{entry.time}</div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Leaderboard */}
          {/*
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Top Trainers
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-12">Rank</TableHead>
                    <TableHead>Trainer</TableHead>
                    <TableHead className="text-right">Tokens</TableHead>
                    <TableHead className="text-right">Level</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {leaderboard.map((player) => (
                    <TableRow 
                      key={player.rank}
                      className={player.isCurrentUser ? "bg-primary/5" : ""}
                    >
                      <TableCell>
                        <div className="flex items-center justify-center">
                          {player.rank <= 3 ? (
                            <Trophy className={`h-5 w-5 ${
                              player.rank === 1 ? "text-yellow-500" :
                              player.rank === 2 ? "text-gray-400" :
                              "text-orange-600"
                            }`} />
                          ) : (
                            <span className="font-medium">#{player.rank}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="font-medium">
                          {player.name}
                          {player.isCurrentUser && (
                            <Badge className="ml-2" variant="secondary">You</Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right font-bold text-primary">
                        {player.tokens.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Badge variant="outline">Lvl {player.level}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
              
              <div className="mt-4 text-center">
                <Button variant="outline" className="w-full">
                  View Full Leaderboard
                </Button>
              </div>
            </CardContent>
          </Card>
          */}
        </div>
      </div>
    </Layout>
  );
};

export default Rewards;
