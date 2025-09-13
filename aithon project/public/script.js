document.addEventListener('DOMContentLoaded', function() {
  const chatMessages = document.getElementById('chat-messages');
  const userInput = document.getElementById('user-input');
  const sendButton = document.getElementById('send-button');

  // Function to add message to chat
  function addMessage(content, isUser = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isUser ? 'user-message' : 'bot-message'}`;

    const messageContent = document.createElement('div');
    messageContent.className = 'message-content';
    messageContent.textContent = content;

    messageDiv.appendChild(messageContent);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  // Function to send message to server
  async function sendMessage(message) {
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();
      addMessage(data.reply);
    } catch (error) {
      console.error('Error:', error);
      addMessage('Sorry, there was an error processing your request. Please try again.');
    }
  }

  // Event listeners
  sendButton.addEventListener('click', function() {
    const message = userInput.value.trim();
    if (message) {
      addMessage(message, true);
       userInput.value = '';
      sendMessage(message);
    }
  });

  userInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      sendButton.click();
    }
  });

  // Add some example interactions
  const modules = document.querySelectorAll('.module');
  modules.forEach(module => {
    module.addEventListener('click', function() {
      const topic = this.querySelector('h3').textContent.toLowerCase();
      let question = '';

      switch (topic) {
        case 'academic schedules':
          question = 'Tell me about academic schedules';
          break;
        case 'facility timings':
          question = 'What are the facility timings?';
          break;
        case 'campus events':
          question = 'What campus events are happening?';
          break;
        case 'dining services':
          question = 'Information about dining services';
          break;
        case 'library resources':
          question = 'Tell me about library resources';
          break;
        case 'administrative procedures':
          question = 'What are the administrative procedures?';
          break;
      }

      if (question) {
        addMessage(question, true);
        sendMessage(question);
      }
    });
  });
});
