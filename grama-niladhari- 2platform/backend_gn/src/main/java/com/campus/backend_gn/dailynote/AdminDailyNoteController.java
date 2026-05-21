package com.campus.backend_gn.dailynote;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin/daily-notes")
public class AdminDailyNoteController {
    @Autowired
    private AdminDailyNoteService noteService;

    @GetMapping
    public List<AdminDailyNote> getAllNotes() {
        return noteService.getAllNotes();
    }

    @GetMapping("/{id}")
    public Optional<AdminDailyNote> getNoteById(@PathVariable Long id) {
        return noteService.getNoteById(id);
    }

    @PostMapping
    public AdminDailyNote createNote(@RequestBody AdminDailyNote note) {
        return noteService.saveNote(note);
    }

    @PutMapping("/{id}")
    public AdminDailyNote updateNote(@PathVariable Long id, @RequestBody AdminDailyNote note) {
        note.setId(id);
        return noteService.saveNote(note);
    }

    @DeleteMapping("/{id}")
    public void deleteNote(@PathVariable Long id) {
        noteService.deleteNote(id);
    }
}
