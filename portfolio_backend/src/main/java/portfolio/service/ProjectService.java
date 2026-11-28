/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  org.springframework.stereotype.Service
 *  portfolio.entity.Project
 *  portfolio.repository.ProjectRepository
 *  portfolio.service.ProjectService
 */
package portfolio.service;

import java.util.List;
import org.springframework.stereotype.Service;
import portfolio.entity.Project;
import portfolio.repository.ProjectRepository;

@Service
public class ProjectService {
    private final ProjectRepository projectRepository;

    public ProjectService(ProjectRepository projectRepository) {
        this.projectRepository = projectRepository;
    }

    public List<Project> getAllProjects() {
        return this.projectRepository.findAll();
    }
}

