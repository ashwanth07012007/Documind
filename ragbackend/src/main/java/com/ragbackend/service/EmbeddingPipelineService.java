package com.ragbackend.service;

import com.ragbackend.model.EmbeddedChunk;
import com.ragbackend.model.TextChunk;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class EmbeddingPipelineService {

    private final EmbeddingService embeddingService;

    public EmbeddingPipelineService(
            EmbeddingService embeddingService
    ) {
        this.embeddingService = embeddingService;
    }

    public List<EmbeddedChunk> generateEmbeddings(
            List<TextChunk> chunks
    ) {

        List<EmbeddedChunk> embeddedChunks =
                new ArrayList<>();

        for (TextChunk chunk : chunks) {

            List<Double> embedding =
                    embeddingService.generateEmbedding(
                            chunk.content()
                    );

            EmbeddedChunk embeddedChunk =
                    new EmbeddedChunk(
                            chunk.chunkIndex(),
                            chunk.pageNumber(),
                            chunk.content(),
                            embedding
                    );

            embeddedChunks.add(embeddedChunk);
        }

        return embeddedChunks;
    }
}