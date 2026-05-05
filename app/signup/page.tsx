'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
    targetRole: '',
    platforms: [] as string[],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const togglePlatform = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const handleSubmit = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      window.location.href = '/onboarding';
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
              FQ
            </div>
            <h1 className="text-2xl font-display font-bold">FreelanceIQ</h1>
          </div>
          <p className="text-muted-foreground">Create your freelance command center</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4].map(i => (
            <div
              key={i}
              className={`flex items-center justify-center w-10 h-10 rounded-full font-medium text-sm ${
                i <= step
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              }`}
            >
              {i}
            </div>
          ))}
        </div>

        {/* Signup Card */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
          {/* Step 1: Account Info */}
          {step === 1 && (
            <>
              <h2 className="heading-lg mb-1">Create Your Account</h2>
              <p className="text-muted-foreground text-sm mb-6">Let&apos;s start with your basics</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Alex Chen"
                    className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div className="text-xs text-muted-foreground">
                  ✓ At least 8 characters • ✓ Mix of letters and numbers
                </div>
              </div>
            </>
          )}

          {/* Step 2: Professional Info */}
          {step === 2 && (
            <>
              <h2 className="heading-lg mb-1">Your Professional Profile</h2>
              <p className="text-muted-foreground text-sm mb-6">Help us understand your expertise</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Current Role/Title</label>
                  <input
                    type="text"
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    placeholder="e.g., Frontend Developer, Full-Stack Engineer"
                    className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Target Role (Optional)</label>
                  <input
                    type="text"
                    name="targetRole"
                    value={formData.targetRole}
                    onChange={handleInputChange}
                    placeholder="e.g., Senior Engineer, Tech Lead"
                    className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                <div>
                  <p className="text-sm font-medium mb-3">Main Platforms (Select all that apply)</p>
                  <div className="space-y-2">
                    {['Upwork', 'LinkedIn', 'Fiverr', 'Direct Clients'].map(platform => (
                      <label key={platform} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.platforms.includes(platform)}
                          onChange={() => togglePlatform(platform)}
                          className="rounded"
                        />
                        <span className="text-sm">{platform}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Step 3: Skills */}
          {step === 3 && (
            <>
              <h2 className="heading-lg mb-1">Your Core Skills</h2>
              <p className="text-muted-foreground text-sm mb-6">We&apos;ll use this to match you with opportunities</p>

              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">You can upload your CV in the next step to auto-fill skills</p>
                <div className="border border-border rounded-lg p-4 text-center">
                  <p className="text-sm mb-2">📄 Have a CV ready?</p>
                  <p className="text-xs text-muted-foreground mb-3">Upload it next to auto-extract your skills and experience</p>
                </div>
                <div className="space-y-2">
                  {['React', 'TypeScript', 'Node.js', 'AWS', 'GraphQL'].map(skill => (
                    <div key={skill} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs inline-block mr-2">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Step 4: CV Upload */}
          {step === 4 && (
            <>
              <h2 className="heading-lg mb-1">Master CV Upload</h2>
              <p className="text-muted-foreground text-sm mb-6">Your CV will be parsed and used for AI tailoring</p>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
                  <p className="text-2xl mb-2">📤</p>
                  <p className="font-medium">Drag & drop your CV here</p>
                  <p className="text-xs text-muted-foreground">or click to browse (PDF, DOCX)</p>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 text-sm">
                  <p className="font-medium text-foreground mb-2">✓ CV Parsing includes:</p>
                  <ul className="text-muted-foreground space-y-1 text-xs">
                    <li>• Automatic skill extraction</li>
                    <li>• Work experience parsing</li>
                    <li>• Achievement identification</li>
                  </ul>
                </div>

                <label className="flex items-center gap-2 cursor-pointer text-sm">
                  <input type="checkbox" className="rounded" defaultChecked />
                  <span>Skip for now and upload later</span>
                </label>
              </div>
            </>
          )}

          {/* Form Actions */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setStep(step - 1)}
              >
                Back
              </Button>
            )}
            <Button
              className="flex-1"
              onClick={handleSubmit}
            >
              {step === 4 ? 'Complete Setup' : 'Continue'}
            </Button>
          </div>

          <p className="text-center text-sm mt-6 text-muted-foreground">
            Already have an account?{' '}
            <Link href="/login" className="text-primary font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
