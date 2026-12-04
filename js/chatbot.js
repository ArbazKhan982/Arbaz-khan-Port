
const chatButton = document.getElementById("ai-chat-button");
const chatWindow = document.getElementById("ai-chat-window");
const closeButton = document.getElementById("ai-chat-close");

const chatForm = document.getElementById("ai-chat-form");
const chatInput = document.getElementById("ai-chat-input");
const chatMessages = document.getElementById("ai-chat-messages");

// Your existing ASP.NET Core API
const API_URL = "https://node-deer-hansen-caught.trycloudflare.com/api/chat";

// Open chat window
chatButton.addEventListener("click", function () {
    chatWindow.style.display = "flex";
    chatButton.style.display = "none";
    chatInput.focus();
});

// Close chat window
closeButton.addEventListener("click", function () {
    chatWindow.style.display = "none";
    chatButton.style.display = "block";
});

// Display messages
function addChatMessage(message, sender) {
    const messageElement = document.createElement("div");

    messageElement.classList.add("ai-chat-message");

    if (sender === "user") {
        messageElement.classList.add("ai-chat-user");
    } else {
        messageElement.classList.add("ai-chat-bot");
    }

    messageElement.textContent = message;
    chatMessages.appendChild(messageElement);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageElement;
}

// Send message to your existing AI backend
chatForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addChatMessage(message, "user");

    chatInput.value = "";
    chatInput.disabled = true;

    const sendButton = document.getElementById("ai-chat-send");
    sendButton.disabled = true;

    const loadingMessage = addChatMessage("Thinking...", "bot");

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        const data = await response.json();

        loadingMessage.textContent = data.reply || "I couldn't generate a response.";

    } catch (error) {
        console.error("Chatbot error:", error);

        loadingMessage.textContent =
            "Sorry, I couldn't connect to the AI assistant. Please try again.";

    } finally {
        chatInput.disabled = false;
        sendButton.disabled = false;
        chatInput.focus();
    }
});
