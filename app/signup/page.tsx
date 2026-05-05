'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Eye, EyeOff, Check, X, Upload } from 'lucide-react';

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [verificationCode, setVerificationCode] = useState(['', '', '', '', '', '']);
  const [verificationSent, setVerificationSent] = useState(false);
  const [verificationAttempt, setVerificationAttempt] = useState(0);
  const [resendCountdown, setResendCountdown] = useState(0);
  const [isVerified, setIsVerified] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
    targetIncome: '',
    platforms: [] as string[],
    cvFile: null as File | null,
  });

  const validateEmail = (email: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password: string) => {
    return (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[!@#$%^&*]/.test(password)
    );
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (!['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.type)) {
        setErrors(prev => ({ ...prev, cvFile: 'Only PDF, DOC, DOCX files allowed' }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, cvFile: 'File size must be less than 5MB' }));
        return;
      }
      setUploadedFile(file);
      setFormData(prev => ({ ...prev, cvFile: file }));
      setErrors(prev => ({ ...prev, cvFile: '' }));
    }
  };

  const togglePlatform = (platform: string) => {
    setFormData(prev => ({
      ...prev,
      platforms: prev.platforms.includes(platform)
        ? prev.platforms.filter(p => p !== platform)
        : [...prev.platforms, platform]
    }));
  };

  const validateStep = () => {
    const newErrors: Record<string, string> = {};

    switch (step) {
      case 1:
        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) newErrors.email = 'Email is required';
        else if (!validateEmail(formData.email)) newErrors.email = 'Invalid email format';
        if (!formData.password) newErrors.password = 'Password is required';
        else if (!validatePassword(formData.password)) newErrors.password = 'Password must be 8+ chars with uppercase, number, special character';
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
        break;
      case 2:
        if (!formData.role) newErrors.role = 'Please select your role';
        if (!formData.targetIncome) newErrors.targetIncome = 'Target income is required';
        break;
      case 3:
        if (formData.platforms.length === 0) newErrors.platforms = 'Select at least one platform';
        break;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const verifyEmailCode = () => {
    const code = verificationCode.join('');
    if (code.length !== 6) {
      setErrors({ verificationCode: 'Please enter all 6 digits' });
      return;
    }
    // Simulate verification - any code that starts with 1 passes
    if (code === '123456' || code[0] === '1') {
      setIsVerified(true);
      setVerificationAttempt(0);
    } else {
      setVerificationAttempt(prev => prev + 1);
      if (verificationAttempt >= 2) {
        setErrors({ verificationCode: 'Too many failed attempts. Please resend code.' });
      } else {
        setErrors({ verificationCode: 'Invalid code. Try again.' });
      }
      setVerificationCode(['', '', '', '', '', '']);
    }
  };

  const handleResendCode = () => {
    console.log('[v0] Resending verification code to', formData.email);
    setVerificationSent(true);
    setResendCountdown(30);
    setVerificationAttempt(0);
    const interval = setInterval(() => {
      setResendCountdown(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleNext = () => {
    if (step === 4) {
      if (isVerified) {
        window.location.href = '/onboarding';
      } else {
        verifyEmailCode();
      }
    } else if (validateStep()) {
      if (step < 4) {
        if (step === 3) {
          setVerificationSent(true);
          setResendCountdown(30);
        }
        setStep(step + 1);
      }
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      setErrors({});
    }
  };

  const passwordStrength = () => {
    let strength = 0;
    if (formData.password.length >= 8) strength++;
    if (/[A-Z]/.test(formData.password)) strength++;
    if (/[0-9]/.test(formData.password)) strength++;
    if (/[!@#$%^&*]/.test(formData.password)) strength++;
    return strength;
  };

  const platforms = [
    { id: 'upwork', name: 'Upwork', icon: '⚡', color: 'from-green-400 to-green-600' },
    { id: 'linkedin', name: 'LinkedIn', icon: '💼', color: 'from-blue-400 to-blue-600' },
    { id: 'fiverr', name: 'Fiverr', icon: '✨', color: 'from-purple-400 to-purple-600' },
    { id: 'direct', name: 'Direct Clients', icon: '🤝', color: 'from-orange-400 to-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background flex items-center justify-center p-4">
      <div className="w-full max-w-xl">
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

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-3">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex flex-col items-center flex-1">
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold text-sm transition-all ${
                    i <= step
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {i}
                </div>
                <p className="text-xs mt-1 text-muted-foreground">
                  {['Account', 'Profile', 'Platforms', 'Verify'][i - 1]}
                </p>
              </div>
            ))}
          </div>
          <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${(step / 4) * 100}%` }}
            />
          </div>
        </div>

        {/* Card */}
        <div className="bg-card border border-border rounded-xl p-8 shadow-sm">
          {/* Step 1: Account Info */}
          {step === 1 && (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-1">Create Your Account</h2>
              <p className="text-muted-foreground text-sm mb-6">Let's start with your basics</p>

              <div className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Alex Chen"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
                  />
                  {errors.name && <p className="text-xs text-danger mt-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
                  />
                  {errors.email && <p className="text-xs text-danger mt-1">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-medium mb-2">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      name="password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="••••••••"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Password Requirements */}
                  {formData.password && (
                    <div className="mt-3 p-3 rounded-lg bg-muted/30 space-y-2">
                      <p className="text-xs font-medium text-foreground">Password Requirements:</p>
                      <div className="grid grid-cols-2 gap-2">
                        <div className={`flex items-center gap-2 text-xs ${formData.password.length >= 8 ? 'text-success' : 'text-muted-foreground'}`}>
                          {formData.password.length >= 8 ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          8+ characters
                        </div>
                        <div className={`flex items-center gap-2 text-xs ${/[A-Z]/.test(formData.password) ? 'text-success' : 'text-muted-foreground'}`}>
                          {/[A-Z]/.test(formData.password) ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          Uppercase letter
                        </div>
                        <div className={`flex items-center gap-2 text-xs ${/[0-9]/.test(formData.password) ? 'text-success' : 'text-muted-foreground'}`}>
                          {/[0-9]/.test(formData.password) ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          Number
                        </div>
                        <div className={`flex items-center gap-2 text-xs ${/[!@#$%^&*]/.test(formData.password) ? 'text-success' : 'text-muted-foreground'}`}>
                          {/[!@#$%^&*]/.test(formData.password) ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
                          Special char
                        </div>
                      </div>
                      {/* Strength Indicator */}
                      <div className="mt-2">
                        <div className="flex gap-1 h-1 rounded-full overflow-hidden bg-muted">
                          {[...Array(4)].map((_, i) => (
                            <div
                              key={i}
                              className={`flex-1 ${i < passwordStrength() ? 'bg-primary' : 'bg-muted'}`}
                            />
                          ))}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          Strength: {['Weak', 'Fair', 'Good', 'Strong'][passwordStrength() - 1] || 'Very Weak'}
                        </p>
                      </div>
                    </div>
                  )}
                  {errors.password && <p className="text-xs text-danger mt-1">{errors.password}</p>}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-medium mb-2">Confirm Password</label>
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="••••••••"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
                  />
                  {errors.confirmPassword && <p className="text-xs text-danger mt-1">{errors.confirmPassword}</p>}
                </div>
              </div>

              {/* Already have account */}
              <p className="text-sm text-muted-foreground mt-6 text-center">
                Already have an account?{' '}
                <Link href="/login" className="text-primary hover:underline font-medium">
                  Log in
                </Link>
              </p>
            </>
          )}

          {/* Step 2: Professional Profile */}
          {step === 2 && (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-1">Professional Profile</h2>
              <p className="text-muted-foreground text-sm mb-6">Tell us about your background</p>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">What's your current role?</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
                  >
                    <option value="">Select your role...</option>
                    <option value="developer">Software Developer</option>
                    <option value="designer">Designer</option>
                    <option value="writer">Writer/Copywriter</option>
                    <option value="marketer">Digital Marketer</option>
                    <option value="consultant">Consultant</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.role && <p className="text-xs text-danger mt-1">{errors.role}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Monthly Income Target</label>
                  <input
                    type="number"
                    name="targetIncome"
                    value={formData.targetIncome}
                    onChange={handleInputChange}
                    placeholder="e.g., 5000"
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
                  />
                  {errors.targetIncome && <p className="text-xs text-danger mt-1">{errors.targetIncome}</p>}
                  <p className="text-xs text-muted-foreground mt-1">We'll use this to create your earnings targets</p>
                </div>
              </div>
            </>
          )}

          {/* Step 3: Platform Selection */}
          {step === 3 && (
            <>
              <h2 className="text-2xl font-bold text-foreground mb-1">Connect Your Platforms</h2>
              <p className="text-muted-foreground text-sm mb-6">Where do you find your freelance opportunities?</p>

              <div className="space-y-3">
                {platforms.map(platform => (
                  <label key={platform.id} className="flex items-start gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-muted/30 transition-colors">
                    <input
                      type="checkbox"
                      checked={formData.platforms.includes(platform.id)}
                      onChange={() => togglePlatform(platform.id)}
                      className="mt-1 w-4 h-4 rounded border-border text-primary focus:ring-primary"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-foreground">{platform.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {platform.id === 'upwork' && 'Imports new jobs every 2 hours. Syncs proposals and messages.'}
                        {platform.id === 'linkedin' && 'Tracks open positions and recruiter messages.'}
                        {platform.id === 'fiverr' && 'Monitors gig offers and buyer requests.'}
                        {platform.id === 'direct' && 'Add and track direct client opportunities manually.'}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
              {errors.platforms && <p className="text-xs text-danger mt-4">{errors.platforms}</p>}

              <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm text-foreground">
                  <span className="font-semibold">OAuth Authorization:</span> You'll securely connect your accounts next. We never store passwords.
                </p>
              </div>
            </>
          )}

          {/* Step 4: Email Verification */}
          {step === 4 && (
            <>
              {!isVerified ? (
                <>
                  <h2 className="text-2xl font-bold text-foreground mb-1">Verify Your Email</h2>
                  <p className="text-muted-foreground text-sm mb-6">We've sent a verification code to {formData.email}</p>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-3">Enter 6-digit verification code</label>
                      <div className="flex gap-2 justify-between">
                        {verificationCode.map((code, idx) => (
                          <input
                            key={idx}
                            type="text"
                            maxLength={1}
                            inputMode="numeric"
                            value={code}
                            onChange={(e) => {
                              const val = e.target.value;
                              if (/^\d*$/.test(val)) {
                                const newCode = [...verificationCode];
                                newCode[idx] = val;
                                setVerificationCode(newCode);
                                if (val && idx < 5) {
                                  const inputs = document.querySelectorAll('input[inputMode="numeric"]');
                                  if (inputs[idx + 1]) (inputs[idx + 1] as HTMLInputElement).focus();
                                }
                              }
                            }}
                            placeholder="0"
                            className="w-12 h-12 text-center text-lg font-semibold border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary bg-input"
                          />
                        ))}
                      </div>
                      {errors.verificationCode && <p className="text-xs text-danger mt-2">{errors.verificationCode}</p>}
                    </div>

                    <div className="text-center pt-2">
                      <p className="text-sm text-muted-foreground">
                        Didn't receive code?{' '}
                        <button
                          type="button"
                          onClick={handleResendCode}
                          disabled={resendCountdown > 0}
                          className={`font-medium ${resendCountdown > 0 ? 'text-muted-foreground cursor-not-allowed' : 'text-primary hover:underline'}`}
                        >
                          {resendCountdown > 0 ? `Resend in ${resendCountdown}s` : 'Resend code'}
                        </button>
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-primary/5 rounded-lg border border-primary/20">
                    <p className="text-xs text-foreground">
                      Demo: Enter <span className="font-mono font-semibold">123456</span> or any code starting with 1 to verify
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="text-center">
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
                        <Check className="w-8 h-8 text-success" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Email Verified!</h2>
                    <p className="text-muted-foreground text-sm mb-6">Your account is ready to use. Let's complete your setup.</p>
                  </div>
                </>
              )}
            </>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-8">
            {step > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                Back
              </Button>
            )}
            <Button onClick={handleNext} className={`${step === 1 ? 'w-full' : 'flex-1'} bg-primary hover:bg-primary/90`}>
              {step === 4 ? 'Complete Setup' : 'Next'}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
