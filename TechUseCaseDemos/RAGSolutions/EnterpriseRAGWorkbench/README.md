# Enterprise 6-RAG & Voice Channel Workbench

## Overview

Zero-dependency browser comparison of all 6 RAG architectures plus Async Workflow, Text Chat, and Real-Time Voice Bot channels across 7 enterprise workflows (`M3.1–M5.3`: Marketing Claims, Finance AP `INV-2`, Hiring Recourse, Supply-Chain `C1 vs C2`, Service Tool Safety, Stale Approval State Locks, and Cross-Function `V-TRIAD`).

## Archetypes Demonstrated Live

0. **Direct / Cache (CAG):** Small verified fact injection (`<30` facts).
1. **Naive Vector (Unfiltered Cosine):** Intentionally omits expiry dates & role ACLs to expose obsolete/restricted traps.
2. **Hybrid Metadata RAG:** Pre-filters `ACTIVE`, `validThrough`, and caller `role` BEFORE BM25 + Cosine Reciprocal Rank Fusion.
3. **Vectorless Tree RAG (PageIndex Style):** Traverses nested section hierarchy (`Section > Subsection`) without splitting exception tables.
4. **GraphRAG Multi-Hop Traversal:** Walks explicit entity-relation edges (`Partner Portal -> Legacy ERP -> HR PII`).
5. **Agentic / Corrective CRAG (`<=2` retries):** Audits retrieval validity before surfacing evidence to Human-in-the-Loop gates.

## Attribution

Created by **Professor Vinaya Sathyanarayana** (`vinallcontact@gmail.com`) as part of [KateelLearningDemosToStudents](https://github.com/VinayaSharada/KateelLearningDemosToStudents).
