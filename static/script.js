async function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();
    if (!message) return;

    addMessageToUI(message, 'user-message');
    inputField.value = '';

    const typingId = addTypingIndicator();

    try {
        const response = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        });
        
        const data = await response.json();
        document.getElementById(typingId).remove();
        
        let formattedText = data.response.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        formattedText = formattedText.replace(/\*(.*?)\*/g, '<em>$1</em>');
        formattedText = formattedText.replace(/\n/g, '<br>');

        addMessageToUI(formattedText, 'bot-message', true);
    } catch (error) {
        document.getElementById(typingId).remove();
        addMessageToUI('Sorry, I encountered an error connecting to the server. Please check your API key and connection.', 'bot-message');
    }
}

function addMessageToUI(text, className, isHTML = false) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${className}`;
    
    if (isHTML) {
        messageDiv.innerHTML = text;
    } else {
        messageDiv.textContent = text;
    }
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const indicatorId = 'typing-' + Date.now();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message bot-message typing-indicator`;
    messageDiv.id = indicatorId;
    messageDiv.textContent = 'DemocraBot is typing...';
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    return indicatorId;
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}
