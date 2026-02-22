const Interview = require("../models/Interview");
const { generateFeedback } = require("../services/aiService");
const axios = require("axios");

const createInterview = async (req, res) => {
  try {
    const { role, question, answer } = req.body;

    const aiResponse = await generateFeedback(answer);

    const interview = new Interview({
      user: req.user._id,
      role,
      question,
      answer,
      rating: aiResponse.rating,
      strengths: aiResponse.strengths,
      weaknesses: aiResponse.weaknesses,
      suggestions: aiResponse.suggestions,
    });

    await interview.save();

    res.status(201).json(interview);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyInterviews = async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user._id })
      .sort({ createdAt: -1 });

    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const generateQuestion = async (req, res) => {
  try {
    const { role } = req.body;

    const response = await axios.post(
      "https://router.huggingface.co/v1/chat/completions",
      {
        model: "openai/gpt-oss-120b:fastest",
        messages: [
          {
            role: "system",
            content: "You are a technical interviewer."
          },
          {
            role: "user",
            content: `Generate one technical interview question for a ${role}. Only return the question text.`
          }
        ],
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.HF_TOKEN}`,
          "Content-Type": "application/json"
        }
      }
    );

    const question =
      response.data.choices[0].message.content.trim();

    res.json({ question });

  } catch (error) {
    res.status(500).json({ message: "Failed to generate question" });
  }
};

module.exports = { createInterview ,getMyInterviews,generateQuestion};