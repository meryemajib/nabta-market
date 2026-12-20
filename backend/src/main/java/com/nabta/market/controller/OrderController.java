
package com.nabta.market.controller;

import com.nabta.market.dto.OrderDtos.*;
import com.nabta.market.entity.Order;
import com.nabta.market.entity.OrderItem;
import com.nabta.market.entity.Product;
import com.nabta.market.repository.OrderRepository;
import com.nabta.market.repository.ProductRepository;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderRepository orders;
    private final ProductRepository products;

    public OrderController(OrderRepository orders, ProductRepository products) {
        this.orders = orders;
        this.products = products;
    }

    @PostMapping
    public Order create(
            @Valid @RequestBody CreateOrderRequest req,
            Authentication authentication) {

        String email = authentication.getName();

        Order order = Order.builder()
                .customerName(req.customerName())
                .phone(req.phone())
                .address(req.address())
                .city(req.city())
                .userEmail(email)
                .status("PENDING")
                .build();

        double total = 0;

        for (OrderItemRequest it : req.items()) {
            Product p = products.findById(it.productId())
                    .orElseThrow(() -> new ResponseStatusException(
                            HttpStatus.BAD_REQUEST,
                            "Unknown product: " + it.productId()));

            OrderItem item = OrderItem.builder()
                    .productId(p.getId())
                    .productName(p.getName())
                    .unitPrice(p.getPrice())
                    .qty(it.qty())
                    .build();

            total += p.getPrice() * it.qty();
            order.addItem(item);
        }

        order.setTotal(total);
        return orders.save(order);
    }

    @GetMapping("/{id}")
    public Order one(
            @PathVariable Long id,
            Authentication authentication) {

        Order order = orders.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Order not found"));

        if (!order.getUserEmail().equals(authentication.getName())) {
            throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Order not found");
        }

        return order;
    }

    @GetMapping
    public List<Order> byUser(Authentication authentication) {
        return orders.findByUserEmailOrderByCreatedAtDesc(
                authentication.getName());
    }
}
