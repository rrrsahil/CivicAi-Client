/* =========================================================
   CIVICAI — AI ASSISTANT (GEMINI + LOCAL RESPONDER)
   ========================================================= */

(function () {
  "use strict";

  const GEMINI_API_KEY = "PASTE_YOUR_GEMINI_API_KEY_HERE";
  const GEMINI_MODEL = "gemini-2.0-flash";
  const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent`;

  const messagesEl = document.getElementById("chatMessages");
  const formEl = document.getElementById("chatForm");
  const inputEl = document.getElementById("chatInput");
  const clearBtn = document.getElementById("clearChatBtn");

  if (!messagesEl || !formEl || !inputEl) return;

  function hasValidKey() {
    return (
      typeof GEMINI_API_KEY === "string" &&
      GEMINI_API_KEY.trim() !== "" &&
      GEMINI_API_KEY !== "PASTE_YOUR_GEMINI_API_KEY_HERE"
    );
  }

  function localReply(text) {
    const q = text.toLowerCase();
    if (q.includes("track") || q.includes("status") || q.includes("id")) {
      return "Open the Track Complaint page and enter your ticket ID (e.g., C-8492) to view live progress across Submitted, Assigned, In Progress, and Resolved stages.";
    }
    if (q.includes("file") || q.includes("new") || q.includes("report") || q.includes("submit")) {
      return "Go to File Complaint, pick a category such as Roads, Water Supply, or Sanitation, enter the location, and attach up to 5 photos or videos before submitting.";
    }
    if (q.includes("department") || q.includes("road") || q.includes("water") || q.includes("light")) {
      return "CivicAI automatically routes your ticket to the right municipal team—Public Works, Water Supply, Sanitation, or Electricity—based on category and location.";
    }
    if (q.includes("time") || q.includes("long") || q.includes("sla") || q.includes("days")) {
      return "Most complaints are reviewed within 24 hours and resolved within 3 to 5 business days depending on issue severity.";
    }
    return "I can help you file a new complaint, track an existing ticket ID, check municipal department routing, or review SLA timelines. What would you like help with?";
  }

  function appendMessage(text, role) {
    const div = document.createElement("div");
    div.className = `chat-msg ${role}`;
    div.textContent = text;
    messagesEl.appendChild(div);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  async function sendMessage(text) {
    const trimmed = text.trim();
    if (!trimmed) return;

    appendMessage(trimmed, "user");
    inputEl.value = "";

    if (!hasValidKey()) {
      setTimeout(() => appendMessage(localReply(trimmed), "bot"), 250);
      return;
    }

    try {
      const res = await fetch(GEMINI_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": GEMINI_API_KEY,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: "You are CivicAI Assistant. Answer in 1 to 3 concise, helpful English sentences about civic services and complaints." }],
          },
          contents: [{ role: "user", parts: [{ text: trimmed }] }],
        }),
      });
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || localReply(trimmed);
      appendMessage(reply, "bot");
    } catch (_) {
      appendMessage(localReply(trimmed), "bot");
    }
  }

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    sendMessage(inputEl.value);
  });

  document.querySelectorAll("[data-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      sendMessage(btn.getAttribute("data-prompt") || "");
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      messagesEl.innerHTML = "";
      appendMessage("Hello! I am your CivicAI Assistant. How can I help you today?", "bot");
    });
  }
})();
