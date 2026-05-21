package com.campus.backend_gn.dailynote;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AdminDailyNoteService {
    @Autowired
    private AdminDailyNoteRepository noteRepository;

    public List<AdminDailyNote> getAllNotes() {
        return noteRepository.findAll();
    }

    public Optional<AdminDailyNote> getNoteById(Long id) {
        return noteRepository.findById(id);
    }

    public AdminDailyNote saveNote(AdminDailyNote note) {
        return noteRepository.save(note);
    }

    public void deleteNote(Long id) {
        noteRepository.deleteById(id);
    }
}
