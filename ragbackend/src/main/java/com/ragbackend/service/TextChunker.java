
package com.ragbackend.service;

import com.ragbackend.model.TextChunk;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class TextChunker {

    private static final int CHUNK_SIZE = 1000;
    private static final int CHUNK_OVERLAP = 150;

    public List<TextChunk> createChunks(List<String> pages) {

        List<TextChunk> chunks = new ArrayList<>();

        int chunkIndex = 0;

        for (int pageIndex = 0; pageIndex < pages.size(); pageIndex++) {

            String text = pages.get(pageIndex);

            if (text == null || text.isBlank()) {
                continue;
            }

            int start = 0;

            while (start < text.length()) {

                int end = Math.min(
                        start + CHUNK_SIZE,
                        text.length()
                );

                // Prefer ending at a word boundary
                if (end < text.length()) {

                    int lastSpace = text.lastIndexOf(' ', end);

                    if (lastSpace > start) {
                        end = lastSpace;
                    }
                }

                String content = text.substring(start, end).trim();

                if (!content.isBlank()) {

                    TextChunk chunk = new TextChunk(
                            chunkIndex++,
                            pageIndex + 1,
                            content
                    );

                    chunks.add(chunk);
                }

                // Stop when the complete page is processed
                if (end == text.length()) {
                    break;
                }

                // Move forward while retaining overlap
                start = end - CHUNK_OVERLAP;
            }
        }

        return chunks;
    }
}
