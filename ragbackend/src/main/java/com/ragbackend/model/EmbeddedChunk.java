package com.ragbackend.model;

import java.util.List;

public record EmbeddedChunk(
        int chunkIndex,
        int pageNumber,
        String content,
        List<Double> embedding
) {}