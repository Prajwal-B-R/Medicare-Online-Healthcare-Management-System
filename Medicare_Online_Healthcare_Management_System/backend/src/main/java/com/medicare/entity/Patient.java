
package com.medicare.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String email;
    private String disease;
}
