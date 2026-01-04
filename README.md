<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1vIrQZxdEVm3nLYh4cNSe-zFveiOBrKzY

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies:
   `npm install`

2. Configure environment variables:
   ```bash
   cp .env.example .env.local
   # Edit .env.local and set your VITE_GEMINI_API_KEY
   ```

3. Run the app:
   `npm run dev`

## Environment Variables

- `VITE_GEMINI_API_KEY`: Your Google Gemini API key (optional)
  - Only needed if you want to use Gemini as a backup option
  - Get it from: https://makersuite.google.com/app/apikey
  - Note: The key must have the `VITE_` prefix to be accessible in the frontend

## Features

- 💬 AI-powered chat with traditional Chinese wisdom (powered by Dify)
- 🏆 Membership system with token-based usage
- 📅 Daily check-in for wellness tracking
- 👥 Referral system for community growth
- 💳 Integrated payment system (simulated)

## API Configuration

This app primarily uses **Dify** for AI conversations. Dify is configured with multiple LLM models and handles all the chat interactions. Gemini API is only used as a fallback option if needed.
# my-ai-app
# my-ceshi-ai-app
