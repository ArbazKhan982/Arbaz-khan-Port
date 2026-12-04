
const chatButton = document.getElementById("ai-chat-button");
const chatWindow = document.getElementById("ai-chat-window");
const closeButton = document.getElementById("ai-chat-close");

const chatForm = document.getElementById("ai-chat-form");
const chatInput = document.getElementById("ai-chat-input");
const chatMessages = document.getElementById("ai-chat-messages");

// Open chat window
chatButton.addEventListener("click", function () {
    chatWindow.style.display = "flex";
    chatButton.style.display = "none";
});

// Close chat window
closeButton.addEventListener("click", function () {
    chatWindow.style.display = "none";
    chatButton.style.display = "block";
});

// Display a message in the chat window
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

// Handle message submission
chatForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    addChatMessage(message, "user");

    chatInput.value = "";

    addChatMessage("Your message has been received. Backend connection will be added in the next step.", "bot");
});

