package com.library.service;

import com.library.model.Member;
import com.library.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class MemberService {
    @Autowired
    private MemberRepository memberRepository;
    
    public List<Member> getAllMembers() {
        return memberRepository.findAll();
    }
    
    public Member getMemberById(Long id) {
        return memberRepository.findById(id).orElse(null);
    }
    
    public Member createMember(Member member) {
        return memberRepository.save(member);
    }
    
    public Member updateMember(Long id, Member memberDetails) {
        Member member = memberRepository.findById(id).orElse(null);
        if (member != null) {
            member.setName(memberDetails.getName());
            member.setEmail(memberDetails.getEmail());
            member.setPhone(memberDetails.getPhone());
            member.setMembershipDate(memberDetails.getMembershipDate());
            member.setActive(memberDetails.getActive());
            member.setProfilePicture(memberDetails.getProfilePicture());
            return memberRepository.save(member);
        }
        return null;
    }
    
    public boolean deleteMember(Long id) {
        try {
            Member member = memberRepository.findById(id).orElse(null);
            if (member == null) {
                return false;
            }
            memberRepository.deleteById(id);
            return true;
        } catch (Exception e) {
            // If there are borrowing records, we can't delete
            return false;
        }
    }
}
