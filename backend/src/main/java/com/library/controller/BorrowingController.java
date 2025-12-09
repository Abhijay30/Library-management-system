package com.library.controller;

import com.library.dto.BorrowingRequest;
import com.library.dto.BorrowingResponse;
import com.library.service.BorrowingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/borrowings")
@CrossOrigin(origins = "http://localhost:3000")
public class BorrowingController {
    @Autowired
    private BorrowingService borrowingService;
    
    @PostMapping("/borrow")
    public ResponseEntity<BorrowingResponse> borrowBook(@RequestBody BorrowingRequest request) {
        BorrowingResponse response = borrowingService.borrowBook(request);
        return response != null ? ResponseEntity.ok(response) : ResponseEntity.badRequest().build();
    }
    
    @PutMapping("/{id}/return")
    public ResponseEntity<BorrowingResponse> returnBook(@PathVariable Long id) {
        BorrowingResponse response = borrowingService.returnBook(id);
        return response != null ? ResponseEntity.ok(response) : ResponseEntity.notFound().build();
    }
    
    @GetMapping("/book/{bookId}")
    public List<BorrowingResponse> getBorrowingsByBook(@PathVariable Long bookId) {
        return borrowingService.getBorrowingsByBook(bookId);
    }
    
    @GetMapping("/active")
    public List<BorrowingResponse> getActiveBorrowings() {
        return borrowingService.getActiveBorrowings();
    }
}
