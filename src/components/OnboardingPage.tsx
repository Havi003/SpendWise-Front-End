import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Smartphone, CheckCircle2, Copy, Check, AlertCircle } from 'lucide-react';
import { me, getFormattedWebhookUrl } from '../services/api';

interface OnboardingPageProps {
  onComplete: () => void;
}

export function OnboardingPage({ onComplete }: OnboardingPageProps) {
  const [step, setStep] = useState(1);
  const [webhookCopied, setWebhookCopied] = useState(false);
  const [testMessageReceived, setTestMessageReceived] = useState(false);
  const [webhookUrl, setWebhookUrl] = useState<string>('Loading...');
  const [error, setError] = useState<string | null>(null);

  // Load real user data for the webhook
  useEffect(() => {
    const loadData = async () => {
      try {
        setError(null);
        const response = await me();
        
        // Data structure based on your Postman: response.data.body.smsWebhookId
        const userBody = response.data.body;
        
        if (userBody && userBody.smsWebhookId) {
          const fullUrl = getFormattedWebhookUrl(userBody.smsWebhookId);
          setWebhookUrl(fullUrl);
        } else {
          throw new Error("Webhook ID missing in user profile");
        }
      } catch (err: any) {
        console.error("Onboarding data fetch failed:", err);
        if (err.response?.status === 401) {
          setError('Please log in again to generate your unique link.');
        } else {
          setError('Could not connect to the server.');
        }
        setWebhookUrl('Connection Error');
      }
    };

    loadData();
  }, []);

  const handleCopyWebhook = () => {
    if (!webhookUrl.includes('Loading') && !error) {
      navigator.clipboard.writeText(webhookUrl);
      setWebhookCopied(true);
      setTimeout(() => setWebhookCopied(false), 2000);
    }
  };

  const handleSimulateTestMessage = () => {
    setTimeout(() => {
      setTestMessageReceived(true);
    }, 1500);
  };

  const progress = (step / 3) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 shadow-xl border-0">
        <div className="mb-8">
          <h1 className="text-center mb-2 font-bold text-2xl text-slate-800">Welcome to Your Wellness Coach</h1>
          <Progress value={progress} className="h-2" />
          <p className="text-center text-gray-600 mt-2 text-sm font-medium">Step {step} of 3</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3 text-red-700">
            <AlertCircle className="w-5 h-5" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {/* --- STEP 1: CONNECT PHONE --- */}
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="text-center mb-6">
              <Smartphone className="w-16 h-16 text-blue-600 mx-auto mb-4" />
              <h2 className="text-xl font-semibold mb-2">Connect Your Phone</h2>
              <p className="text-gray-600">
                Track your M-Pesa transactions automatically by forwarding SMS messages
              </p>
            </div>

            <Card className="p-6 bg-blue-50 border-blue-200">
              <div className="space-y-3 text-sm text-gray-700">
                <p className="font-semibold text-gray-900">How it works:</p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>Install an SMS forwarder app on your Android phone</li>
                  <li>Configure it to forward M-Pesa messages to our secure webhook</li>
                  <li>Your transactions appear instantly in the app</li>
                  <li>All data is encrypted and never shared</li>
                </ul>
              </div>
            </Card>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border border-green-200">
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <p className="font-semibold text-gray-900">Privacy First</p>
              </div>
              <p className="text-sm text-gray-600">
                We only process transaction data. Personal messages stay private on your device.
              </p>
            </div>

            <Button onClick={() => setStep(2)} className="w-full" size="lg">
              Continue to Setup
            </Button>
          </div>
        )}

        {/* --- STEP 2: SETUP INSTRUCTIONS --- */}
        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2 text-slate-800">Setup Your SMS Forwarder</h2>
              <p className="text-gray-600">Follow these simple steps to get started</p>
            </div>

            <div className="space-y-4">
              {/* Task 1: Install App */}
              <Card className="p-5 border-l-4 border-l-blue-500">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-semibold text-sm">1</div>
                  <div className="flex-1">
                    <p className="font-medium mb-1">Install SMS Forwarder App</p>
                    <p className="text-sm text-gray-600">Download "SMS Forwarder" from Google Play Store</p>
                  </div>
                </div>
              </Card>

              {/* Task 2: Copy URL (REAL DATA) */}
              <Card className="p-5 border-l-4 border-l-green-500">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-semibold text-sm">2</div>
                  <div className="flex-1">
                    <p className="font-medium mb-2">Copy Your Webhook URL</p>
                    <div className="bg-slate-100 p-3 rounded border border-slate-200 mb-2">
                      <p className="text-xs font-mono break-all text-slate-700">{webhookUrl}</p>
                    </div>
                    <Button
                      onClick={handleCopyWebhook}
                      variant="outline"
                      size="sm"
                      className="w-full"
                      disabled={!!error || webhookUrl.includes('Loading')}
                    >
                      {webhookCopied ? <><Check className="w-4 h-4 mr-2 text-green-600" /> Copied!</> : <><Copy className="w-4 h-4 mr-2" /> Copy Webhook URL</>}
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Task 3 & 4: Instructions */}
              <Card className="p-5 border-l-4 border-l-purple-500">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center font-semibold text-sm">3</div>
                  <div className="flex-1">
                    <p className="font-medium mb-1">Configure the Forwarder</p>
                    <ul className="text-sm text-gray-600 space-y-1 list-disc list-inside">
                      <li>Add a new rule for "M-PESA" sender</li>
                      <li>Paste your webhook URL in the target</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>

            <div className="flex gap-3 mt-6">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">Back</Button>
              <Button onClick={() => setStep(3)} className="flex-1" disabled={!!error}>I've Set It Up</Button>
            </div>
          </div>
        )}

        {/* --- STEP 3: SUCCESS STATE --- */}
        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold mb-2">Testing Connection</h2>
              <p className="text-gray-600">
                {testMessageReceived ? 'Connection successful!' : 'Waiting for a test transaction...'}
              </p>
            </div>

            {!testMessageReceived ? (
              <div className="space-y-4">
                <Card className="p-8 text-center border-2 border-dashed border-blue-300 bg-blue-50">
                  <div className="animate-pulse mb-4">
                    <Smartphone className="w-12 h-12 text-blue-600 mx-auto" />
                  </div>
                  <p className="text-gray-700 mb-2">Make a small M-Pesa transaction</p>
                  <p className="text-sm text-gray-500">We'll detect it automatically</p>
                </Card>
                <Button onClick={handleSimulateTestMessage} variant="outline" className="w-full">
                  Simulate Test Message (Demo)
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <Card className="p-8 text-center border-2 border-green-300 bg-green-50">
                  <CheckCircle2 className="w-16 h-16 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-green-900 mb-2">Connection Successful!</h3>
                  <div className="bg-white p-4 rounded-lg border border-green-200 text-left">
                    <p className="text-xs text-gray-500 mb-1">Transaction Detected:</p>
                    <p className="text-sm font-medium text-gray-900">RM84HJ6KLM Confirmed. Ksh50.00 processed.</p>
                  </div>
                </Card>
                <Button onClick={onComplete} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
                  Go to Dashboard
                </Button>
              </div>
            )}

            {!testMessageReceived && (
              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1">Back</Button>
                <Button variant="ghost" onClick={onComplete} className="flex-1">Skip for Now</Button>
              </div>
            )}
          </div>
        )}
      </Card>
    </div>
  );
}