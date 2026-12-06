
package com.ragbackend.model;

public record TextChunk(
        int chunkIndex,
        int pageNumber,
        String content
) {
}
