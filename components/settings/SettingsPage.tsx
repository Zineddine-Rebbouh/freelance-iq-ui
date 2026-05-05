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
  { name: 'Upwork', icon: '💼', connected: true, lastSync: '2 hours ago' },
  { name: 'LinkedIn', icon: '🔗', connected: true, lastSync: '1 day ago' },
  { name: 'Fiverr', icon: '⭐', connected: false },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState<'profile' | 'platforms' | 'preferences' | 'billing'>('profile');
  const [notifications, setNotifications] = useState({
    newOpportunities: true,
    interviews: true,
    earnings: true,
    marketUpdates: true,
  });

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="display-xl font-display">Settings</h1>
        <p className="body-md text-muted-foreground mt-1">Manage your account, preferences, and integrations</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        {['profile', 'platforms', 'preferences', 'billing'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab as typeof activeTab)}
            className={`px-4 py-3 font-medium border-b-2 transition-colors ${
              activeTab === tab ? 'border-primary text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
            }`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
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
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-2xl">👤</div>
                <div>
                  <p className="font-medium">Alex Chen</p>
                  <p className="text-sm text-muted-foreground">Frontend Developer • React Specialist</p>
                  <Button size="sm" variant="outline" className="mt-2">Change Avatar</Button>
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
                  <Button size="sm" variant="outline">Update</Button>
                  <Button size="sm" variant="outline" className="text-danger">Remove</Button>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">This is your master CV. The AI Studio will tailor copies for each opportunity.</p>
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
              <Button className="w-full">Save Target</Button>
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
                        <Button size="sm" variant="outline">Disconnect</Button>
                      </>
                    ) : (
                      <Button size="sm">Connect</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Notification Preferences */}
      {activeTab === 'preferences' && (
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
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="heading-md mb-4">AI Model Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Interview Question Difficulty</label>
                <select className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Medium</option>
                  <option>Easy</option>
                  <option>Hard</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">AI Tone Preference</label>
                <select className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Professional & Formal</option>
                  <option>Conversational</option>
                  <option>Friendly</option>
                </select>
              </div>
              <Button className="w-full">Save Preferences</Button>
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
                  <li>✓ AI CV & proposal tailoring</li>
                  <li>✓ Interview preparation</li>
                  <li>✓ Market intelligence feed</li>
                </ul>
              </div>
              <Button variant="outline" className="w-full">View All Plans</Button>
              <Button variant="outline" className="w-full">Manage Billing</Button>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="heading-md mb-4">Payment Method</h2>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">💳</span>
                  <div>
                    <p className="font-medium">Visa ending in 4242</p>
                    <p className="text-sm text-muted-foreground">Expires 12/26</p>
                  </div>
                </div>
                <Button size="sm" variant="outline">Edit</Button>
              </div>
              <Button variant="outline" className="w-full">Add Payment Method</Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
