# Next.js OpenAI Chatbot

A modern, ChatGPT-style chat interface built with [Next.js](https://nextjs.org/), [AI SDK](https://ai-sdk.dev/docs), and [OpenAI](https://openai.com).

## Features

- Modern ChatGPT-style UI with welcome screen and example prompts
- Streaming AI responses with real-time updates
- Auto-expanding textarea input
- Message bubbles with avatar icons
- Smooth animations and transitions
- Full-screen responsive layout

## Running Locally

To run this project locally, follow these steps:

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd nextjs-openai-chatbot
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   - Copy `.env.local.example` to `.env.local`
     ```bash
     cp .env.local.example .env.local
     ```
   - Get your OpenAI API key from [OpenAI's dashboard](https://platform.openai.com/account/api-keys)
   - Add your API key to `.env.local`:
     ```
     OPENAI_API_KEY=your-openai-api-key-here
     ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## Deploy to Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com).

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/kunyoungp/nextjs-openai-simple-chat&env=OPENAI_API_KEY)

## Learn More

To learn more about OpenAI, Next.js, and the AI SDK take a look at the following resources:

- [AI SDK docs](https://ai-sdk.dev/docs)
- [Vercel AI Playground](https://ai-sdk.dev/playground)
- [OpenAI Documentation](https://platform.openai.com/docs) - learn about OpenAI features and API.
- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
