const axios = require("axios");

const generateFeedback = async (answer) => {
  try {
    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "openai/gpt-oss-120b:fastest",
        messages: [
          {
            role: "system",
            content: "You are a professional technical interview evaluator."
          },
          {
            role: "user",
            content: `
Evaluate the following interview answer.

Return ONLY valid JSON. Do not include explanations outside JSON.

Format:
{
  "rating": number,
  "strengths": "string",
  "weaknesses": "string",
  "suggestions": "string"
}

Answer:
${answer}
            `
          }
        ],
        temperature: 0.3
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    const content = response.data.choices[0].message.content.trim();

    // Try to safely parse JSON
    try {
      return JSON.parse(content);
    } catch (parseError) {
      console.log("JSON Parse Failed, returning fallback.");
      return {
        rating: 0,
        strengths: content,
        weaknesses: "",
        suggestions: ""
      };
    }

  } catch (error) {
    console.error("AI Error:", error.response?.data || error.message);

    return {
      rating: 0,
      strengths: "AI feedback unavailable.",
      weaknesses: "",
      suggestions: ""
    };
  }
};

module.exports = { generateFeedback };