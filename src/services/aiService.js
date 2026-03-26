const OPENROUTER_API_KEY = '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';

/**
 * Send a message to the AI assistant via OpenRouter
 * @param {string} message - The user's message
 * @param {Array} history - Previous conversation context [{role: 'user'|'assistant', content: string}]
 * @returns {Promise<object>} - { reply, success }
 */
export const sendMessageToAI = async (message, history = []) => {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        "model": "google/gemini-2.5-flash", 
        "messages": [
          { role: "system", content: "You are a helpful e-commerce assistant named Lumina Assistant. Keep answers concise and friendly, focusing on products like electronics and apparel." },
          ...history,
          { role: "user", content: message }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    
    return {
      success: true,
      reply: data.choices[0].message.content || "I didn't understand that.",
    };
  } catch (error) {
    console.error("AI Service Error:", error);
    return {
      success: false,
      reply: "I'm having trouble connecting to OpenRouter right now. Please try again later.",
    };
  }
};
