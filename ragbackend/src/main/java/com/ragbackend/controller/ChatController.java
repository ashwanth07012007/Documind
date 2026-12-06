
package com.ragbackend.controller;

import com.ragbackend.service.RAGService;

import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    private final RAGService ragService;

    public ChatController(RAGService ragService) {
        this.ragService = ragService;
    }

    @PostMapping("/ask")
    public Map<String, String> askQuestion(
            @RequestBody Map<String, String> request
    ) {

        String question = request.get("question");

        if (question == null || question.isBlank()) {
            throw new IllegalArgumentException(
                    "Question cannot be empty"
            );
        }

        String answer = ragService.askQuestion(question);

        return Map.of(
                "question", question,
                "answer", answer
        );
    }
}
