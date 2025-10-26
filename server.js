import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/ai-debug", async (req, res) => {
  const { code } = req.body;

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an expert code debugging agent. Return JSON only." },
        {
          role: "user",
          content: `
Analyze and fix this JavaScript/Python code:
${code}
Return JSON:
{ "summary": "", "fixed_code": "" }`
        }
      ]
    })
  });

  const json = await response.json();
  let result = json.choices[0].message.content;

  try { result = JSON.parse(result); } catch {}

  res.json(result);
});

app.listen(3000, () => console.log("✅ AI Agent running on http://localhost:3000"));
