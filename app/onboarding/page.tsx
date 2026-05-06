'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';

export default function OnboardingPage() {
  const [step, setStep] = useState(1);

  const handleComplete = () => {
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto p-8">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white">
              <Zap size={24} fill="currentColor" />
            </div>
            <h1 className="text-3xl font-display font-bold">Welcome to FreelanceIQ</h1>
          </div>
          <p className="text-center text-muted-foreground max-w-xl mx-auto">
            Let&apos;s set up your dashboard in 5 minutes. We&apos;ll configure your platforms and get your first opportunities loaded.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between mb-4">
            <span className="text-sm font-medium">Step {step} of 3</span>
            <span className="text-sm text-muted-foreground">{Math.round((step / 3) * 100)}% complete</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Step 1: Platform Connection */}
        {step === 1 && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h2 className="heading-xl mb-2">Connect Your Job Platforms</h2>
              <p className="text-muted-foreground">
                We&apos;ll import your opportunities from these platforms so you can start tracking immediately.
              </p>
            </div>

            <div className="space-y-4 mb-8">
              {[
                { name: 'Upwork', icon: '', description: 'Connect your Upwork account', active: true },
                { name: 'LinkedIn', icon: '', description: 'Sync LinkedIn job applications', active: true },
                { name: 'Fiverr', icon: '', description: 'Import Fiverr gigs', active: false },
                { name: 'Or paste a job URL', icon: '', description: 'Add any job posting directly', active: true },
              ].map(platform => (
                <div
                  key={platform.name}
                  className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                    platform.active
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-muted/30 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{platform.icon}</span>
                      <div>
                        <p className="font-medium">{platform.name}</p>
                        <p className="text-sm text-muted-foreground">{platform.description}</p>
                      </div>
                    </div>
                    {platform.active && (
                      <Button size="sm">
                        {platform.name === 'Or paste a job URL' ? 'Add URL' : 'Connect'}
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-8">
              <p className="text-sm font-medium mb-2">Pro Tip</p>
              <p className="text-sm text-muted-foreground">
                Connect at least one platform to populate your dashboard with real opportunities. You can always add more later in Settings.
              </p>
            </div>
          </div>
        )}

        {/* Step 2: Income Setup */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h2 className="heading-xl mb-2">Set Your Income Goal</h2>
              <p className="text-muted-foreground">
                This helps FreelanceIQ predict revenue gaps and recommend opportunities that match your target.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-3">Monthly Income Target</label>
                <div className="flex items-center gap-2">
                  <span className="text-lg font-medium">$</span>
                  <input
                    type="number"
                    placeholder="5000"
                    defaultValue="8000"
                    className="flex-1 px-4 py-3 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary text-lg"
                  />
                  <span className="text-muted-foreground">/month</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {['$3,000', '$5,000', '$10,000'].map(amount => (
                  <button
                    key={amount}
                    className="p-4 border-2 border-border rounded-lg hover:border-primary transition-colors text-center"
                  >
                    <p className="font-semibold">{amount}</p>
                    <p className="text-xs text-muted-foreground">Quick select</p>
                  </button>
                ))}
              </div>

              <div className="space-y-3">
                <label className="block text-sm font-medium">Preferred Engagement Types</label>
                <div className="space-y-2">
                  {['Long-term contracts (3+ months)', 'Project-based work', 'Hourly gigs'].map(type => (
                    <label key={type} className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <span className="text-sm">{type}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Preferences */}
        {step === 3 && (
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <h2 className="heading-xl mb-2">Personalize Your Experience</h2>
              <p className="text-muted-foreground">
                Choose how you want FreelanceIQ to help you succeed.
              </p>
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <label className="block text-sm font-medium mb-3">How often would you like insights?</label>
                <div className="space-y-2">
                  {[
                    { label: 'Daily', desc: 'Get insights every morning' },
                    { label: 'Weekly', desc: 'Insights on Mondays (recommended)' },
                    { label: 'Monthly', desc: 'Monthly digest' },
                  ].map(option => (
                    <label key={option.label} className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg hover:border-primary transition-colors">
                      <input type="radio" name="frequency" defaultChecked={option.label === 'Weekly'} />
                      <div>
                        <p className="font-medium text-sm">{option.label}</p>
                        <p className="text-xs text-muted-foreground">{option.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-3">Enable these features</label>
                <div className="space-y-2">
                  {[
                    { label: 'Interview prep briefs', desc: 'Auto-generate interview guides when you advance' },
                    { label: 'Earnings forecasting', desc: 'Predict income trends and gaps' },
                    { label: 'Market intelligence', desc: 'Get skill demand alerts for your market' },
                  ].map(feature => (
                    <label key={feature.label} className="flex items-center gap-3 cursor-pointer p-3 border border-border rounded-lg">
                      <input type="checkbox" className="rounded" defaultChecked />
                      <div>
                        <p className="font-medium text-sm">{feature.label}</p>
                        <p className="text-xs text-muted-foreground">{feature.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-success/5 border border-success/20 rounded-lg p-4 mb-8">
              <p className="text-sm font-medium mb-2">✓ You&apos;re all set!</p>
              <p className="text-sm text-muted-foreground">
                Your dashboard is ready. Click &apos;Complete Onboarding&apos; below to see your first opportunities.
              </p>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-12 max-w-2xl mx-auto">
          <Button
            variant="outline"
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
          >
            Back
          </Button>
          <Button
            onClick={() => step === 3 ? handleComplete() : setStep(step + 1)}
            size="lg"
          >
            {step === 3 ? 'Complete Onboarding' : 'Continue'}
          </Button>
        </div>

        {/* Skip Option */}
        <div className="text-center mt-6">
          <button
            onClick={handleComplete}
            className="text-sm text-muted-foreground hover:text-foreground underline"
          >
            Skip setup and go to dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
