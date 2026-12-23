# DocIQ – AI-Powered Document Intelligence

**DocIQ** is an AI-powered document intelligence application that allows users to interact with their PDF documents through natural language. It uses Retrieval-Augmented Generation (RAG) to retrieve relevant information from uploaded documents and generate contextual, evidence-backed responses.

Instead of manually searching through lengthy documents, users can ask questions, explore important information, and receive structured answers with document references.

**Live Demo:** [https://ds-dociq.vercel.app/](https://ds-dociq.vercel.app/)

---

## Features

- **PDF Document Upload:** Upload and process PDF documents through a simple interface.
- **AI-Powered Document Chat:** Ask natural language questions and receive answers based on document content.
- **Retrieval-Augmented Generation (RAG):** Retrieves relevant document chunks before generating responses.
- **Semantic Search:** Uses Google Gemini embeddings to identify contextually relevant information.
- **Evidence-Based Responses:** Provides document references, including page numbers and relevant excerpts.
- **Structured AI Responses:** Supports Markdown formatting for readable answers, including headings, lists, tables and code blocks.
- **General AI Assistance:** Ask general questions even without uploading a document.
- **Insufficient Evidence Handling:** Avoids presenting unsupported information as document facts.
- **Workspace-Based Isolation:** Organizes document retrieval using workspace identifiers.
- **Chat History:** Maintains conversation history within the current browser session.

---

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS |
| AI Framework | LangChain |
| Embedding Model | Google Gemini (`gemini-embedding-001`) |
| Language Model | Groq (`openai/gpt-oss-120b`) |
| Document Processing | PDF extraction and text splitting |
| Vector Storage | LangChain MemoryVectorStore |
| Deployment | Vercel |

---

## How It Works

DocIQ follows a Retrieval-Augmented Generation architecture consisting of two primary pipelines.

### 1. Document Ingestion Pipeline

When a user uploads a PDF, DocIQ processes it through the following stages:

1. **Document Upload:** The PDF is validated and temporarily stored on the server.
2. **Document Loading:** Extracts text and page information from the PDF.
3. **Text Splitting:** Divides extracted content into smaller, overlapping chunks.
4. **Embedding Generation:** Generates vector embeddings using Google Gemini.
5. **Vector Storage:** Stores the document chunks and their metadata in the workspace-specific vector store.
6. **Temporary File Cleanup:** Removes the temporary uploaded file after processing.

### 2. Document Retrieval Pipeline

When a user submits a question, DocIQ follows this workflow:

1. **Query Input:** Receives the user's question and workspace identifier.
2. **Query Embedding:** Converts the question into a vector representation.
3. **Similarity Search:** Retrieves relevant document chunks from the vector store.
4. **Context Preparation:** Organizes retrieved content along with document names and page references.
5. **Answer Generation:** Sends the question and retrieved context to the Groq language model.
6. **Response Generation:** Produces a structured answer grounded in the retrieved document content.
7. **Source References:** Returns relevant document references for display in the chat interface.

### RAG Architecture

```text
                                        (Ingestion Pipeline)
                                            PDF Upload
                                                  |
                                                  v
                                          Document Loader
                                                  |
                                                  v
                                          Document Splitter
                                                  |
                                                  v
                                        Gemini Embeddings
                                                  |
                                                  v
                                            Vector Store
                                                  |
                      (Retrieval Pipeline)        |
                            User Query            |
                                |                 |
                                v                 |
                         Query Embedding          |
                                |                 |
                                v                 |
                        Similarity Search <-------+
                                |
                                v
                        Retrieved Documents
                                |
                                v
                        Context Preparation
                                |
                                v
                            Groq LLM
                                |
                                v
                     Structured AI Response
                                |
                                v
                       Document Citations
                                |
                                v
                            Frontend
```

---

## Project Structure

The project follows a modular structure to separate UI components, API routes, AI configurations and RAG functionality.

```text
src/
├── app/
│    ├── (app)/
│    │    ├── chat/
│    │    └── layout.tsx
│    └── api/
│         ├── ask/
│         ├── ingest/
│         └── clear/
│    
├── components/
│   ├── chat/
│   ├── documents/
│   ├── landing/
│   └── ...
│
├── ai/
│   ├── config/
│   │   ├── embedding.config.ts
│   │   └── chat.model.config.ts
│   ├── rag_components/
│   │   ├── document.loader.ts
│   │   ├── document.splitter.ts
│   │   ├── vector.store.ts
│   │   └── vector.store.retriever.ts
│   ├── pipelines/
│   │   ├── ingestion.pipeline.ts
│   │   └── retrieval.pipeline.ts
│   ├── prompts/
│   └── types/
│
├── lib/
│   ├── chat/
│   └── workspace/
│
└── data/
```

---

## Getting Started

Follow these instructions to run DocIQ locally.

### Prerequisites

- Node.js
- npm
- Google Gemini API key
- Groq API key

### 1. Clone the repository

```bash
git clone https://github.com/DhruvSolanki01259/DocIQ.git

cd DocIQ
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
# Google Gemini Embeddings
GEMINI_EMBEDDING_API_KEY=your_gemini_api_key
GEMINI_EMBEDDING_MODEL=gemini-embedding-001

# Groq Chat Model
GROQ_API_KEY=your_groq_api_key
GROQ_CHAT_MODEL=your_supported_groq_model
```

Replace the placeholder values with your actual API credentials and supported Groq model.

**Important:** Never expose API keys in client-side code or commit environment files containing secrets.

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## AI Models

### Google Gemini Embeddings

DocIQ uses Google's `gemini-embedding-001` model to convert document chunks and user queries into vector representations for semantic retrieval.

### Groq

Groq provides the language model inference used to generate natural language responses from retrieved document context and general questions.

---

## Current Limitations

- PDF documents are currently the only supported document format.
- One PDF is processed per upload request.
- The current in-memory vector store is temporary and is not a persistent production vector database.
- Workspace identifiers are used for organizing retrieval; they are not an authentication or authorization mechanism.
- Chat history is browser-local rather than account-synchronized.
- AI-generated responses may contain inaccuracies and should be verified against the original document.

---


**Built by [Dhruv Solanki](https://github.com/DhruvSolanki01259)**

[Live Demo](https://ds-dociq.vercel.app/) · [GitHub Repository](https://github.com/DhruvSolanki01259/DocIQ)