/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.springframework.data.jpa.repository.JpaRepository
 *  org.springframework.stereotype.Repository
 *  portfolio.entity.ContactMessage
 *  portfolio.repository.ContactRepository
 */
package portfolio.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import portfolio.entity.ContactMessage;

@Repository
public interface ContactRepository
extends JpaRepository<ContactMessage, Long> {
}

