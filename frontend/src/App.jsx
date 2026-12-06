
import React, { useState } from "react";

import Sidebar from "./components/Sidebar";
import ChatWindow from "./components/ChatWindow";
import UploadModal from "./components/UploadModal";

import "./App.css";
import { uploadDocument, askQuestion } from "./services/api";

function App() {
  const [documents, setDocuments] = useState([
    { id: 1, name: "Spring Security.pdf" },
    { id: 2, name: "Java Documentation.pdf" }
  ]);

  const [conversations, setConversations] = useState([
    { id: 1, title: "Understanding JWT" },
    { id: 2, title: "Spring Boot Architecture" }
  ]);

  const [activeConversation, setActiveConversation] = useState(1);
  const [messages, setMessages] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState(documents[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isUploadOpen, setIsUploadOpen] = useState(false);

  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadError, setUploadError] = useState("");

  const handleNewChat = () => {
    const newConversation = {
      id: Date.now(),
      title: "New Conversation"
    };

    setConversations((prev) => [newConversation, ...prev]);
    setActiveConversation(newConversation.id);
    setMessages([]);
  };

  
const handleAddDocument = async (file) => {
  try {
    setIsUploading(true);
    setUploadProgress(0);
    setUploadError("");

    console.log("Starting PDF upload:", file.name);

    const result = await uploadDocument(file, (percentage) => {
      setUploadProgress(percentage);
    });

    // Display backend response
    console.log("PDF uploaded successfully!");
    console.log("Backend response:", result);

    const newDocument = {
      id: result.documentId,
      name: result.filename,
      size: file.size,
      totalPages: result.totalPages,
      totalChunks: result.totalChunks,
      status: "Uploaded"
    };

    setDocuments((previousDocuments) => [
      ...previousDocuments,
      newDocument,
    ]);

    setSelectedDocument(newDocument);
    setIsUploadOpen(false);

  } catch (error) {
    console.error("Upload failed:", error);

    setUploadError(
      error.response?.data?.error ||
      "Unable to upload PDF. Please try again."
    );

  } finally {
    setIsUploading(false);
  }
};


  const handleDeleteDocument = (id) => {
    const updatedDocuments = documents.filter(
      (doc) => doc.id !== id
    );

    setDocuments(updatedDocuments);

    if (selectedDocument?.id === id) {
      setSelectedDocument(updatedDocuments[0] || null);
      setMessages([]);
    }
  };

  const handleSelectDocument = (id) => {
    const document = documents.find((doc) => doc.id === id);

    if (document) {
      setSelectedDocument(document);
      setMessages([]);
    }
  };

  
const handleSendMessage = async (question) => {

    if (!question.trim() || isGenerating || !selectedDocument) {
      return;
    }

    // 1. Add user's question
    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question
    };

    setMessages((prev) => [...prev, userMessage]);

    setIsGenerating(true);

    try {

      // 2. Call Spring Boot RAG API
      const response = await askQuestion(question);

      console.log("RAG response:", response.data);

      // 3. Add actual AI response
      const aiMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.data.answer,
        sources: response.data.sources || []
      };

      setMessages((prev) => [...prev, aiMessage]);

    } catch (error) {

      console.error("RAG request failed:", error);

      const errorMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error.response?.data?.message ||
          error.response?.data?.error ||
          "Unable to generate an answer. Please check your backend and try again.",
        sources: []
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {

      setIsGenerating(false);

    }
  };


  return (
    <div className="app-container">
      <Sidebar
        documents={documents}
        conversations={conversations}
        activeConversation={activeConversation}
        selectedDocument={selectedDocument}
        onNewChat={handleNewChat}
        onSelectConversation={setActiveConversation}
        onSelectDocument={handleSelectDocument}
        onDeleteDocument={handleDeleteDocument}
        onUploadClick={() => setIsUploadOpen(true)}
      />

      <ChatWindow
        messages={messages}
        selectedDocument={selectedDocument}
        onSendMessage={handleSendMessage}
        loading={isGenerating}
      />

      <UploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onAddDocument={handleAddDocument}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
        uploadError={uploadError}
      />
    </div>
  );
}

export default App;
