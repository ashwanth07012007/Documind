
package com.ragbackend.model;

public record RetrievedChunk(
        Long chunkId,
        Long documentId,
        String filename,
        Integer chunkIndex,
        Integer pageNumber,
        String content,
        Double distance
) {}
