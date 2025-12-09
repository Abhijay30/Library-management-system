package com.library.service;

import com.library.dto.BorrowingRequest;
import com.library.dto.BorrowingResponse;
import com.library.model.Book;
import com.library.model.Borrowing;
import com.library.model.Member;
import com.library.repository.BookRepository;
import com.library.repository.BorrowingRepository;
import com.library.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class BorrowingService {
    @Autowired
    private BorrowingRepository borrowingRepository;
    
    @Autowired
    private BookRepository bookRepository;
    
    @Autowired
    private MemberRepository memberRepository;
    
    public BorrowingResponse borrowBook(BorrowingRequest request) {
        Book book = bookRepository.findById(request.getBookId()).orElse(null);
        Member member = memberRepository.findById(request.getMemberId()).orElse(null);
        
        if (book == null || member == null || book.getAvailableCopies() <= 0) {
            return null;
        }
        
        Borrowing borrowing = new Borrowing();
        borrowing.setBook(book);
        borrowing.setMember(member);
        borrowing.setBorrowDate(LocalDate.now());
        borrowing.setDueDate(LocalDate.now().plusWeeks(1));
        borrowing.setReturned(false);
        
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);
        
        borrowing = borrowingRepository.save(borrowing);
        return toResponse(borrowing);
    }
    
    public BorrowingResponse returnBook(Long borrowingId) {
        Borrowing borrowing = borrowingRepository.findById(borrowingId).orElse(null);
        if (borrowing == null || borrowing.getReturned()) {
            return null;
        }
        
        borrowing.setReturned(true);
        borrowing.setReturnDate(LocalDate.now());
        
        Book book = borrowing.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);
        
        borrowing = borrowingRepository.save(borrowing);
        return toResponse(borrowing);
    }
    
    public List<BorrowingResponse> getBorrowingsByBook(Long bookId) {
        return borrowingRepository.findByBookId(bookId).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }
    
    public List<BorrowingResponse> getActiveBorrowings() {
        return borrowingRepository.findByReturnedFalse().stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }
    
    private BorrowingResponse toResponse(Borrowing borrowing) {
        BorrowingResponse response = new BorrowingResponse();
        response.setId(borrowing.getId());
        response.setBookId(borrowing.getBook().getId());
        response.setBookTitle(borrowing.getBook().getTitle());
        response.setBookImageUrl(borrowing.getBook().getImageUrl());
        response.setMemberId(borrowing.getMember().getId());
        response.setMemberName(borrowing.getMember().getName());
        response.setBorrowDate(borrowing.getBorrowDate());
        response.setDueDate(borrowing.getDueDate());
        response.setReturnDate(borrowing.getReturnDate());
        response.setReturned(borrowing.getReturned());
        return response;
    }
}
