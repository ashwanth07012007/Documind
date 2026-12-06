
package com.ragbackend.service;

import com.ragbackend.model.RetrievedChunk;
import com.ragbackend.repository.DocumentChunkRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RAGService {

    private final EmbeddingService embeddingService;
    private final DocumentChunkRepository chunkRepository;
    private final PromptBuilderService promptBuilderService;
    private final LLMService llmService;

    public RAGService(
            EmbeddingService embeddingService,
            DocumentChunkRepository chunkRepository,
            PromptBuilderService promptBuilderService,
            LLMService llmService
    ) {
        this.embeddingService = embeddingService;
        this.chunkRepository = chunkRepository;
        this.promptBuilderService = promptBuilderService;
        this.llmService = llmService;
    }

    public String askQuestion(String question) {

        // 1. Generate question embedding
        List<Double> queryEmbedding =
                embeddingService.generateEmbedding(question);

        // 2. Retrieve relevant PDF chunks
        List<RetrievedChunk> retrievedChunks =
                chunkRepository.searchSimilarChunks(
                        queryEmbedding,
                        5
                );

        if (retrievedChunks.isEmpty()) {
            return "No relevant information was found in the uploaded PDFs.";
        }

        // 3. Build prompt using retrieved context
        String prompt =
                promptBuilderService.buildPrompt(
                        question,
                        retrievedChunks
                );

        // 4. Generate answer using LLM
        return llmService.generateAnswer(prompt);
    }
}
