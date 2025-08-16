let apiKey = "";

function saveKey() {
  apiKey = document.getElementById("apiKey").value;
  alert("API Key Saved!");
}

async function sendMessage() {
  const userInput = document.getElementById("user-input").value;
  if (!userInput) return;

  addMessage(userInput, "user");
  document.getElementById("user-input").value = "";

  if (!apiKey) {
    addMessage("⚠️ Please enter your API key first.", "bot");
    return;
  }

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=" + apiKey,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: userInput }] }]
        })
      }
    );

    const data = await response.json();
    const botReply = data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ No response from Gemini";
    addMessage(botReply, "bot");
  } catch (error) {
    addMessage("❌ Error: " + error.message, "bot");
  }
}

function addMessage(text, sender) {
  const chatBox = document.getElementById("chat-box");
  const msg = document.createElement("div");
  msg.className = "message " + sender;
  msg.innerText = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
