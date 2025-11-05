package com.chatapp.chat_backend.service;

import com.chatapp.chat_backend.model.Chat;
import com.chatapp.chat_backend.repository.ChatRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ChatService {
    private final ChatRepository repo;

    public ChatService(ChatRepository repo) { this.repo = repo; }

    public Chat create(Chat chat) { return repo.save(chat); }

    public List<Chat> findAll() { return repo.findAll(); }

    public Optional<Chat> findById(Long id) { return repo.findById(id); }

    public Chat update(Long id, Chat newData) {
        return repo.findById(id).map(c -> {
            c.setSender(newData.getSender());
            c.setMessage(newData.getMessage());
            return repo.save(c);
        }).orElse(null);
    }

    public boolean delete(Long id) {
        if (!repo.existsById(id)) return false;
        repo.deleteById(id);
        return true;
    }
}
