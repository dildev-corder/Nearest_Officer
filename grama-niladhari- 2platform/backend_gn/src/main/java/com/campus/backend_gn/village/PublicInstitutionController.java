package com.campus.backend_gn.village;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/public-institutions")
public class PublicInstitutionController {

    private final PublicInstitutionRepository publicInstitutionRepository;

    public PublicInstitutionController(PublicInstitutionRepository publicInstitutionRepository) {
        this.publicInstitutionRepository = publicInstitutionRepository;
    }

    @GetMapping
    public ResponseEntity<List<PublicInstitution>> getAllInstitutions() {
        List<PublicInstitution> institutions = publicInstitutionRepository.findAll();
        return ResponseEntity.ok(institutions);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PublicInstitution> getInstitutionById(@PathVariable Long id) {
        return publicInstitutionRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PublicInstitution> createInstitution(@RequestBody PublicInstitution institution) {
        PublicInstitution saved = publicInstitutionRepository.save(institution);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PublicInstitution> updateInstitution(
            @PathVariable Long id,
            @RequestBody PublicInstitution institution) {
        return publicInstitutionRepository.findById(id)
                .map(existing -> {
                    existing.setName(institution.getName());
                    existing.setType(institution.getType());
                    existing.setAddress(institution.getAddress());
                    existing.setContactNumber(institution.getContactNumber());
                    existing.setDescription(institution.getDescription());
                    PublicInstitution updated = publicInstitutionRepository.save(existing);
                    return ResponseEntity.ok(updated);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteInstitution(@PathVariable Long id) {
        if (publicInstitutionRepository.existsById(id)) {
            publicInstitutionRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/by-type/{type}")
    public ResponseEntity<List<PublicInstitution>> getInstitutionsByType(@PathVariable String type) {
        List<PublicInstitution> institutions = publicInstitutionRepository.findByType(type);
        return ResponseEntity.ok(institutions);
    }
}
