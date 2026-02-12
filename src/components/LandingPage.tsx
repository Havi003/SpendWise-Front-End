import { Button } from './ui/button';
import { Card } from './ui/card';
import { Logo } from './Logo';
import {
  Bell,
  TrendingUp,
  Shield,
  Sparkles,
  BarChart3,
  Target,
  ArrowRight,
} from 'lucide-react';

interface LandingPageProps {
  onLogin: () => void;
  onSignUp: () => void;
}

export function LandingPage({ onLogin, onSignUp }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onLogin}>
              Login
            </Button>
            <Button onClick={onSignUp}>Sign Up</Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-20 md:py-28">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-6">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-medium">Smart Financial Wellness Coach</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
            Take Control of Your{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Financial Wellness
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed">
            SpendWise is your personal spending coach that provides real-time insights,
            smart budgeting tools, and AI-powered wellness guidance to help you make
            better financial decisions every day.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button size="lg" onClick={onSignUp} className="gap-2">
              Get Started <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={onLogin}>
              Login
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need for Financial Wellness
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to help you understand your spending, build
            healthy habits, and achieve your financial goals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Real-Time Notifications</h3>
            <p className="text-gray-600">
              Get instant alerts for every transaction with animated notifications that
              slide from the top, keeping you always informed.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-purple-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Budget Tracking</h3>
            <p className="text-gray-600">
              Monitor your spending with our intuitive dashboard featuring traffic light
              health indicators and dynamic budget gauges.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-green-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI-Powered Insights</h3>
            <p className="text-gray-600">
              Receive personalized wellness coaching and actionable nudges powered by
              machine learning to improve your spending habits.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-orange-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <BarChart3 className="w-6 h-6 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Detailed Analytics</h3>
            <p className="text-gray-600">
              Visualize your spending patterns with comprehensive charts, filtering, and
              sorting capabilities for deeper insights.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-indigo-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Smart Categorization</h3>
            <p className="text-gray-600">
              ML-powered transaction categorization that learns from your preferences,
              with easy override options when needed.
            </p>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <div className="bg-pink-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
              <Shield className="w-6 h-6 text-pink-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">SMS Webhook Architecture</h3>
            <p className="text-gray-600">
              Simple setup with SMS forwarding—no account linking required. Secure and
              privacy-focused transaction tracking.
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <Card className="bg-gradient-to-r from-blue-600 to-purple-600 p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Transform Your Financial Life?
          </h2>
          <p className="text-lg mb-8 text-blue-50 max-w-2xl mx-auto">
            Join thousands of users who are taking control of their spending and building
            healthier financial habits with SpendWise.
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={onSignUp}
            className="gap-2 bg-white text-blue-600 hover:bg-blue-50"
          >
            Get Started Now <ArrowRight className="w-4 h-4" />
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="border-t bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-600">
          <Logo size="sm" />
          <p className="mt-4">© 2026 SpendWise. Your smart spending and wellness coach.</p>
        </div>
      </footer>
    </div>
  );
}
