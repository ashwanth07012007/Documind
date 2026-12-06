
import React, { useEffect, useRef } from "react";

import ChatHeader from "./ChatHeader";
import WelcomeScreen from "./WelcomeScreen";
import MessageBubble from "./MessageBubble";
import ChatInput from "./ChatInput";

const ChatWindow = ({
  messages,
  selectedDocument,
  onSendMessage,
  loading
}) => {

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth"
    });
  }, [messages, loading]);

  const handleSuggestionClick = (question) => {
    onSendMessage(question);
  };

  return (
    <div className="chat-window">

      <ChatHeader selectedDocument={selectedDocument} />

      <div className="chat-body">

        {messages.length === 0 ? (

          <WelcomeScreen
            hasDocument={!!selectedDocument}
            onSuggestionClick={handleSuggestionClick}
          />

        ) : (

          <div className="messages-container">

            {messages.map((message) => (
              <MessageBubble
                key={message.id}
                message={message}
              />
            ))}

            {loading && (
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
                <small>DocuMind is thinking...</small>
              </div>
            )}

            <div ref={messagesEndRef}></div>

          </div>

        )}

      </div>

      <ChatInput
        onSendMessage={onSendMessage}
        disabled={!selectedDocument || loading}
      />

    </div>
  );
};

export default ChatWindow;
