'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate auth
    await new Promise(resolve => setTimeout(resolve, 1000));
    window.location.href = '/';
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
          <p className="text-muted-foreground">AI-Powered Job & Freelance Tracking</p>
        </div>

        {/* Login Card */}
        <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
          <h2 className="heading-lg mb-1">Sign In</h2>
          <p className="text-muted-foreground text-sm mb-6">Welcome back to your freelance command center</p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                required
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded" />
                <span>Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-primary hover:underline">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          <div className="my-6 flex items-center gap-3">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground">OR</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <div className="space-y-3">
            <Button variant="outline" className="w-full" onClick={() => alert('Google OAuth integration coming soon')}>
              <span className="mr-2">🔐</span>
              Sign in with Google
            </Button>
            <Button variant="outline" className="w-full" onClick={() => alert('GitHub OAuth integration coming soon')}>
              <span className="mr-2">💻</span>
              Sign in with GitHub
            </Button>
          </div>

          <p className="text-center text-sm mt-6 text-muted-foreground">
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="text-primary font-medium hover:underline">
              Sign up
            </Link>
          </p>
        </div>

        {/* Demo Credentials */}
        <div className="mt-6 bg-primary/5 border border-primary/20 rounded-lg p-4 text-sm">
          <p className="font-medium mb-2 text-foreground">Demo Login</p>
          <p className="text-muted-foreground">Email: <code className="bg-background px-2 py-1 rounded">demo@freelanceiq.com</code></p>
          <p className="text-muted-foreground">Password: <code className="bg-background px-2 py-1 rounded">demo123</code></p>
        </div>
      </div>
    </div>
  );
}
