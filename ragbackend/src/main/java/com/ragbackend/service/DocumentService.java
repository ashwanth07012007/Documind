
package com.ragbackend.service;

import com.ragbackend.entity.Document;
import com.ragbackend.model.EmbeddedChunk;
import com.ragbackend.repository.DocumentRepository;
import com.ragbackend.repository.DocumentChunkRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;
    private final DocumentChunkRepository chunkRepository;

    public DocumentService(
            DocumentRepository documentRepository,
            DocumentChunkRepository chunkRepository
    ) {
        this.documentRepository = documentRepository;
        this.chunkRepository = chunkRepository;
    }

    @Transactional
    public Document saveDocument(
            String filename,
            Long fileSize,
            Integer totalPages,
            List<EmbeddedChunk> embeddedChunks
    ) {

        // 1. Create document entity
        Document document = new Document();

        document.setFilename(filename);
        document.setFileSize(fileSize);
        document.setTotalPages(totalPages);
        document.setTotalChunks(embeddedChunks.size());

        // 2. Save document
        Document savedDocument =
                documentRepository.save(document);

        // 3. Get generated document ID
        Long documentId = savedDocument.getId();

        // 4. Save all chunks and embeddings
        chunkRepository.saveAll(
                documentId,
                embeddedChunks
        );

        return savedDocument;
    }
}
