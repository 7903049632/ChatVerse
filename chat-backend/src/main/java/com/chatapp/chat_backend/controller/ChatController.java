package com.chatapp.chat_backend.controller;

import com.chatapp.chat_backend.model.Chat;
import com.chatapp.chat_backend.repository.ChatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/api/chats")
public class ChatController {

    @Autowired
    private ChatRepository chatRepository;

    // ✅ Get all chats
    @GetMapping
    public List<Chat> getAllChats() {
        return chatRepository.findAll();
    }

    // ✅ Create a new chat
    @PostMapping
    public Chat createChat(@RequestBody Chat chat) {
        return chatRepository.save(chat);
    }

    // ✅ Update a chat by ID
    @PutMapping("/{id}")
    public Chat updateChat(@PathVariable Long id, @RequestBody Chat newData) {
        return chatRepository.findById(id)
                .map(chat -> {
                    chat.setSender(newData.getSender());
                    chat.setMessage(newData.getMessage());
                    return chatRepository.save(chat);
                })
                .orElse(null);
    }

    // ✅ Delete a chat by ID
    @DeleteMapping("/{id}")
    public void deleteChat(@PathVariable Long id) {
        chatRepository.deleteById(id);
    }
}
