
import React from "react";
import ReactMarkdown from "react-markdown";
import { User, BrainCircuit, FileText, Copy } from "lucide-react";

const MessageBubble = ({ message }) => {

  const isUser = message.role === "user";

  const copyMessage = async () => {
    await navigator.clipboard.writeText(message.content);
  };

  return (
    <div className={`message-row ${isUser ? "user-row" : "ai-row"}`}>

      <div className={`message-avatar ${isUser ? "user-avatar" : "ai-avatar"}`}>
        {isUser
          ? <User size={18} />
          : <BrainCircuit size={19} />
        }
      </div>

      <div className="message-content">

        <div className="message-author">
          {isUser ? "You" : "DocuMind"}
        </div>

        <div className={`message-bubble ${isUser ? "user-bubble" : "ai-bubble"}`}>

          {isUser ? (
            <p>{message.content}</p>
          ) : (
            <ReactMarkdown>
              {message.content}
            </ReactMarkdown>
          )}

        </div>

        {!isUser && (
          <div className="message-actions">
            <button onClick={copyMessage} title="Copy answer">
              <Copy size={14} />
              Copy
            </button>
          </div>
        )}

        {!isUser && message.sources?.length > 0 && (
          <div className="message-sources">
            <span className="source-heading">
              <FileText size={14} />
              Sources
            </span>

            {message.sources.map((source, index) => (
              <span className="source-tag" key={index}>
                {source.documentName} · Page {source.pageNumber}
              </span>
            ))}
          </div>
        )}

      </div>

    </div>
  );
};

export default MessageBubble;
