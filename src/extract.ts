// Extract structured contact/intent data from a messy message using the LLM's
// JSON mode, then validate the shape before trusting it.
import OpenAI from "openai";
import "dotenv/config";

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY! });

export type Lead = {
  name: string | null;
  company: string | null;
  email: string | null;
  intent: "sales" | "support" | "billing" | "other";
  urgency: "low" | "medium" | "high";
};

const SYSTEM = `You extract structured lead data from a customer message.
Return ONLY JSON with exactly these keys:
- name (string or null)
- company (string or null)
- email (string or null)
- intent (one of: sales, support, billing, other)
- urgency (one of: low, medium, high)`;

function isValid(o: any): o is Lead {
  return o &&
    ["sales", "support", "billing", "other"].includes(o.intent) &&
    ["low", "medium", "high"].includes(o.urgency) &&
    ("name" in o) && ("company" in o) && ("email" in o);
}

export async function extract(text: string): Promise<Lead> {
  const res = await openai.chat.completions.create({
    model: "gpt-4o-mini",
    temperature: 0,
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: SYSTEM },
      { role: "user", content: text },
    ],
  });
  const parsed = JSON.parse(res.choices[0].message.content || "{}");
  if (!isValid(parsed)) throw new Error("LLM returned an invalid shape: " + JSON.stringify(parsed));
  return parsed;
}

const text = process.argv.slice(2).join(" ");
if (text) extract(text).then((r) => console.log(JSON.stringify(r, null, 2)));
