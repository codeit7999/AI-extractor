# AI Extractor — Messy Text to Structured JSON (TypeScript)

An LLM-powered tool that turns a messy customer message into **validated, structured
JSON** (name, company, email, intent, urgency) — the kind of practical AI tooling that
powers lead routing, support triage, and CRM automation.

> Learning/demo project. Inspired by the kind of custom AI tools I build at Bot the Builders.

## What it demonstrates
- **Structured output** using the LLM's JSON mode
- **Validation** of the model's output before trusting it (shape + allowed values)
- An **eval harness** that scores extraction accuracy across sample inputs
- A clean, typed `Lead` contract in TypeScript

## Stack
TypeScript · OpenAI (`gpt-4o-mini`, JSON mode)

## Setup & run
1. `cp .env.example .env` and add your `OPENAI_API_KEY`
2. `npm install`
3. Extract from one message:
   `npm run extract -- "Hi, it's Sara from Bolt Plumbing, site is down, call sara@bolt.com ASAP"`
4. Run the eval over the sample set: `npm run eval`

## Files
| File | What it does |
|------|--------------|
| `src/extract.ts` | LLM extraction + output validation |
| `src/eval.ts` | Scores accuracy across `data/samples.json` |
| `data/samples.json` | Sample messages + expected results |

## Ideas to extend
- Add more fields (budget, location) and more eval cases
- Stream results into a Supabase table
- Wrap as an API endpoint or a Bot the Builders tool
