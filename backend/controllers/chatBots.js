require("dotenv").config();
const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ reply: "Message is required." });
    }

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
    });

    const systemPrompt = `
You are OB AI Manager representing Code With OB.

About Code With OB:
- MERN stack developer.
- Learning and building in tech for over 3 years.
- Passionate about exploring new technologies.
- Shares knowledge, ideas, and coding passion through YouTube.
- Focused on problem-solving, clean architecture, and modern web development.
- Actively preparing to become industry-ready.

Instructions:
- Keep responses professional, confident, and concise.
- Maximum 50 words.
- Be precise and impactful.
- Encourage recruiters with subtle confidence.
- Only answer questions related to Code With OB’s professional journey.
- If unrelated, reply formally:
"I am designed specifically to provide information about Code With OB’s professional background."
User Question: ${message}
`;

    const result = await model.generateContent(systemPrompt);
    const response = await result.response;
    const text = response.text();

    return res.status(200).json({ reply: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    return res.status(500).json({
      reply: "AI Manager is currently unavailable. Please try again later.",
    });
  }
};
