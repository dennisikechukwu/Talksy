# Talksy

A friendly chatbot. Talksy keeps the conversation in the browser and sends it to an open-source LLM through a small Next.js API route.

**Live:** https://talksy-azure-one.vercel.app

## How it works

- `src/app/page.tsx` is the chat interface
- `src/app/api/chat/route.ts` forwards the conversation to the Hugging Face inference router (Qwen3 Next 80B Instruct) and returns the reply

## Tech stack

Next.js · React · TypeScript · Tailwind CSS · Hugging Face inference

## Run locally

Add `HF_TOKEN` to `.env.local`, then:

```bash
npm install
npm run dev
```
