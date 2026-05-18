import axios from "axios";

const openrouterAPI = async (prompt) => {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: process.env.OPENROUTER_MODEL || "openai/gpt-5.2",
        max_tokens: Number(process.env.OPENROUTER_MAX_TOKENS) || 700,
        temperature: 0.4,

        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    const message =
      error.response?.data?.error?.message ||
      error.response?.data?.message ||
      error.message;

    console.log(error.response?.data || error.message);

    throw new Error(message || "AI Request Failed");
  }
};

export default openrouterAPI;
