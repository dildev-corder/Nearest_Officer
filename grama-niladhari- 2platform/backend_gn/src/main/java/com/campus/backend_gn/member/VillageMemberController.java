package com.campus.backend_gn.member;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/admin/members")
public class VillageMemberController {
    @Autowired
    private VillageMemberService memberService;

    @GetMapping
    public List<VillageMember> getAllMembers() {
        return memberService.getAllMembers();
    }

    @GetMapping("/{id}")
    public Optional<VillageMember> getMemberById(@PathVariable Long id) {
        return memberService.getMemberById(id);
    }

    @PostMapping
    public VillageMember createMember(@RequestBody VillageMember member) {
        return memberService.saveMember(member);
    }

    @PutMapping("/{id}")
    public VillageMember updateMember(@PathVariable Long id, @RequestBody VillageMember member) {
        member.setId(id);
        return memberService.saveMember(member);
    }

    @DeleteMapping("/{id}")
    public void deleteMember(@PathVariable Long id) {
        memberService.deleteMember(id);
    }
}
