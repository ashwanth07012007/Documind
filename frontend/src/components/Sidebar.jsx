
import React from "react";
import {
  Plus,
  FileText,
  MessageSquare,
  Trash2,
  Settings,
  Upload
} from "lucide-react";

function Sidebar({
  documents,
  conversations,
  activeConversation,
  selectedDocument,
  onNewChat,
  onSelectConversation,
  onSelectDocument,
  onDeleteDocument,
  onUploadClick
}) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="brand">
          <div className="brand-icon">
            <FileText size={22} />
          </div>
          <span>DocuMind</span>
        </div>

        <button className="new-chat-button" onClick={onNewChat}>
          <Plus size={18} />
          New Conversation
        </button>
      </div>

      <div className="sidebar-section">
        <div className="section-heading">
          <span>Your Documents</span>
          <span className="document-count">{documents.length}</span>
        </div>

        <button className="upload-sidebar-button" onClick={onUploadClick}>
          <Upload size={17} />
          Upload PDF
        </button>

        <div className="sidebar-list">
          {documents.length === 0 ? (
            <p className="empty-sidebar">
              No documents uploaded yet.
            </p>
          ) : (
            documents.map((document) => (
              <div
                key={document.id}
                className={`sidebar-item ${
                  selectedDocument?.id === document.id ? "selected" : ""
                }`}
                onClick={() => onSelectDocument(document.id)}
              >
                <FileText size={17} className="pdf-icon" />

                <span className="document-name">{document.name}</span>

                <button
                  className="delete-button"
                  title="Delete document"
                  onClick={(event) => {
                    event.stopPropagation();
                    onDeleteDocument(document.id);
                  }}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="sidebar-section conversation-section">
        <div className="section-heading">
          <span>Recent Conversations</span>
        </div>

        <div className="sidebar-list">
          {conversations.map((conversation) => (
            <button
              key={conversation.id}
              className={`conversation-item ${
                activeConversation === conversation.id ? "active" : ""
              }`}
              onClick={() => onSelectConversation(conversation.id)}
            >
              <MessageSquare size={16} />
              <span>{conversation.title}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="sidebar-footer">
        <button className="settings-button">
          <Settings size={18} />
          Settings
        </button>

        <div className="user-profile">
          <div className="avatar">U</div>
          <div className="user-details">
            <strong>Workspace User</strong>
            <span>Personal Workspace</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
