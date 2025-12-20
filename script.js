document.addEventListener("DOMContentLoaded", function () {
  /* ===============================
     Project Button Active Effect
  =============================== */
  const buttons = document.querySelectorAll(".project-links .btn");

  buttons.forEach((btn) => {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      this.classList.add("active");
      setTimeout(() => {
        this.classList.remove("active");
        this.blur();
      }, 1200);
    });
  });

  /* ===============================
     AI Chat Logic
  =============================== */
  const chatIcon = document.getElementById("ai-chat-icon");
  const chatBox = document.getElementById("chat-box");
  const closeChat = document.getElementById("close-chat");
  const sendBtn = document.getElementById("send-btn");
  const userInput = document.getElementById("user-input");
  const chatMessages = document.getElementById("chat-messages");

// const chatIcon = document.getElementById("ai-chat-icon");
// const chatBox = document.getElementById("chat-box");
// const closeChat = document.getElementById("close-chat");

let isChatOpen = false; // IMPORTANT STATE

// OPEN → only once
chatIcon.addEventListener("click", () => {
  if (isChatOpen) return; // ⛔ do nothing if already open

  chatBox.classList.remove("hidden");
  chatBox.style.opacity = "1";
  chatBox.style.transform = "translateY(0)";
  isChatOpen = true;
});

// CLOSE → only via ❌
closeChat.addEventListener("click", () => {
  chatBox.style.opacity = "0";
  chatBox.style.transform = "translateY(30px)";

  setTimeout(() => {
    chatBox.classList.add("hidden");
    isChatOpen = false; // ✅ allow open again
  }, 300);
});



  // Send message
  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  async function sendMessage() {
    const prompt = userInput.value.trim();
    if (!prompt) return;

    appendMessage(prompt, "user-message");
    userInput.value = "";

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
      const aiResponse =
        data.choices?.[0]?.message?.content || "⚠️ No response.";

      removeLastAiMessage();
      appendMessage(aiResponse, "ai-message");
    } catch (error) {
      removeLastAiMessage();
      appendMessage("❌ Error connecting to Jayaprakash AI.", "ai-message");
      console.error(error);
    }
  }

  function appendMessage(text, className) {
    const message = document.createElement("div");
    message.className = className;
    message.textContent = text;
    chatMessages.appendChild(message);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function removeLastAiMessage() {
    const aiMsgs = chatMessages.querySelectorAll(".ai-message");
    if (aiMsgs.length > 0) {
      aiMsgs[aiMsgs.length - 1].remove();
    }
  }
});
