'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

interface ConnectedPlatform {
  name: string;
  icon: string;
  connected: boolean;
  lastSync?: string;
}

const platforms: ConnectedPlatform[] = [
  { name: 'Upwork', icon: '', connected: true, lastSync: '2 hours ago' },
  { name: 'LinkedIn', icon: '', connected: true, lastSync: '1 day ago' },
  { name: 'Fiverr', icon: '', connected: false },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'platforms' | 'notifications' | 'model-settings' | 'billing' | 'security' | 'integrations'>('profile');
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [platformsState, setPlatformsState] = useState(platforms);
  const [notifications, setNotifications] = useState({
    newOpportunities: true,
    interviews: true,
    earnings: true,
    marketUpdates: true,
    platformUpdates: true,
    clientMessages: true,
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const handleSave = () => {
    setSaveSuccess(true);
    showToast('Settings saved successfully');
    setTimeout(() => setSaveSuccess(false), 2000);
  };

  const tabs = ['profile', 'platforms', 'notifications', 'model-settings', 'billing', 'security', 'integrations'] as const;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="display-xl text-foreground">Settings</h1>
        <p className="text-muted-foreground mt-1">Manage your account, preferences, and integrations</p>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 bg-foreground text-background px-4 py-3 rounded-lg text-sm font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2 duration-200">
          {toast}
        </div>
      )}

      {/* Success Message */}
      {saveSuccess && (
        <div className="p-4 bg-success/10 border border-success/20 rounded-lg text-sm text-success font-medium">
          ✓ Settings saved successfully
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors whitespace-nowrap ${
              activeTab === tab ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </button>
        ))}
      </div>

      {/* Profile Settings */}
      {activeTab === 'profile' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="heading-md mb-4">Profile Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-xs font-bold text-primary">USER</div>
                <div>
                  <p className="font-medium">Alex Chen</p>
                  <p className="text-sm text-muted-foreground">Frontend Developer • React Specialist</p>
                  <Button size="sm" variant="outline" className="mt-2" onClick={() => showToast('Avatar upload dialog would open here')}>Change Avatar</Button>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="heading-md mb-4">Master CV</h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex justify-between items-center">
                <div>
                  <p className="font-medium">alex-chen-cv.pdf</p>
                  <p className="text-sm text-muted-foreground">Uploaded 2 weeks ago</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" onClick={() => showToast('CV upload dialog would open')}>Update</Button>
                  <Button size="sm" variant="outline" className="text-danger" onClick={() => showToast('CV removed')}>Remove</Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">This is your master CV. The Pro Studio will tailor copies for each opportunity.</p>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="heading-md mb-4">Income Target</h2>
            <div className="space-y-4">
              <input
                type="number"
                placeholder="Monthly income goal ($)"
                className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                defaultValue="8000"
              />
              <Button className="w-full" onClick={handleSave}>Save Target</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Platform Connections */}
      {activeTab === 'platforms' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="heading-md mb-4">Connected Platforms</h2>
            <p className="text-sm text-muted-foreground mb-6">Connect job platforms to import opportunities automatically</p>
            <div className="space-y-3">
              {platforms.map((platform) => (
                <div key={platform.name} className="border border-border rounded-lg p-4 flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{platform.icon}</span>
                    <div>
                      <p className="font-medium">{platform.name}</p>
                      {platform.connected && platform.lastSync && (
                        <p className="text-sm text-muted-foreground">Synced {platform.lastSync}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {platform.connected ? (
                      <>
                        <Badge className="bg-success/10 text-success">Connected</Badge>
                        <Button size="sm" variant="outline" onClick={() => {
                          setPlatformsState(prev => prev.map(p => p.name === platform.name ? { ...p, connected: false } : p));
                          showToast(`${platform.name} disconnected`);
                        }}>Disconnect</Button>
                      </>
                    ) : (
                      <Button size="sm" onClick={() => {
                        setPlatformsState(prev => prev.map(p => p.name === platform.name ? { ...p, connected: true, lastSync: 'Just now' } : p));
                        showToast(`${platform.name} connected successfully!`);
                      }}>Connect</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Notification Preferences */}
      {activeTab === 'notifications' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="heading-md mb-4">Notifications</h2>
            <div className="space-y-4">
              {Object.entries(notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm text-muted-foreground">Get notified about new {key.split(/(?=[A-Z])/).join(' ').toLowerCase()}</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={() => setNotifications({ ...notifications, [key]: !value })}
                    className="w-5 h-5 cursor-pointer"
                  />
                </div>
              ))}
              <Button className="w-full" onClick={handleSave}>Save Preferences</Button>
            </div>
          </Card>
        </div>
      )}

      {/* AI Settings */}
      {activeTab === 'ai-settings' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">Model Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Interview Question Difficulty</label>
                <select className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input">
                  <option>Medium</option>
                  <option>Easy</option>
                  <option>Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Tone Preference</label>
                <select className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input">
                  <option>Professional & Formal</option>
                  <option>Conversational</option>
                  <option>Friendly</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Proposal Template Style</label>
                <select className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input">
                  <option>Detailed</option>
                  <option>Concise</option>
                  <option>Technical</option>
                </select>
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleSave}>Save Preferences</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Billing */}
      {activeTab === 'billing' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="heading-md mb-4">Current Plan</h2>
            <div className="space-y-4">
              <div className="border border-primary/20 rounded-lg p-4 bg-primary/5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-lg font-semibold">Professional Plan</p>
                    <p className="text-sm text-muted-foreground">$29/month • Renews on June 5, 2026</p>
                  </div>
                  <Badge>Active</Badge>
                </div>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>✓ Unlimited applications tracking</li>
                  <li>✓ CV & proposal tailoring</li>
                  <li>✓ Interview preparation</li>
                  <li>✓ Market intelligence feed</li>
                </ul>
              </div>
              <Button variant="outline" className="w-full" onClick={() => showToast('Pricing plans would open in a new tab')}>View All Plans</Button>
              <Button variant="outline" className="w-full" onClick={() => showToast('Billing management would open')}>Manage Billing</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="heading-md mb-4">Payment Method</h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-muted rounded flex items-center justify-center text-xs">VISA</div>
                  <div>
                    <p className="font-medium">Visa ending in 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/26</p>
                  </div>
                </div>
                <Button size="sm" variant="outline" onClick={() => showToast('Payment method editor would open')}>Edit</Button>
              </div>
              <Button variant="outline" className="w-full" onClick={() => showToast('Add payment method form would appear')}>Add Payment Method</Button>
            </div>
          </Card>
        </div>
      )}

      {/* Security */}
      {activeTab === 'security' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">Password & Security</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Current Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-border rounded-lg bg-input" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">New Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-border rounded-lg bg-input" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Confirm Password</label>
                <input type="password" placeholder="••••••••" className="w-full px-3 py-2 border border-border rounded-lg bg-input" />
              </div>
              <Button className="w-full bg-primary hover:bg-primary/90" onClick={handleSave}>Update Password</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">Two-Factor Authentication</h2>
            <p className="text-sm text-muted-foreground mb-4">Add an extra layer of security to your account</p>
            <Button variant="outline" className="w-full" onClick={() => showToast('2FA setup wizard would open')}>Enable 2FA</Button>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">Active Sessions</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-sm">Chrome on Windows</p>
                  <p className="text-xs text-muted-foreground">Last active: 5 minutes ago</p>
                </div>
                <Badge variant="secondary">Current</Badge>
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div>
                  <p className="font-medium text-sm">Safari on iPhone</p>
                  <p className="text-xs text-muted-foreground">Last active: 2 hours ago</p>
                </div>
                <Button size="sm" variant="outline" className="text-danger" onClick={() => showToast('Signed out of session')}>Sign out</Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Integrations */}
      {activeTab === 'integrations' && (
        <div className="space-y-6">
          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">Third-Party Integrations</h2>
            <p className="text-sm text-muted-foreground mb-6">Connect external tools to enhance your workflow</p>
            <div className="space-y-3">
              {[
                { name: 'Slack', connected: true, icon: '', description: 'Get notifications in Slack' },
                { name: 'Google Calendar', connected: false, icon: '', description: 'Sync your calendar events' },
                { name: 'Stripe', connected: true, icon: '', description: 'Track invoice payments' },
                { name: 'Zapier', connected: false, icon: '', description: 'Automate workflows' },
              ].map(integration => (
                <div key={integration.name} className="flex items-center justify-between p-4 border border-border rounded-lg">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{integration.icon}</span>
                    <div>
                      <p className="font-medium">{integration.name}</p>
                      <p className="text-sm text-muted-foreground">{integration.description}</p>
                    </div>
                  </div>
                  {integration.connected ? (
                    <Button size="sm" variant="outline" className="text-danger" onClick={() => showToast(`${integration.name} disconnected`)}>Disconnect</Button>
                  ) : (
                    <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={() => showToast(`${integration.name} connected`)}>Connect</Button>
                  )}
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-xl font-bold mb-4 text-foreground">API Keys</h2>
            <p className="text-sm text-muted-foreground mb-4">Manage API keys for programmatic access</p>
            <Button variant="outline" className="w-full" onClick={() => {
                const key = 'fiq_' + Math.random().toString(36).substring(2, 15);
                showToast(`API Key generated: ${key}`);
              }}>Generate New Key</Button>
          </Card>
        </div>
      )}
    </div>
  );
}
