const prompt = "Hello, how are you?";

async function askAI() {
  try {
    const response = await fetch(
      "http://localhost:11434/api/chat",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: "llama3.2",
          messages: [
            {
              role: "user",
              content: prompt
            }
          ],
          stream: false
        })
      }
    );

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    console.log("AI response:");
    console.log(data.message.content);

  } catch (error) {
    console.error("AI request failed:", error);
  }
}

askAI();