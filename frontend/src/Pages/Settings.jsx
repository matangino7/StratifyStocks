import React, { useState, useEffect, useCallback } from "react";
import { useTheme } from "../components/theme/ThemeProvider";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  Settings as SettingsIcon,
  User as UserIcon,
  Bell,
  Shield,
  CreditCard,
  Palette,
  Download,
  Trash2,
  Crown
} from "lucide-react";

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const [user, setUser] = useState(null);
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      push: false,
      portfolio_alerts: true,
      market_updates: true,
      strategy_alerts: false
    },
    preferences: {
      currency: 'USD',
      language: 'en',
      timezone: 'UTC-5'
    },
    privacy: {
      profile_public: false,
      share_portfolio: false,
      analytics: true
    }
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const loadUserData = useCallback(async () => {
    try {
      const userData = await User.me();
      setUser(userData);
      if (userData.settings) {
        setSettings(prev => ({ ...prev, ...userData.settings }));
        if (userData.settings.preferences && userData.settings.preferences.theme) {
          setTheme(userData.settings.preferences.theme);
        }
      }
    } catch (error) {
      console.error("Error loading user data:", error);
    } finally {
      setIsLoading(false);
    }
  }, [setTheme]);

  useEffect(() => {
    loadUserData();
  }, [loadUserData]);

  const handleSaveSettings = async () => {
    setIsSaving(true);
    try {
      const settingsToSave = {
        ...settings,
        preferences: {
          ...settings.preferences,
          theme: theme 
        }
      };
      await User.updateMyUserData({ settings: settingsToSave });
      // TODO: Add a toast notification for success
    } catch (error) {
      console.error("Error saving settings:", error);
       // TODO: Add a toast notification for error
    } finally {
      setIsSaving(false);
    }
  };

  const handleNotificationChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: value }
    }));
  };

  const handlePreferenceChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      preferences: { ...prev.preferences, [key]: value }
    }));
  };

  const handlePrivacyChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      privacy: { ...prev.privacy, [key]: value }
    }));
  };

  if (isLoading) {
    return (
      <div className="p-6 lg:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-1/4"></div>
            <div className="h-40 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
            <div className="h-12 bg-slate-200 dark:bg-slate-700 rounded-lg w-full"></div>
            <div className="h-96 bg-slate-200 dark:bg-slate-700 rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8 space-y-8 min-h-screen">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-slate-50 mb-2">Settings</h1>
          <p className="text-slate-600 dark:text-slate-400">Manage your account preferences and platform settings</p>
        </div>

        {/* Account Overview */}
        <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm mb-8">
          <CardHeader className="pb-4">
            <CardTitle className="flex items-center gap-2 text-slate-800 dark:text-slate-100">
              <Crown className="w-5 h-5 text-amber-500" />
              Account Overview
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {user?.full_name?.charAt(0) || 'U'}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-lg">{user?.full_name || 'User'}</h3>
                  <p className="text-slate-600 dark:text-slate-400">{user?.email}</p>
                  <div className="flex gap-2 mt-2">
                    <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-500/10 dark:text-amber-400 border-amber-200/60 dark:border-amber-500/20">
                      Pro Plan
                    </Badge>
                    <Badge variant="outline" className="text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-700">
                      {user?.role || 'user'}
                    </Badge>
                  </div>
                </div>
              </div>
              <Button variant="outline" className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800">
                Edit Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Settings Tabs */}
        <Tabs defaultValue="notifications" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-lg">
            <TabsTrigger value="notifications" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm rounded-md">
              <Bell className="w-4 h-4" />
              Notifications
            </TabsTrigger>
            <TabsTrigger value="preferences" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm rounded-md">
              <Palette className="w-4 h-4" />
              Preferences
            </TabsTrigger>
            <TabsTrigger value="privacy" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm rounded-md">
              <Shield className="w-4 h-4" />
              Privacy
            </TabsTrigger>
            <TabsTrigger value="billing" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm rounded-md">
              <CreditCard className="w-4 h-4" />
              Billing
            </TabsTrigger>
          </TabsList>

          {/* Notifications */}
          <TabsContent value="notifications">
            <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800 dark:text-slate-100">Notification Preferences</CardTitle>
                <p className="text-slate-600 dark:text-slate-400">Choose how you want to be notified about important updates</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Email Notifications</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Receive notifications via email</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.email}
                    onCheckedChange={(checked) => handleNotificationChange('email', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Push Notifications</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Receive notifications on your device (coming soon)</p>
                  </div>
                  <Switch 
                    disabled
                    checked={settings.notifications.push}
                    onCheckedChange={(checked) => handleNotificationChange('push', checked)}
                  />
                </div>
                
                <Separator className="bg-slate-200 dark:bg-slate-800" />
                
                <h3 className="font-medium text-slate-800 dark:text-slate-200">Alert Types</h3>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Portfolio Alerts</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Get alerts when your portfolio changes significantly</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.portfolio_alerts}
                    onCheckedChange={(checked) => handleNotificationChange('portfolio_alerts', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Market Updates</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Receive daily market summaries and insights</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.market_updates}
                    onCheckedChange={(checked) => handleNotificationChange('market_updates', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Strategy Alerts</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Get notified about strategy performance updates</p>
                  </div>
                  <Switch 
                    checked={settings.notifications.strategy_alerts}
                    onCheckedChange={(checked) => handleNotificationChange('strategy_alerts', checked)}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Preferences */}
          <TabsContent value="preferences">
            <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800 dark:text-slate-100">Platform Preferences</CardTitle>
                <p className="text-slate-600 dark:text-slate-400">Customize your experience</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Currency</Label>
                    <Select 
                      value={settings.preferences.currency}
                      onValueChange={(value) => handlePreferenceChange('currency', value)}
                    >
                      <SelectTrigger className="mt-2 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="JPY">JPY (¥)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Theme</Label>
                    <Select 
                      value={theme}
                      onValueChange={setTheme}
                    >
                      <SelectTrigger className="mt-2 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="system">System</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Language</Label>
                    <Select 
                      value={settings.preferences.language}
                      onValueChange={(value) => handlePreferenceChange('language', value)}
                    >
                      <SelectTrigger className="mt-2 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish (coming soon)</SelectItem>
                        <SelectItem value="fr">French (coming soon)</SelectItem>
                        <SelectItem value="de">German (coming soon)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Timezone</Label>
                    <Select 
                      value={settings.preferences.timezone}
                      onValueChange={(value) => handlePreferenceChange('timezone', value)}
                    >
                      <SelectTrigger className="mt-2 bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        <SelectItem value="UTC-5">Eastern Time (UTC-5)</SelectItem>
                        <SelectItem value="UTC-6">Central Time (UTC-6)</SelectItem>
                        <SelectItem value="UTC-7">Mountain Time (UTC-7)</SelectItem>
                        <SelectItem value="UTC-8">Pacific Time (UTC-8)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Privacy */}
          <TabsContent value="privacy">
            <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800 dark:text-slate-100">Privacy & Security</CardTitle>
                <p className="text-slate-600 dark:text-slate-400">Control your privacy and data sharing preferences</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Public Profile</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Make your profile visible to other users</p>
                  </div>
                  <Switch 
                    checked={settings.privacy.profile_public}
                    onCheckedChange={(checked) => handlePrivacyChange('profile_public', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Share Portfolio Performance</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Allow others to see your portfolio returns anonymously</p>
                  </div>
                  <Switch 
                    checked={settings.privacy.share_portfolio}
                    onCheckedChange={(checked) => handlePrivacyChange('share_portfolio', checked)}
                  />
                </div>
                
                <div className="flex items-center justify-between p-4 rounded-lg border border-slate-200 dark:border-slate-800">
                  <div>
                    <Label className="text-slate-800 dark:text-slate-300 font-medium">Analytics & Insights</Label>
                    <p className="text-sm text-slate-600 dark:text-slate-400">Help improve the platform with usage data</p>
                  </div>
                  <Switch 
                    checked={settings.privacy.analytics}
                    onCheckedChange={(checked) => handlePrivacyChange('analytics', checked)}
                  />
                </div>

                <Separator className="bg-slate-200 dark:bg-slate-800" />

                <div className="space-y-4">
                  <h4 className="font-medium text-slate-800 dark:text-slate-300">Data Export & Deletion</h4>
                  <div className="flex gap-3">
                    <Button variant="outline" className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                      <Download className="w-4 h-4 mr-2" />
                      Export My Data
                    </Button>
                    <Button variant="destructive">
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete Account
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Billing */}
          <TabsContent value="billing">
            <Card className="bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800 shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800 dark:text-slate-100">Billing & Subscription</CardTitle>
                <p className="text-slate-600 dark:text-slate-400">Manage your subscription and billing information</p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-4 rounded-lg bg-amber-100 dark:bg-amber-900/50 border border-amber-200 dark:border-amber-800">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-semibold text-slate-800 dark:text-slate-200">Pro Plan</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">$9.99/month • Renews January 15, 2025</p>
                    </div>
                    <Crown className="w-6 h-6 text-amber-500" />
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-slate-800 dark:text-slate-300">Payment Method</h4>
                  <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CreditCard className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                        <div>
                          <p className="font-medium text-slate-800 dark:text-slate-200">Visa ending in 4242</p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Expires 12/2027</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                        Update
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-700">
                    View Billing History
                  </Button>
                  <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 dark:border-red-700/50 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:border-red-700">
                    Cancel Subscription
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Save Button */}
        <div className="flex justify-end pt-6">
          <Button 
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="bg-gradient-to-r from-blue-600 to-emerald-500 hover:from-blue-700 hover:to-emerald-600 shadow-lg text-white"
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>
    </div>
  );
}