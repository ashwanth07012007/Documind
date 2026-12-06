
package com.ragbackend.controller;
import com.ragbackend.entity.Document;
import com.ragbackend.model.EmbeddedChunk;
import com.ragbackend.model.TextChunk;
import com.ragbackend.repository.DocumentChunkRepository;
import com.ragbackend.repository.DocumentRepository;
import com.ragbackend.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/documents")
@CrossOrigin(origins = "http://localhost:5173")
public class DocumentController {
    private final PdfTextExtractor pdfTextExtractor;
    private final TextChunker textChunker;
    private final EmbeddingPipelineService embeddingPipelineService;
    @Autowired
    private DocumentRepository documentRepository;
    private final DocumentService documentService;

    public DocumentController(PdfTextExtractor pdfTextExtractor, DocumentService documentService, TextChunker textChunker, EmbeddingPipelineService embeddingPipelineService) {
        this.pdfTextExtractor = pdfTextExtractor;
        this.textChunker = textChunker;
        this.embeddingPipelineService=embeddingPipelineService;
        this.documentService = documentService;
    }


    @Autowired
    private EmbeddingService embeddingService;

    @GetMapping("/test-embedding")
    public Map<String, Object> testEmbedding() {

        List<Double> embedding =
                embeddingService.generateEmbedding(
                        "Spring Boot is a Java backend framework."
                );

        return Map.of(
                "dimensions", embedding.size(),
                "embeddingPreview", embedding.subList(0, 5)
        );
    }

    @PostMapping(
            value = "/upload",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<?> uploadDocument(
            @RequestParam("file") MultipartFile file) {

        try {
            // 1. Check whether a file was provided
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Please select a file."));
            }

            // 2. Check the filename extension
            String filename = file.getOriginalFilename();

            if (filename == null ||
                    !filename.toLowerCase().endsWith(".pdf")) {

                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Only PDF files are allowed."));
            }

            // 3. Check MIME type
            if (!MediaType.APPLICATION_PDF_VALUE.equals(file.getContentType())) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Invalid PDF content type."));
            }

            // 4. Check the PDF file signature
            byte[] signature = new byte[5];

            try (var inputStream = file.getInputStream()) {
                int bytesRead = inputStream.read(signature);

                if (bytesRead != 5 ||
                        !new String(signature).equals("%PDF-")) {

                    return ResponseEntity.badRequest()
                            .body(Map.of("error", "File content is not a valid PDF."));
                }
            }


// 1. Extract text from PDF
            List<String> pages =
                    pdfTextExtractor.extractPages(file.getBytes());

// 2. Create chunks
            List<TextChunk> chunks =
                    textChunker.createChunks(pages);

// 3. Check whether PDF contains extractable text
            if (chunks.isEmpty()) {
                return ResponseEntity.badRequest()
                        .body(Map.of(
                                "error",
                                "No extractable text found in this PDF."
                        ));
            }

// 4. Generate embeddings
            List<EmbeddedChunk> embeddedChunks =
                    embeddingPipelineService.generateEmbeddings(chunks);

// 5. Save document and all embedded chunks
            Document savedDocument = documentService.saveDocument(
                    file.getOriginalFilename(),
                    file.getSize(),
                    pages.size(),
                    embeddedChunks
            );

// 6. Return success response
            return ResponseEntity.ok(
                    Map.of(
                            "message", "PDF uploaded and embeddings stored successfully",
                            "documentId", savedDocument.getId(),
                            "filename", savedDocument.getFilename(),
                            "totalPages", savedDocument.getTotalPages(),
                            "totalChunks", savedDocument.getTotalChunks(),
                            "embeddingDimensions", 768
                    )
            );


        } catch (IOException exception) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Could not read uploaded file."));
        }
    }

    @Autowired
    private DocumentChunkRepository chunkRepository;


    @GetMapping("/test-vector-storage")
    public Map<String, Object> testVectorStorage() {

        // 1. Generate embedding
        List<Double> embedding =
                embeddingService.generateEmbedding(
                        "Java is an object oriented programming language."
                );

        // 2. Create an EmbeddedChunk
        EmbeddedChunk chunk = new EmbeddedChunk(
                0,
                1,
                "Java is an object oriented programming language.",
                embedding
        );

        // 3. Create a document
        Document document = new Document();

        document.setFilename("test-document.pdf");
        document.setFileSize(1024L);
        document.setTotalPages(1);
        document.setTotalChunks(1);

        // 4. Save document into PostgreSQL
        Document savedDocument =
                documentRepository.save(document);

        // 5. Get the automatically generated ID
        Long documentId = savedDocument.getId();

        System.out.println("Saved document ID: " + documentId);

        // 6. Save chunks using the actual document ID
        chunkRepository.saveAll(
                documentId,
                List.of(chunk)
        );

        return Map.of(
                "message", "Document and vector stored successfully",
                "documentId", documentId,
                "dimensions", embedding.size()
        );
    }
}
