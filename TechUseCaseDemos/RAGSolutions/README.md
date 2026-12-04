# RAG Solutions - Demo Collection

Browser-based demonstrations of different RAG (Retrieval-Augmented Generation) architectures with voice integration.

## Quick Start

```bash
# Text-based RAG
open TechUseCaseDemos/RAGSolutions/StandardRAG/index.html

# Voice RAG
open TechUseCaseDemos/RAGSolutions/VoiceStandardRAG/index.html
```

## What You'll Learn

- **RAG Fundamentals**: How retrieval-augmented generation works
- **Architecture Comparison**: Text, Graph, and Index-based RAG
- **Voice Integration**: Speech-to-Text and Text-to-Speech pipelines
- **Document Processing**: Keyword matching and indexing strategies
- **Knowledge Representation**: Graph structures and inverted indices

## Available Demos

| Demo | Type | Document Upload | Voice I/O | Key Feature |
|------|------|-----------------|-----------|-------------|
| [Enterprise 6-RAG Workbench](EnterpriseRAGWorkbench/) | Multi-Archetype + Channels | ✅ | ✅ | Compares CAG, Naive Vector, Hybrid BM25+Cosine, PageIndex Tree, GraphRAG, CRAG & Voice Echo across 7 enterprise cases |
| [Standard RAG](StandardRAG/) | Text-based | ✅ | ❌ | Keyword retrieval |
| [Graph RAG](GraphRAG/) | Graph-based | ❌ | ❌ | Knowledge traversal |
| [PageIndex RAG](PageIndexRAG/) | Index-based | ✅ | ❌ | Precise citations |
| [Voice Standard RAG](VoiceStandardRAG/) | Voice + Text RAG | ✅ | ✅ | Voice pipeline |
| [Voice Graph RAG](VoiceGraphRAG/) | Voice + Graph | ❌ | ✅ | Voice + reasoning |
| [Voice PageIndex RAG](VoicePageIndexRAG/) | Voice + Index | ✅ | ✅ | Voice + citations |

## Demo Types

### Standard RAG
- Retrieves text chunks from document store
- Uses keyword matching for retrieval
- Supports custom document upload
- Best for: General QA, document summarization

### Graph RAG
- Stores information as knowledge graph
- Traverses relationships for reasoning
- Predefined knowledge graph
- Best for: Multi-hop reasoning, structured data

### PageIndex RAG
- Indexes content by page/location
- Precise citation with page numbers
- Document upload with citation tracking
- Best for: Fact verification, academic papers

### Voice RAG Variants
All three RAG types have voice-enabled versions with:
- **STT**: Speech-to-Text for voice input
- **TTS**: Text-to-Speech for spoken output
- **Full pipeline**: Voice → RAG → Voice

## How to Use in Real Life

### Document QA System
- Upload company documents to the RAG system
- Ask questions about policies, procedures, contracts
- Get cited answers with source references

### Voice Assistant
- Use Voice RAG for hands-free document queries
- Ideal for accessibility scenarios
- Voice-enabled knowledge base search

### Knowledge Management
- Build knowledge graphs for domains
- Enable multi-hop reasoning over relationships
- Support complex query answering

## How to Extend

### Add New Documents
1. Click "Load Knowledge Base" or "Upload Document"
2. Add your .txt files
3. Ask questions about the content

### Extend Knowledge Graph
1. Modify `graph.nodes` and `graph.edges` in app.js
2. Add new entity types and relationships
3. Implement new traversal algorithms

### Customize Responses
1. Modify the `generate()` function
2. Add domain-specific response templates
3. Integrate with LLM APIs for better generation

## Related Courses
- [NLP Course Catalog](../CourseCatalogs/NLP/)
- [Data Mining Course Catalog](../CourseCatalogs/DataMining/)

## Technical Details
- **Frontend**: Vanilla JavaScript, no dependencies
- **Speech**: Web Speech API (Chrome/Edge)
- **Storage**: localStorage for documents
- **Compatibility**: Modern browsers with ES6 support

## Business decision

Use this demo to make the central decision in RAG Solutions - Demo Collection explicit, surface the key trade-offs, and decide how you would adapt the workflow, assumptions, or outputs in your own context.

## What you can enhance on your own

- Add your own scenarios, datasets, thresholds, stakeholder views, or decision rules once the base workflow is clear.
- Add exports, approvals, exception routes, or facilitator prompts if you want to use the demo beyond a classroom walkthrough.
- Extend the demo with organization-specific terminology or visuals while keeping the core decision logic easy to inspect.

## How to adapt this demo to your use case

- Replace the sample assumptions, data, or examples with sanitized inputs from your own organization or course context.
- Revalidate thresholds, metrics, and interpretations with the relevant domain owners before operational use.
- Keep the demo as a decision-support and learning aid until the workflow is tested end to end in your setting.
