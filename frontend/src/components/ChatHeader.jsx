
import React from "react";
import { FileText, ChevronDown, Sparkles } from "lucide-react";

const ChatHeader = ({ selectedDocument }) => {
  return (
    <header className="chat-header">

      <div className="chat-header-left">
        <div className="document-icon">
          <FileText size={19} />
        </div>

        <div className="header-info">
          <h3>
            {selectedDocument
              ? selectedDocument.name
              : "New Conversation"}
          </h3>

          <span>
            {selectedDocument
              ? "Document ready for questions"
              : "Select a document to get started"}
          </span>
        </div>

        <ChevronDown size={16} className="header-chevron" />
      </div>

      <div className="chat-header-right">
        <div className="ai-status">
          <span className="status-dot"></span>
          <span>AI Assistant</span>
        </div>

        <Sparkles size={19} className="sparkle-icon" />
      </div>

    </header>
  );
};

export default ChatHeader;
