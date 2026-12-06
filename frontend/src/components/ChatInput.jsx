
import React, { useState } from "react";
import {
  Paperclip,
  ArrowUp
} from "lucide-react";

const ChatInput = ({ onSendMessage, disabled }) => {

  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage || disabled) return;

    onSendMessage(trimmedMessage);

    setMessage("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="chat-input-container">

      <form className="chat-input-box" onSubmit={handleSubmit}>

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={
            disabled
              ? "Upload a PDF or wait for the answer..."
              : "Ask anything about your documents..."
          }
          disabled={disabled}
          rows={1}
        />

        <div className="input-toolbar">

          <button
            type="button"
            className="attachment-button"
            title="Attach document"
          >
            <Paperclip size={19} />
          </button>

          <div className="input-right">

            <span>Enter to send · Shift + Enter for new line</span>

            <button
              type="submit"
              className="send-button"
              disabled={!message.trim() || disabled}
            >
              <ArrowUp size={19} />
            </button>

          </div>

        </div>

      </form>

      <p className="input-disclaimer">
        AI-generated answers may contain inaccuracies.
        Verify important information against your document.
      </p>

    </div>
  );
};

export default ChatInput;
