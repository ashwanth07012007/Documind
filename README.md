# 📚 DocuMind – AI-Powered PDF Question Answering System

**Chat with your documents. Retrieve relevant knowledge. Get context-aware answers.**

DocuMind is an AI-powered document question-answering application built using **Retrieval-Augmented Generation (RAG)**. It allows users to upload PDF documents and ask natural-language questions about their content.

Instead of relying entirely on an LLM's pre-trained knowledge, DocuMind retrieves relevant information from uploaded documents using vector similarity search and provides that context to an LLM to generate grounded answers.

The application combines **React, Spring Boot, Ollama, PostgreSQL, and pgvector** to implement a complete document-processing and RAG pipeline with locally running AI models.

---

## 🚀 Key Features

- **PDF Document Upload:** Upload PDF files through an interactive interface with file validation and upload progress.
- **Text Extraction:** Extract text from PDF documents using Apache PDFBox.
- **Intelligent Text Chunking:** Split extracted text into manageable chunks with overlapping content to preserve contextual continuity.
- **Local Embedding Generation:** Generate 768-dimensional vector embeddings using Ollama and the `nomic-embed-text` model.
- **Vector Storage:** Store document metadata, text chunks, and embeddings in PostgreSQL using pgvector.
- **Semantic Search:** Retrieve relevant document chunks using cosine distance-based vector similarity.
- **AI-Powered Question Answering:** Use Qwen 2.5 3B to generate responses based on retrieved document context.
- **Context-Aware Prompt Engineering:** Construct prompts that instruct the LLM to answer using document context rather than inventing unsupported information.
- **Interactive Chat Interface:** Ask questions and view AI-generated responses in a conversational interface.
- **Source-Aware Architecture:** Preserve page information with retrieved chunks to support document source references.

---

## 🧠 How RAG Works in DocuMind

DocuMind implements two major pipelines.

### 1. Document Ingestion Pipeline

When a user uploads a PDF:

1. The PDF is uploaded through the React frontend.
2. Spring Boot receives and validates the file.
3. Apache PDFBox extracts text page by page.
4. The extracted content is divided into overlapping chunks.
5. Ollama generates vector embeddings for each chunk.
6. Document metadata is saved in PostgreSQL.
7. Text chunks and their vector embeddings are stored in pgvector.

### 2. Retrieval and Answer Generation Pipeline

When a user asks a question:

1. The user's question is converted into a vector embedding.
2. pgvector performs semantic similarity search against stored embeddings.
3. The most relevant document chunks are retrieved.
4. A prompt is constructed using the retrieved context and user question.
5. Qwen 2.5 3B processes the prompt.
6. The generated answer is returned to the React frontend.

### Architecture

```mermaid
flowchart TD
    A[React Frontend] --> B[Spring Boot Backend]

    B --> C[PDF Text Extraction]
    C --> D[Text Chunking]
    D --> E[Ollama Embedding Model]

    E --> F[(PostgreSQL + pgvector)]

    A --> G[User Question]
    G --> B

    B --> H[Query Embedding]
    H --> I[Semantic Search]
    I --> F

    F --> J[Relevant Chunks]
    J --> K[Prompt Construction]
    K --> L[Qwen 2.5 3B]
    L --> M[Generated Answer]
    M --> A
```

---

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML, CSS |
| UI Libraries | Lucide React, React Markdown |
| Backend | Java, Spring Boot |
| Database | PostgreSQL |
| Vector Database | pgvector |
| PDF Processing | Apache PDFBox |
| Embedding Model | Ollama – nomic-embed-text |
| LLM | Ollama – Qwen 2.5 3B |
| Database Access | Spring Data JPA, JDBC |
| API Communication | REST API, Axios |
| Build Tool | Maven |
| Version Control | Git, GitHub |

---

## 🏗️ Technical Implementation

### 1. PDF Processing

Apache PDFBox extracts text from individual PDF pages.

The extracted content is divided into chunks using a configurable chunking strategy.

**Current configuration:**

- Chunk size: 1000 characters
- Chunk overlap: 150 characters

Overlapping chunks help retain contextual information between consecutive text segments.

### 2. Embedding Generation

DocuMind uses the local Ollama embedding model:

`nomic-embed-text`

Each document chunk is converted into a 768-dimensional vector representation.

The same embedding model is used to convert user questions into vectors, enabling semantic comparison between questions and document content.

### 3. Vector Database

PostgreSQL with pgvector stores and retrieves vector embeddings.

The application uses cosine distance:

```sql
SELECT
    id,
    document_id,
    chunk_index,
    page_number,
    content,
    embedding <=> CAST(? AS vector) AS distance
FROM document_chunks
ORDER BY embedding <=> CAST(? AS vector)
LIMIT 5;
```

This retrieves the five nearest chunks based on vector similarity.

### 4. LLM Integration

Qwen 2.5 3B runs locally through Ollama and generates responses using retrieved document context.

The prompt-building layer provides instructions to:

- Answer using the supplied document context.
- Avoid fabricating unsupported information.
- Indicate when the retrieved context is insufficient.
- Reference relevant PDF page numbers.

### 5. Backend Architecture

The backend follows a layered service-oriented architecture.

| Component | Responsibility |
|---|---|
| DocumentController | Handles PDF upload requests |
| ChatController | Handles question-answering requests |
| PdfTextExtractor | Extracts text from PDF files |
| TextChunker | Splits extracted text into chunks |
| EmbeddingService | Generates vector embeddings |
| EmbeddingPipelineService | Generates embeddings for document chunks |
| DocumentService | Coordinates document and chunk persistence |
| DocumentChunkRepository | Stores and retrieves vector embeddings |
| PromptBuilderService | Constructs context-aware prompts |
| LLMService | Communicates with the Ollama LLM |
| RAGService | Coordinates retrieval and answer generation |

---

## 📁 Project Structure

```text
DocuMind/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── MessageBubble.jsx
│   │   │   ├── UploadModal.jsx
│   │   │   └── ...
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   └── src/main/java/com/ragbackend/
│       ├── controller/
│       │   ├── DocumentController.java
│       │   └── ChatController.java
│       ├── entity/
│       │   └── Document.java
│       ├── model/
│       │   ├── TextChunk.java
│       │   ├── EmbeddedChunk.java
│       │   └── RetrievedChunk.java
│       ├── repository/
│       │   ├── DocumentRepository.java
│       │   └── DocumentChunkRepository.java
│       └── service/
│           ├── PdfTextExtractor.java
│           ├── TextChunker.java
│           ├── EmbeddingService.java
│           ├── EmbeddingPipelineService.java
│           ├── DocumentService.java
│           ├── PromptBuilderService.java
│           ├── LLMService.java
│           └── RAGService.java
│
└── README.md
```

*The structure above represents the main application components.*

---

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the application:

- Java 17 or compatible version for your Spring Boot configuration
- Maven
- Node.js and npm
- PostgreSQL
- pgvector extension
- Ollama

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/DocuMind.git

cd DocuMind
```

### 2. Configure Ollama

Install Ollama and download the required models:

```bash
ollama pull nomic-embed-text
```

```bash
ollama pull qwen2.5:3b
```

Verify the installed models:

```bash
ollama list
```

Ollama runs locally at:

```text
http://localhost:11434
```

### 3. Configure PostgreSQL

Create a database:

```sql
CREATE DATABASE documind;
```

Connect to the database and enable pgvector:

```sql
CREATE EXTENSION vector;
```

Create the document metadata table:

```sql
CREATE TABLE documents (
    id BIGSERIAL PRIMARY KEY,
    filename VARCHAR(255) NOT NULL,
    file_size BIGINT,
    total_pages INTEGER,
    total_chunks INTEGER,
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Create the document chunks table:

```sql
CREATE TABLE document_chunks (
    id BIGSERIAL PRIMARY KEY,
    document_id BIGINT NOT NULL,
    chunk_index INTEGER NOT NULL,
    page_number INTEGER NOT NULL,
    content TEXT NOT NULL,
    embedding VECTOR(768) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_document
        FOREIGN KEY (document_id)
        REFERENCES documents(id)
        ON DELETE CASCADE,
    CONSTRAINT unique_document_chunk
        UNIQUE (document_id, chunk_index)
);
```

### 4. Configure Spring Boot

Update `application.properties` with your PostgreSQL credentials:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/documind
spring.datasource.username=postgres
spring.datasource.password=YOUR_PASSWORD

spring.datasource.driver-class-name=org.postgresql.Driver

spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.format_sql=true

spring.servlet.multipart.enabled=true
spring.servlet.multipart.max-file-size=20MB
spring.servlet.multipart.max-request-size=22MB
```

Ensure your database password is configured locally and never committed to GitHub.

### 5. Start the Backend

Navigate to the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

```bash
mvn spring-boot:run
```

Backend URL:

```text
http://localhost:8080
```

### 6. Start the Frontend

Open another terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/documents/upload` | Upload and process a PDF |
| POST | `/api/chat/ask` | Ask a question about uploaded documents |

### Upload Document

**Request:**

```http
POST /api/documents/upload
Content-Type: multipart/form-data
```

Form field: `file`

### Ask a Question

**Request:**

```http
POST /api/chat/ask
Content-Type: application/json
```

```json
{
  "question": "Explain Spring Security authentication."
}
```

**Response:**

```json
{
  "question": "Explain Spring Security authentication.",
  "answer": "Generated response based on retrieved PDF context."
}
```

---

## 💡 Engineering Highlights

This project demonstrates practical implementation of several important software engineering and AI concepts:

- Building an end-to-end Retrieval-Augmented Generation pipeline.
- Integrating locally hosted embedding and language models.
- Designing a semantic retrieval system using vector databases.
- Implementing REST APIs using Spring Boot.
- Managing relational metadata and vector data together.
- Applying chunking and overlapping strategies for document retrieval.
- Separating responsibilities using service and repository layers.
- Connecting a React frontend with an AI-powered backend.

---

## 🔮 Future Enhancements

- Document-specific semantic retrieval.
- Source citations with clickable PDF page references.
- Conversation history persistence.
- Streaming LLM responses for a more interactive experience.
- Advanced chunking strategies and metadata-aware retrieval.
- Hybrid search combining keyword and vector search.
- Cross-encoder reranking for improved retrieval relevance.
- Multi-document question answering.
- User authentication and document access management.
- Retrieval evaluation and feedback-driven optimization.

---

## 👨‍💻 Author

**Ashwanth**

Aspiring AI Engineer | Java | Spring Boot | React | RAG | LLM Integration

---

⭐ If you find this project interesting, consider giving the repository a star!

