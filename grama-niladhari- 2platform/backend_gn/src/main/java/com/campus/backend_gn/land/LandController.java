package com.campus.backend_gn.land;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin/lands")
public class LandController {
    @Autowired
    private LandService landService;

    @GetMapping
    public List<Land> getAllLands() {
        return landService.getAllLands();
    }

    @GetMapping("/{id}")
    public Optional<Land> getLandById(@PathVariable Long id) {
        return landService.getLandById(id);
    }

    @PostMapping
    public Land createLand(@RequestBody LandDTO landDTO) {
        return landService.saveLand(landDTO);
    }

    @PutMapping("/{id}")
    public Land updateLand(@PathVariable Long id, @RequestBody LandDTO landDTO) {
        landDTO.setId(id);
        return landService.saveLand(landDTO);
    }

    @DeleteMapping("/{id}")
    public void deleteLand(@PathVariable Long id) {
        landService.deleteLand(id);
    }
}
