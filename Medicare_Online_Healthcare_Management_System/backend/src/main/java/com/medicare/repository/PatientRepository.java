
package com.medicare.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.medicare.entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {
}
