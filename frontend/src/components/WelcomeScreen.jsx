
import React from "react";
import {
  BrainCircuit,
  BookOpen,
  Lightbulb,
  FileSearch,
  MessageCircle
} from "lucide-react";

const WelcomeScreen = ({ onSuggestionClick, hasDocument }) => {

  const suggestions = [
    {
      icon: <BookOpen size={19} />,
      title: "Summarize this document",
      description: "Get a concise overview of the PDF"
    },
    {
      icon: <Lightbulb size={19} />,
      title: "Explain key concepts",
      description: "Understand important topics"
    },
    {
      icon: <FileSearch size={19} />,
      title: "Find important information",
      description: "Locate relevant details"
    },
    {
      icon: <MessageCircle size={19} />,
      title: "Generate questions",
      description: "Create questions from the document"
    }
  ];

  return (
    <div className="welcome-container">

      <div className="welcome-icon">
        <BrainCircuit size={36} />
      </div>

      <h1>Chat with your documents</h1>

      <p>
        Your personal AI assistant for understanding,
        exploring, and extracting knowledge from PDFs.
      </p>

      <div className="suggestion-heading">
        <span>WHAT WOULD YOU LIKE TO DO?</span>
      </div>

      <div className="suggestion-grid">

        {suggestions.map((item, index) => (
          <button
            className="suggestion-card"
            key={index}
            disabled={!hasDocument}
            onClick={() => onSuggestionClick(item.title)}
          >
            <div className="suggestion-icon">
              {item.icon}
            </div>

            <div>
              <h4>{item.title}</h4>
              <span>{item.description}</span>
            </div>
          </button>
        ))}

      </div>

      {!hasDocument && (
        <span className="upload-hint">
          Upload a PDF to start asking questions.
        </span>
      )}

    </div>
  );
};

export default WelcomeScreen;
