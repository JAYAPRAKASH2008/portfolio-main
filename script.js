document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".project-links .btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function (event) {
      event.preventDefault();

      // Temporarily add blue active state
      this.classList.add("active");

      // Remove active after 1.2s (smooth + short)
      setTimeout(() => {
        this.classList.remove("active");
        this.blur(); // remove focus to avoid border flash
      }, 1200);
    });
  });
});

// ai bot
// === Select Elements ===
const chatIcon = document.getElementById("ai-chat-icon");
const chatBox = document.getElementById("chat-box");
const sendBtn = document.getElementById("send-btn");
const userInput = document.getElementById("user-input");
const chatMessages = document.getElementById("chat-messages");

// === Chat Toggle with Popup Animation ===
let chatVisible = false;

chatIcon.addEventListener("click", () => {
  if (!chatVisible) {
    chatBox.classList.remove("hidden");
    chatBox.style.opacity = "0";
    chatBox.style.transform = "translateY(30px)";
    setTimeout(() => {
      chatBox.style.transition = "all 0.4s ease";
      chatBox.style.opacity = "1";
      chatBox.style.transform = "translateY(0)";
    }, 10);
    chatVisible = true;
  } else {
    chatBox.style.transition = "all 0.4s ease";
    chatBox.style.opacity = "0";
    chatBox.style.transform = "translateY(30px)";
    setTimeout(() => {
      chatBox.classList.add("hidden");
    }, 400);
    chatVisible = false;
  }
});

// === Send Message ===
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const prompt = userInput.value.trim();
  if (!prompt) return;

  appendMessage(prompt, "user-message");
  userInput.value = "";
  
  // Show temporary "thinking" message
  appendMessage("🤔 Jayaprakash AI is thinking...", "ai-message");

  try {
    const apiKey =
      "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";

    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "HTTP-Referer": "https://your-portfolio-site.com",
          "X-Title": "Jayaprakash AI Assistant",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "openai/gpt-oss-20b:free",
          messages: [{ role: "user", content: prompt }],
        }),
      }
    );

    const data = await response.json();
    const aiResponse = data.choices?.[0]?.message?.content || "⚠️ No response.";

    removeLastMessage();
    appendMessage(aiResponse, "ai-message");
  } catch (error) {
    removeLastMessage();
    appendMessage("❌ Error connecting to Jayaprakash AI.", "ai-message");
    console.error(error);
  }
}

// === Helpers ===
function appendMessage(text, className) {
  const message = document.createElement("div");
  message.className = className;
  message.textContent = text;
  chatMessages.appendChild(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeLastMessage() {
  const messages = chatMessages.querySelectorAll(".ai-message");
  if (messages.length > 0) {
    messages[messages.length - 1].remove();
  }
}
