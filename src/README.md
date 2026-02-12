# Smart Spending and Wellness Coach

A real-time financial wellness application that tracks M-Pesa transactions via SMS forwarding and provides AI-powered coaching insights.

## Architecture Overview

This application uses an SMS webhook architecture instead of traditional API account linking:

### Flow A: Gateway Connection (Setup)
1. **Connect My Phone** - User initiates SMS forwarding setup
2. **Setup Instructions** - Visual guide showing how to:
   - Install SMS Forwarder app on Android
   - Copy the unique webhook URL
   - Configure the forwarder to send M-Pesa SMS to webhook
   - Test the connection
3. **Success State** - Confirmation when test transaction is detected

### Flow B: Real-time Pulse (Core Loop)
- Push notifications slide from top when M-Pesa transactions occur
- Dashboard gauge updates in real-time (Healthy → Warning → Critical)
- Transactions appear immediately in Recent Activity list
- Budget health adjusts dynamically based on spending

### Flow C: Wellness Insight (The Coach)
- Click any transaction to view detailed breakdown
- AI analyzes patterns and provides contextual insights:
  - Cash withdrawal tracking and limits
  - Large transaction alerts
  - Category spending patterns
  - Personalized recommendations

## Key Features

- **SMS Webhook Integration** - Secure, privacy-first transaction capture
- **Real-time Notifications** - Animated push notifications for new transactions
- **Budget Health Tracking** - Traffic light system (🟢 🟡 🔴)
- **AI Coaching** - Context-aware financial wellness suggestions
- **Transaction Categorization** - ML-powered automatic categorization
- **Interactive Demo** - Simulate transactions to see the system in action

## Demo Mode

The application includes a demo helper that allows you to simulate incoming M-Pesa transactions. Click the "Simulate Transaction" button to:
- See push notifications in action
- Watch budget health update in real-time
- Explore transaction details and AI insights
- Experience the full user flow

## Privacy & Security

- Only M-Pesa transaction SMS messages are forwarded
- All other messages stay private on your device
- Data is encrypted in transit
- Unique webhook URL per user
- No PII or sensitive data collection

## Technology Stack

- React 18 with TypeScript
- Tailwind CSS v4
- Motion (Framer Motion) for animations
- Lucide React for icons
- Shadcn/ui component library
