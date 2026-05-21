package com.campus.backend_gn.land;

import com.campus.backend_gn.member.VillageMember;
import com.campus.backend_gn.member.VillageMemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class LandService {
    @Autowired
    private LandRepository landRepository;
    
    @Autowired
    private VillageMemberRepository memberRepository;

    public List<Land> getAllLands() {
        return landRepository.findAll();
    }

    public Optional<Land> getLandById(Long id) {
        return landRepository.findById(id);
    }

    public Land saveLand(LandDTO landDTO) {
        Land land = new Land();
        if (landDTO.getId() != null) {
            land = landRepository.findById(landDTO.getId()).orElse(new Land());
        }
        
        land.setName(landDTO.getName());
        land.setArea(landDTO.getArea());
        land.setCategory(LandCategory.valueOf(landDTO.getCategory()));
        
        // Handle member assignment
        if (landDTO.getMemberId() != null) {
            VillageMember member = memberRepository.findById(landDTO.getMemberId()).orElse(null);
            land.setMember(member);
        } else {
            land.setMember(null);
        }
        
        return landRepository.save(land);
    }

    public void deleteLand(Long id) {
        landRepository.deleteById(id);
    }
}
