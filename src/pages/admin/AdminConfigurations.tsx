import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Percent, DollarSign, Clock, Gift, 
  Save, RotateCcw, Shield, AlertTriangle 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import AdminLayout from "@/components/admin/AdminLayout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const AdminConfigurations = () => {
  const { toast } = useToast();
  
  // Affiliate Marketing Settings
  const [affiliateSettings, setAffiliateSettings] = useState({
    firstDepositReward: 10,
    recurringDepositReward: 5,
    minReferralAmount: 1000,
    maxReferralsPerUser: 50,
    enableAffiliateProgram: true,
    autoApproveReferrals: false
  });

  // Grid Token Economy Settings
  const [tokenSettings, setTokenSettings] = useState({
    loginBonusTokens: 10,
    depositBonusRate: 0.5,
    referralBonusTokens: 100,
    taskCompletionTokens: 25,
    dailyTaskLimit: 10,
    tokenToKesRate: 0.1,
    enableTokenRewards: true,
    minTokensForWithdrawal: 1000
  });

  // Vesting Plan Settings
  const [vestingSettings, setVestingSettings] = useState({
    vestingPercentage: 25,
    vestingPeriodDays: 30,
    earlyWithdrawalPenalty: 15,
    enableVesting: true,
    autoVestingEnabled: false,
    minimumVestingAmount: 500
  });

  // Platform Settings
  const [platformSettings, setPlatformSettings] = useState({
    maintenanceMode: false,
    registrationEnabled: true,
    withdrawalEnabled: true,
    depositEnabled: true,
    minDepositAmount: 100,
    maxDepositAmount: 100000,
    minWithdrawalAmount: 50,
    maxWithdrawalAmount: 50000,
    withdrawalFeePercentage: 2.5,
    dailyWithdrawalLimit: 20000
  });

  const handleSaveAffiliateSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Affiliate marketing settings have been updated successfully",
    });
  };

  const handleSaveTokenSettings = () => {
    toast({
      title: "Settings Saved", 
      description: "Grid token economy settings have been updated successfully",
    });
  };

  const handleSaveVestingSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Vesting plan settings have been updated successfully",
    });
  };

  const handleSavePlatformSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Platform settings have been updated successfully",
    });
  };

  const handleResetDefaults = (settingType: string) => {
    toast({
      title: "Reset to Defaults",
      description: `${settingType} settings have been reset to default values`,
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Platform Configurations</h1>
          <p className="text-muted-foreground">Manage system settings and economic parameters</p>
        </div>

        <Tabs defaultValue="affiliate" className="space-y-6">
          <TabsList className="grid grid-cols-4 w-full max-w-2xl">
            <TabsTrigger value="affiliate">Affiliate Settings</TabsTrigger>
            <TabsTrigger value="tokens">Token Economy</TabsTrigger>
            <TabsTrigger value="vesting">Vesting Plans</TabsTrigger>
            <TabsTrigger value="platform">Platform Settings</TabsTrigger>
          </TabsList>

          {/* Affiliate Marketing Settings */}
          <TabsContent value="affiliate">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Percent className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Affiliate Marketing Settings</h2>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleResetDefaults("Affiliate")}
                    className="gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button 
                    variant="gradient" 
                    onClick={handleSaveAffiliateSettings}
                    className="gap-2"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="firstDeposit">First Deposit Reward (%)</Label>
                    <Input
                      id="firstDeposit"
                      type="number"
                      value={affiliateSettings.firstDepositReward}
                      onChange={(e) => setAffiliateSettings(prev => ({
                        ...prev,
                        firstDepositReward: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Percentage reward for referrer on first deposit
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="recurringDeposit">Recurring Deposit Reward (%)</Label>
                    <Input
                      id="recurringDeposit"
                      type="number"
                      value={affiliateSettings.recurringDepositReward}
                      onChange={(e) => setAffiliateSettings(prev => ({
                        ...prev,
                        recurringDepositReward: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Percentage reward for subsequent deposits
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="minReferral">Minimum Referral Amount (KES)</Label>
                    <Input
                      id="minReferral"
                      type="number"
                      value={affiliateSettings.minReferralAmount}
                      onChange={(e) => setAffiliateSettings(prev => ({
                        ...prev,
                        minReferralAmount: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="maxReferrals">Max Referrals Per User</Label>
                    <Input
                      id="maxReferrals"
                      type="number"
                      value={affiliateSettings.maxReferralsPerUser}
                      onChange={(e) => setAffiliateSettings(prev => ({
                        ...prev,
                        maxReferralsPerUser: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div>
                      <Label>Enable Affiliate Program</Label>
                      <p className="text-xs text-muted-foreground">
                        Turn affiliate marketing on/off globally
                      </p>
                    </div>
                    <Switch
                      checked={affiliateSettings.enableAffiliateProgram}
                      onCheckedChange={(checked) => setAffiliateSettings(prev => ({
                        ...prev,
                        enableAffiliateProgram: checked
                      }))}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div>
                      <Label>Auto-approve Referrals</Label>
                      <p className="text-xs text-muted-foreground">
                        Automatically approve new referrals
                      </p>
                    </div>
                    <Switch
                      checked={affiliateSettings.autoApproveReferrals}
                      onCheckedChange={(checked) => setAffiliateSettings(prev => ({
                        ...prev,
                        autoApproveReferrals: checked
                      }))}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Grid Token Economy Settings */}
          <TabsContent value="tokens">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Gift className="h-5 w-5 text-secondary" />
                  <h2 className="text-xl font-semibold">Grid Token Economy Settings</h2>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleResetDefaults("Token")}
                    className="gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button 
                    variant="gradient" 
                    onClick={handleSaveTokenSettings}
                    className="gap-2"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="loginBonus">Login Bonus (Tokens)</Label>
                    <Input
                      id="loginBonus"
                      type="number"
                      value={tokenSettings.loginBonusTokens}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        loginBonusTokens: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Daily login reward in tokens
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="depositBonus">Deposit Bonus Rate (%)</Label>
                    <Input
                      id="depositBonus"
                      type="number"
                      step="0.1"
                      value={tokenSettings.depositBonusRate}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        depositBonusRate: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Percentage of deposit amount awarded as tokens
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="referralBonus">Referral Bonus (Tokens)</Label>
                    <Input
                      id="referralBonus"
                      type="number"
                      value={tokenSettings.referralBonusTokens}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        referralBonusTokens: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="taskCompletion">Task Completion (Tokens)</Label>
                    <Input
                      id="taskCompletion"
                      type="number"
                      value={tokenSettings.taskCompletionTokens}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        taskCompletionTokens: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="dailyLimit">Daily Task Limit</Label>
                    <Input
                      id="dailyLimit"
                      type="number"
                      value={tokenSettings.dailyTaskLimit}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        dailyTaskLimit: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="tokenRate">Token to KES Rate</Label>
                    <Input
                      id="tokenRate"
                      type="number"
                      step="0.01"
                      value={tokenSettings.tokenToKesRate}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        tokenToKesRate: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Conversion rate: 1 Token = X KES
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="minTokens">Min Tokens for Withdrawal</Label>
                    <Input
                      id="minTokens"
                      type="number"
                      value={tokenSettings.minTokensForWithdrawal}
                      onChange={(e) => setTokenSettings(prev => ({
                        ...prev,
                        minTokensForWithdrawal: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div>
                      <Label>Enable Token Rewards</Label>
                      <p className="text-xs text-muted-foreground">
                        Turn token economy on/off
                      </p>
                    </div>
                    <Switch
                      checked={tokenSettings.enableTokenRewards}
                      onCheckedChange={(checked) => setTokenSettings(prev => ({
                        ...prev,
                        enableTokenRewards: checked
                      }))}
                    />
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Vesting Plan Settings */}
          <TabsContent value="vesting">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-accent" />
                  <h2 className="text-xl font-semibold">Vesting Plan Settings</h2>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleResetDefaults("Vesting")}
                    className="gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button 
                    variant="gradient" 
                    onClick={handleSaveVestingSettings}
                    className="gap-2"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="vestingPercentage">Vesting Percentage (%)</Label>
                    <Input
                      id="vestingPercentage"
                      type="number"
                      value={vestingSettings.vestingPercentage}
                      onChange={(e) => setVestingSettings(prev => ({
                        ...prev,
                        vestingPercentage: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Percentage of earnings that get vested
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="vestingPeriod">Vesting Period (Days)</Label>
                    <Input
                      id="vestingPeriod"
                      type="number"
                      value={vestingSettings.vestingPeriodDays}
                      onChange={(e) => setVestingSettings(prev => ({
                        ...prev,
                        vestingPeriodDays: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Number of days before vested amount becomes available
                    </p>
                  </div>

                  <div>
                    <Label htmlFor="earlyPenalty">Early Withdrawal Penalty (%)</Label>
                    <Input
                      id="earlyPenalty"
                      type="number"
                      value={vestingSettings.earlyWithdrawalPenalty}
                      onChange={(e) => setVestingSettings(prev => ({
                        ...prev,
                        earlyWithdrawalPenalty: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                    <p className="text-xs text-muted-foreground mt-1">
                      Penalty for early withdrawal of vested funds
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="minVesting">Minimum Vesting Amount (KES)</Label>
                    <Input
                      id="minVesting"
                      type="number"
                      value={vestingSettings.minimumVestingAmount}
                      onChange={(e) => setVestingSettings(prev => ({
                        ...prev,
                        minimumVestingAmount: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div>
                      <Label>Enable Vesting</Label>
                      <p className="text-xs text-muted-foreground">
                        Turn vesting system on/off
                      </p>
                    </div>
                    <Switch
                      checked={vestingSettings.enableVesting}
                      onCheckedChange={(checked) => setVestingSettings(prev => ({
                        ...prev,
                        enableVesting: checked
                      }))}
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                    <div>
                      <Label>Auto Vesting</Label>
                      <p className="text-xs text-muted-foreground">
                        Automatically vest earnings based on percentage
                      </p>
                    </div>
                    <Switch
                      checked={vestingSettings.autoVestingEnabled}
                      onCheckedChange={(checked) => setVestingSettings(prev => ({
                        ...prev,
                        autoVestingEnabled: checked
                      }))}
                    />
                  </div>

                  <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl">
                    <div className="flex items-center gap-2 text-yellow-800 mb-2">
                      <AlertTriangle className="h-4 w-4" />
                      <span className="font-medium">Important Note</span>
                    </div>
                    <p className="text-xs text-yellow-700">
                      Changes to vesting settings will only affect new earnings. 
                      Existing vested amounts will maintain their original terms.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Platform Settings */}
          <TabsContent value="platform">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <h2 className="text-xl font-semibold">Platform Settings</h2>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    onClick={() => handleResetDefaults("Platform")}
                    className="gap-2"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </Button>
                  <Button 
                    variant="gradient" 
                    onClick={handleSavePlatformSettings}
                    className="gap-2"
                  >
                    <Save className="h-4 w-4" />
                    Save Changes
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="minDeposit">Minimum Deposit (KES)</Label>
                    <Input
                      id="minDeposit"
                      type="number"
                      value={platformSettings.minDepositAmount}
                      onChange={(e) => setPlatformSettings(prev => ({
                        ...prev,
                        minDepositAmount: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="maxDeposit">Maximum Deposit (KES)</Label>
                    <Input
                      id="maxDeposit"
                      type="number"
                      value={platformSettings.maxDepositAmount}
                      onChange={(e) => setPlatformSettings(prev => ({
                        ...prev,
                        maxDepositAmount: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="minWithdrawal">Minimum Withdrawal (KES)</Label>
                    <Input
                      id="minWithdrawal"
                      type="number"
                      value={platformSettings.minWithdrawalAmount}
                      onChange={(e) => setPlatformSettings(prev => ({
                        ...prev,
                        minWithdrawalAmount: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="maxWithdrawal">Maximum Withdrawal (KES)</Label>
                    <Input
                      id="maxWithdrawal"
                      type="number"
                      value={platformSettings.maxWithdrawalAmount}
                      onChange={(e) => setPlatformSettings(prev => ({
                        ...prev,
                        maxWithdrawalAmount: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="withdrawalFee">Withdrawal Fee (%)</Label>
                    <Input
                      id="withdrawalFee"
                      type="number"
                      step="0.1"
                      value={platformSettings.withdrawalFeePercentage}
                      onChange={(e) => setPlatformSettings(prev => ({
                        ...prev,
                        withdrawalFeePercentage: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div>
                    <Label htmlFor="dailyLimit">Daily Withdrawal Limit (KES)</Label>
                    <Input
                      id="dailyLimit"
                      type="number"
                      value={platformSettings.dailyWithdrawalLimit}
                      onChange={(e) => setPlatformSettings(prev => ({
                        ...prev,
                        dailyWithdrawalLimit: Number(e.target.value)
                      }))}
                      className="mt-1"
                    />
                  </div>

                  <div className="space-y-3 pt-4">
                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                      <div>
                        <Label>Registration Enabled</Label>
                        <p className="text-xs text-muted-foreground">Allow new user registrations</p>
                      </div>
                      <Switch
                        checked={platformSettings.registrationEnabled}
                        onCheckedChange={(checked) => setPlatformSettings(prev => ({
                          ...prev,
                          registrationEnabled: checked
                        }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                      <div>
                        <Label>Deposits Enabled</Label>
                        <p className="text-xs text-muted-foreground">Allow user deposits</p>
                      </div>
                      <Switch
                        checked={platformSettings.depositEnabled}
                        onCheckedChange={(checked) => setPlatformSettings(prev => ({
                          ...prev,
                          depositEnabled: checked
                        }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                      <div>
                        <Label>Withdrawals Enabled</Label>
                        <p className="text-xs text-muted-foreground">Allow user withdrawals</p>
                      </div>
                      <Switch
                        checked={platformSettings.withdrawalEnabled}
                        onCheckedChange={(checked) => setPlatformSettings(prev => ({
                          ...prev,
                          withdrawalEnabled: checked
                        }))}
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-xl">
                      <div>
                        <Label className="text-red-800">Maintenance Mode</Label>
                        <p className="text-xs text-red-600">Disable all user functions</p>
                      </div>
                      <Switch
                        checked={platformSettings.maintenanceMode}
                        onCheckedChange={(checked) => setPlatformSettings(prev => ({
                          ...prev,
                          maintenanceMode: checked
                        }))}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default AdminConfigurations;