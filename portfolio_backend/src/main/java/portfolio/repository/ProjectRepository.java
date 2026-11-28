/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.springframework.data.jpa.repository.JpaRepository
 *  org.springframework.stereotype.Repository
 *  portfolio.entity.Project
 *  portfolio.repository.ProjectRepository
 */
package portfolio.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import portfolio.entity.Project;

@Repository
public interface ProjectRepository
extends JpaRepository<Project, Long> {
}

