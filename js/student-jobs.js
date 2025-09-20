// Enhanced Student Job Search and Application System

// Global variables for job search
let currentJobSearchFilters = {
    search: '',
    type: '',
    location: '',
    department: '',
    page: 1,
    limit: 10
};

let currentJobs = [];
let jobApplications = [];
let applicationStats = {};

// Initialize job search functionality
function initializeJobSearch() {
    loadJobApplications();
    loadApplicationStats();
    setupJobSearchEventListeners();
}

// Setup event listeners for job search
function setupJobSearchEventListeners() {
    // Search input
    const searchInput = document.getElementById('jobSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(handleJobSearch, 500));
    }

    // Filter dropdowns
    const typeFilter = document.getElementById('jobTypeFilter');
    if (typeFilter) {
        typeFilter.addEventListener('change', handleJobSearch);
    }

    const locationFilter = document.getElementById('jobLocationFilter');
    if (locationFilter) {
        locationFilter.addEventListener('change', handleJobSearch);
    }

    const departmentFilter = document.getElementById('jobDepartmentFilter');
    if (departmentFilter) {
        departmentFilter.addEventListener('change', handleJobSearch);
    }

    // Pagination
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('pagination-btn')) {
            const page = parseInt(e.target.dataset.page);
            if (page && page !== currentJobSearchFilters.page) {
                currentJobSearchFilters.page = page;
                handleJobSearch();
            }
        }
    });
}

// Debounce function for search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle job search
async function handleJobSearch() {
    const searchInput = document.getElementById('jobSearchInput');
    const typeFilter = document.getElementById('jobTypeFilter');
    const locationFilter = document.getElementById('jobLocationFilter');
    const departmentFilter = document.getElementById('jobDepartmentFilter');

    // Update filters
    currentJobSearchFilters.search = searchInput ? searchInput.value : '';
    currentJobSearchFilters.type = typeFilter ? typeFilter.value : '';
    currentJobSearchFilters.location = locationFilter ? locationFilter.value : '';
    currentJobSearchFilters.department = departmentFilter ? departmentFilter.value : '';
    currentJobSearchFilters.page = 1; // Reset to first page on new search

    await loadJobs();
}

// Load jobs from API
async function loadJobs() {
    try {
        const queryParams = new URLSearchParams();
        Object.keys(currentJobSearchFilters).forEach(key => {
            if (currentJobSearchFilters[key]) {
                queryParams.append(key, currentJobSearchFilters[key]);
            }
        });

        const response = await apiCall(`/api/jobs?${queryParams.toString()}`);
        
        if (response && response.jobs) {
            currentJobs = response.jobs;
            renderJobSearchResults(response.jobs, response.pagination);
        } else {
            console.error('Invalid response format:', response);
            showNotification('Failed to load jobs', 'error');
        }
    } catch (error) {
        console.error('Error loading jobs:', error);
        showNotification('Failed to load jobs. Please try again.', 'error');
        
        // Fallback to mock data for demo
        loadMockJobs();
    }
}

// Load mock jobs for demo purposes
function loadMockJobs() {
    const mockJobs = [
        {
            id: '1',
            title: 'Software Developer',
            company: 'TechCorp Inc.',
            type: 'Full-time',
            location: 'New York, NY',
            salary: '$70,000 - $90,000',
            description: 'We are looking for a skilled software developer to join our team...',
            requirements: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
            skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'Git'],
            experience: '2-4 years',
            education: 'Bachelor\'s degree in Computer Science',
            department: ['Computer Science', 'Information Technology'],
            status: 'Open',
            applicationCount: 45,
            views: 120,
            tags: ['Remote', 'Entry Level', 'Startup'],
            priority: 'normal',
            createdAt: new Date().toISOString(),
            deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: '2',
            title: 'Data Analyst',
            company: 'DataTech Solutions',
            type: 'Full-time',
            location: 'San Francisco, CA',
            salary: '$60,000 - $80,000',
            description: 'Join our data team to analyze business metrics and create insights...',
            requirements: ['Python', 'SQL', 'Tableau', 'Statistics'],
            skills: ['Python', 'SQL', 'Tableau', 'Statistics', 'Excel'],
            experience: '1-3 years',
            education: 'Bachelor\'s degree in Data Science or related field',
            department: ['Computer Science', 'Mathematics', 'Statistics'],
            status: 'Open',
            applicationCount: 32,
            views: 89,
            tags: ['Analytics', 'Remote', 'Growth'],
            priority: 'high',
            createdAt: new Date().toISOString(),
            deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000).toISOString()
        },
        {
            id: '3',
            title: 'UX Designer',
            company: 'DesignStudio',
            type: 'Part-time',
            location: 'Los Angeles, CA',
            salary: '$50,000 - $70,000',
            description: 'Create amazing user experiences for our digital products...',
            requirements: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping'],
            skills: ['Figma', 'Adobe Creative Suite', 'User Research', 'Prototyping', 'HTML/CSS'],
            experience: '2-5 years',
            education: 'Bachelor\'s degree in Design or related field',
            department: ['Design', 'Computer Science'],
            status: 'Open',
            applicationCount: 28,
            views: 76,
            tags: ['Design', 'Creative', 'Remote'],
            priority: 'normal',
            createdAt: new Date().toISOString(),
            deadline: new Date(Date.now() + 25 * 24 * 60 * 60 * 1000).toISOString()
        }
    ];

    currentJobs = mockJobs;
    renderJobSearchResults(mockJobs, { current: 1, total: 1, count: mockJobs.length });
}

// Render job search results
function renderJobSearchResults(jobs, pagination) {
    const resultsContainer = document.getElementById('jobSearchResults');
    if (!resultsContainer) return;

    if (jobs.length === 0) {
        resultsContainer.innerHTML = `
            <div class="no-results">
                <div class="no-results-icon">
                    <i class="fas fa-search"></i>
                </div>
                <h3>No jobs found</h3>
                <p>Try adjusting your search criteria or filters</p>
                <button class="btn btn-primary" onclick="clearJobFilters()">
                    <i class="fas fa-refresh"></i> Clear Filters
                </button>
            </div>
        `;
        return;
    }

    resultsContainer.innerHTML = jobs.map(job => renderJobCard(job)).join('');

    // Render pagination
    renderJobPagination(pagination);
}

// Render individual job card
function renderJobCard(job) {
    const isApplied = jobApplications.some(app => app.jobId && app.jobId.id === job.id);
    const deadline = job.deadline ? new Date(job.deadline).toLocaleDateString() : 'No deadline';
    const postedDate = new Date(job.createdAt).toLocaleDateString();

    return `
        <div class="job-card ${isApplied ? 'applied' : ''}" data-job-id="${job.id}">
            <div class="job-card-header">
                <div class="job-title-section">
                    <h3 class="job-title">${job.title}</h3>
                    <div class="job-company">
                        <i class="fas fa-building"></i>
                        <span>${job.company}</span>
                    </div>
                </div>
                <div class="job-status-section">
                    ${isApplied ? `
                        <span class="applied-badge">
                            <i class="fas fa-check-circle"></i>
                            Applied
                        </span>
                    ` : ''}
                    <span class="job-priority ${job.priority}">
                        ${job.priority === 'high' ? 'Featured' : job.priority === 'urgent' ? 'Urgent' : 'Normal'}
                    </span>
                </div>
            </div>

            <div class="job-card-body">
                <div class="job-meta">
                    <div class="job-meta-item">
                        <i class="fas fa-briefcase"></i>
                        <span>${job.type}</span>
                    </div>
                    <div class="job-meta-item">
                        <i class="fas fa-map-marker-alt"></i>
                        <span>${job.location}</span>
                    </div>
                    <div class="job-meta-item">
                        <i class="fas fa-dollar-sign"></i>
                        <span>${job.salary}</span>
                    </div>
                    <div class="job-meta-item">
                        <i class="fas fa-calendar"></i>
                        <span>Deadline: ${deadline}</span>
                    </div>
                </div>

                <div class="job-description">
                    <p>${job.description ? job.description.substring(0, 200) + '...' : 'No description available'}</p>
                </div>

                <div class="job-skills">
                    <h4>Required Skills:</h4>
                    <div class="skills-list">
                        ${job.skills ? job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('') : 'No skills specified'}
                    </div>
                </div>

                <div class="job-requirements">
                    <h4>Requirements:</h4>
                    <ul>
                        ${job.requirements ? job.requirements.map(req => `<li>${req}</li>`).join('') : '<li>No specific requirements</li>'}
                    </ul>
                </div>

                <div class="job-stats">
                    <div class="stat-item">
                        <i class="fas fa-eye"></i>
                        <span>${job.views || 0} views</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-users"></i>
                        <span>${job.applicationCount || 0} applications</span>
                    </div>
                    <div class="stat-item">
                        <i class="fas fa-clock"></i>
                        <span>Posted ${postedDate}</span>
                    </div>
                </div>

                ${job.tags && job.tags.length > 0 ? `
                    <div class="job-tags">
                        ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
                    </div>
                ` : ''}
            </div>

            <div class="job-card-footer">
                <div class="job-actions">
                    <button class="btn btn-outline" onclick="viewJobDetails('${job.id}')">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                    ${!isApplied ? `
                        <button class="btn btn-primary" onclick="applyToJob('${job.id}')">
                            <i class="fas fa-paper-plane"></i> Apply Now
                        </button>
                    ` : `
                        <button class="btn btn-success" disabled>
                            <i class="fas fa-check"></i> Applied
                        </button>
                    `}
                    <button class="btn btn-secondary" onclick="saveJob('${job.id}')">
                        <i class="fas fa-bookmark"></i> Save
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Render pagination
function renderJobPagination(pagination) {
    const paginationContainer = document.getElementById('jobPagination');
    if (!paginationContainer || pagination.total <= 1) {
        if (paginationContainer) paginationContainer.innerHTML = '';
        return;
    }

    let paginationHTML = '<div class="pagination">';
    
    // Previous button
    if (pagination.current > 1) {
        paginationHTML += `
            <button class="pagination-btn" data-page="${pagination.current - 1}">
                <i class="fas fa-chevron-left"></i> Previous
            </button>
        `;
    }

    // Page numbers
    const startPage = Math.max(1, pagination.current - 2);
    const endPage = Math.min(pagination.total, pagination.current + 2);

    for (let i = startPage; i <= endPage; i++) {
        paginationHTML += `
            <button class="pagination-btn ${i === pagination.current ? 'active' : ''}" data-page="${i}">
                ${i}
            </button>
        `;
    }

    // Next button
    if (pagination.current < pagination.total) {
        paginationHTML += `
            <button class="pagination-btn" data-page="${pagination.current + 1}">
                Next <i class="fas fa-chevron-right"></i>
            </button>
        `;
    }

    paginationHTML += '</div>';
    paginationContainer.innerHTML = paginationHTML;
}

// Apply to job
async function applyToJob(jobId) {
    try {
        // Check if user is authenticated
        if (!currentUser || !currentUser.id) {
            showNotification('Please log in to apply for jobs', 'error');
            return;
        }

        // Show loading state
        const applyBtn = document.querySelector(`[data-job-id="${jobId}"] .btn-primary`);
        if (applyBtn) {
            const originalText = applyBtn.innerHTML;
            applyBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Applying...';
            applyBtn.disabled = true;
        }

        const response = await apiCall('/api/applications', {
            method: 'POST',
            body: JSON.stringify({ jobId })
        });

        if (response) {
            showNotification('Application submitted successfully!', 'success');
            
            // Update UI
            const jobCard = document.querySelector(`[data-job-id="${jobId}"]`);
            if (jobCard) {
                jobCard.classList.add('applied');
                
                // Update button
                const applyBtn = jobCard.querySelector('.btn-primary');
                if (applyBtn) {
                    applyBtn.innerHTML = '<i class="fas fa-check"></i> Applied';
                    applyBtn.classList.remove('btn-primary');
                    applyBtn.classList.add('btn-success');
                    applyBtn.disabled = true;
                }
            }

            // Reload applications and stats
            loadJobApplications();
            loadApplicationStats();
        }
    } catch (error) {
        console.error('Error applying to job:', error);
        
        if (error.message.includes('already applied')) {
            showNotification('You have already applied to this job', 'warning');
        } else if (error.message.includes('not accepting applications')) {
            showNotification('This job is no longer accepting applications', 'error');
        } else {
            showNotification('Failed to apply. Please try again.', 'error');
        }

        // Reset button state
        const applyBtn = document.querySelector(`[data-job-id="${jobId}"] .btn-primary`);
        if (applyBtn) {
            applyBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Apply Now';
            applyBtn.disabled = false;
        }
    }
}

// View job details
function viewJobDetails(jobId) {
    const job = currentJobs.find(j => j.id === jobId);
    if (!job) {
        showNotification('Job not found', 'error');
        return;
    }

    // Create job details modal
    const modal = createJobDetailsModal(job);
    document.body.appendChild(modal);
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

// Create job details modal
function createJobDetailsModal(job) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-container job-details-modal">
            <div class="modal-header">
                <h2 class="modal-title">
                    <i class="fas fa-briefcase"></i>
                    ${job.title}
                </h2>
                <button class="modal-close" onclick="closeJobDetailsModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="modal-body">
                <div class="job-details-content">
                    <div class="job-details-header">
                        <div class="job-company-info">
                            <h3>${job.company}</h3>
                            <div class="job-meta">
                                <span class="job-type">${job.type}</span>
                                <span class="job-location">${job.location}</span>
                                <span class="job-salary">${job.salary}</span>
                            </div>
                        </div>
                        <div class="job-actions">
                            ${!jobApplications.some(app => app.jobId && app.jobId.id === job.id) ? `
                                <button class="btn btn-primary" onclick="applyToJobFromModal('${job.id}')">
                                    <i class="fas fa-paper-plane"></i> Apply Now
                                </button>
                            ` : `
                                <button class="btn btn-success" disabled>
                                    <i class="fas fa-check"></i> Applied
                                </button>
                            `}
                            <button class="btn btn-secondary" onclick="saveJob('${job.id}')">
                                <i class="fas fa-bookmark"></i> Save Job
                            </button>
                        </div>
                    </div>

                    <div class="job-details-body">
                        <div class="job-section">
                            <h4><i class="fas fa-info-circle"></i> Job Description</h4>
                            <div class="job-description-full">
                                ${job.description || 'No description available'}
                            </div>
                        </div>

                        <div class="job-section">
                            <h4><i class="fas fa-list-check"></i> Requirements</h4>
                            <ul class="requirements-list">
                                ${job.requirements ? job.requirements.map(req => `<li>${req}</li>`).join('') : '<li>No specific requirements</li>'}
                            </ul>
                        </div>

                        <div class="job-section">
                            <h4><i class="fas fa-tools"></i> Required Skills</h4>
                            <div class="skills-list">
                                ${job.skills ? job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('') : 'No skills specified'}
                            </div>
                        </div>

                        <div class="job-section">
                            <h4><i class="fas fa-graduation-cap"></i> Education & Experience</h4>
                            <div class="education-experience">
                                <p><strong>Education:</strong> ${job.education || 'Not specified'}</p>
                                <p><strong>Experience:</strong> ${job.experience || 'Not specified'}</p>
                            </div>
                        </div>

                        ${job.benefits && job.benefits.length > 0 ? `
                            <div class="job-section">
                                <h4><i class="fas fa-gift"></i> Benefits & Perks</h4>
                                <ul class="benefits-list">
                                    ${job.benefits.map(benefit => `<li>${benefit}</li>`).join('')}
                                </ul>
                            </div>
                        ` : ''}

                        <div class="job-section">
                            <h4><i class="fas fa-calendar"></i> Important Dates</h4>
                            <div class="job-dates">
                                <div class="date-item">
                                    <i class="fas fa-clock"></i>
                                    <span>Posted: ${new Date(job.createdAt).toLocaleDateString()}</span>
                                </div>
                                <div class="date-item">
                                    <i class="fas fa-calendar-times"></i>
                                    <span>Deadline: ${job.deadline ? new Date(job.deadline).toLocaleDateString() : 'No deadline'}</span>
                                </div>
                            </div>
                        </div>

                        ${job.tags && job.tags.length > 0 ? `
                            <div class="job-section">
                                <h4><i class="fas fa-tags"></i> Job Tags</h4>
                                <div class="job-tags">
                                    ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeJobDetailsModal()">
                    <i class="fas fa-times"></i> Close
                </button>
            </div>
        </div>
    `;

    return modal;
}

// Close job details modal
function closeJobDetailsModal() {
    const modal = document.querySelector('.job-details-modal');
    if (modal) {
        modal.parentElement.remove();
        document.body.style.overflow = 'auto';
    }
}

// Apply to job from modal
function applyToJobFromModal(jobId) {
    closeJobDetailsModal();
    applyToJob(jobId);
}

// Save job
function saveJob(jobId) {
    showNotification('Job saved to your favorites!', 'success');
    // TODO: Implement save job functionality
}

// Load job applications
async function loadJobApplications() {
    try {
        const response = await apiCall('/api/applications');
        if (response) {
            jobApplications = response;
        }
    } catch (error) {
        console.error('Error loading applications:', error);
        // Use mock data for demo
        jobApplications = [
            {
                id: '1',
                jobId: { id: '1', title: 'Software Developer', company: 'TechCorp Inc.' },
                status: 'Applied',
                createdAt: new Date().toISOString()
            },
            {
                id: '2',
                jobId: { id: '2', title: 'Data Analyst', company: 'DataTech Solutions' },
                status: 'Under Review',
                createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
            }
        ];
    }
}

// Load application statistics
async function loadApplicationStats() {
    try {
        const response = await apiCall('/api/applications/stats');
        if (response) {
            applicationStats = response;
            updateApplicationStatsUI();
        }
    } catch (error) {
        console.error('Error loading application stats:', error);
        // Use mock data for demo
        applicationStats = {
            total: 5,
            applied: 2,
            underReview: 2,
            interviewScheduled: 1,
            offerReceived: 0,
            rejected: 0
        };
        updateApplicationStatsUI();
    }
}

// Update application statistics UI
function updateApplicationStatsUI() {
    const statsContainer = document.getElementById('applicationStats');
    if (!statsContainer) return;

    statsContainer.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon bg-primary">
                    <i class="fas fa-paper-plane"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${applicationStats.total || 0}</div>
                    <div class="stat-label">Total Applications</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-warning">
                    <i class="fas fa-eye"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${applicationStats.underReview || 0}</div>
                    <div class="stat-label">Under Review</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-info">
                    <i class="fas fa-calendar"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${applicationStats.interviewScheduled || 0}</div>
                    <div class="stat-label">Interview Scheduled</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-success">
                    <i class="fas fa-handshake"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${applicationStats.offerReceived || 0}</div>
                    <div class="stat-label">Offers Received</div>
                </div>
            </div>
        </div>
    `;
}

// Clear job filters
function clearJobFilters() {
    const searchInput = document.getElementById('jobSearchInput');
    const typeFilter = document.getElementById('jobTypeFilter');
    const locationFilter = document.getElementById('jobLocationFilter');
    const departmentFilter = document.getElementById('jobDepartmentFilter');

    if (searchInput) searchInput.value = '';
    if (typeFilter) typeFilter.value = '';
    if (locationFilter) locationFilter.value = '';
    if (departmentFilter) departmentFilter.value = '';

    currentJobSearchFilters = {
        search: '',
        type: '',
        location: '',
        department: '',
        page: 1,
        limit: 10
    };

    handleJobSearch();
}

// Get job search page HTML
function getJobSearchPage() {
    return `
        <div class="page-header">
            <h1>Job Search</h1>
            <p>Find your dream job from thousands of opportunities</p>
        </div>

        <div class="job-search-container">
            <!-- Search and Filters -->
            <div class="job-search-filters">
                <div class="search-section">
                    <div class="search-input-group">
                        <input type="text" id="jobSearchInput" class="form-input" placeholder="Search jobs by title, company, or skills...">
                        <button class="btn btn-primary" onclick="handleJobSearch()">
                            <i class="fas fa-search"></i>
                        </button>
                    </div>
                </div>

                <div class="filters-section">
                    <div class="filter-group">
                        <label class="form-label">Job Type</label>
                        <select id="jobTypeFilter" class="form-select">
                            <option value="">All Types</option>
                            <option value="Full-time">Full-time</option>
                            <option value="Part-time">Part-time</option>
                            <option value="Internship">Internship</option>
                            <option value="Contract">Contract</option>
                            <option value="Freelance">Freelance</option>
                        </select>
                    </div>

                    <div class="filter-group">
                        <label class="form-label">Location</label>
                        <select id="jobLocationFilter" class="form-select">
                            <option value="">All Locations</option>
                            <option value="New York">New York</option>
                            <option value="San Francisco">San Francisco</option>
                            <option value="Los Angeles">Los Angeles</option>
                            <option value="Remote">Remote</option>
                        </select>
                    </div>

                    <div class="filter-group">
                        <label class="form-label">Department</label>
                        <select id="jobDepartmentFilter" class="form-select">
                            <option value="">All Departments</option>
                            <option value="Computer Science">Computer Science</option>
                            <option value="Information Technology">Information Technology</option>
                            <option value="Design">Design</option>
                            <option value="Mathematics">Mathematics</option>
                        </select>
                    </div>

                    <div class="filter-actions">
                        <button class="btn btn-secondary" onclick="clearJobFilters()">
                            <i class="fas fa-refresh"></i> Clear Filters
                        </button>
                    </div>
                </div>
            </div>

            <!-- Application Statistics -->
            <div class="application-stats-section">
                <h3>Your Application Status</h3>
                <div id="applicationStats" class="application-stats">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>

            <!-- Job Results -->
            <div class="job-results-section">
                <div class="results-header">
                    <h3>Available Jobs</h3>
                    <div class="results-count">
                        <span id="jobResultsCount">Loading...</span>
                    </div>
                </div>

                <div id="jobSearchResults" class="job-search-results">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>

                <div id="jobPagination" class="job-pagination">
                    <!-- Pagination will be rendered here -->
                </div>
            </div>
        </div>
    `;
}

// Get application tracking page HTML
function getApplicationTrackingPage() {
    return `
        <div class="page-header">
            <h1>Application Tracking</h1>
            <p>Track the status of your job applications</p>
        </div>

        <div class="application-tracking-container">
            <!-- Application Statistics -->
            <div class="application-stats-section">
                <h3>Application Overview</h3>
                <div id="applicationStats" class="application-stats">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>

            <!-- Application List -->
            <div class="applications-list-section">
                <div class="applications-header">
                    <h3>Your Applications</h3>
                    <div class="application-filters">
                        <select id="applicationStatusFilter" class="form-select">
                            <option value="">All Status</option>
                            <option value="Applied">Applied</option>
                            <option value="Under Review">Under Review</option>
                            <option value="Interview Scheduled">Interview Scheduled</option>
                            <option value="Offer Received">Offer Received</option>
                            <option value="Rejected">Rejected</option>
                        </select>
                    </div>
                </div>

                <div id="applicationsList" class="applications-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize application tracking
function initializeApplicationTracking() {
    loadJobApplications();
    loadApplicationStats();
    renderApplicationsList();
    setupApplicationTrackingEventListeners();
}

// Setup application tracking event listeners
function setupApplicationTrackingEventListeners() {
    const statusFilter = document.getElementById('applicationStatusFilter');
    if (statusFilter) {
        statusFilter.addEventListener('change', renderApplicationsList);
    }
}

// Render applications list
function renderApplicationsList() {
    const applicationsList = document.getElementById('applicationsList');
    if (!applicationsList) return;

    const statusFilter = document.getElementById('applicationStatusFilter');
    const filterStatus = statusFilter ? statusFilter.value : '';

    let filteredApplications = jobApplications;
    if (filterStatus) {
        filteredApplications = jobApplications.filter(app => app.status === filterStatus);
    }

    if (filteredApplications.length === 0) {
        applicationsList.innerHTML = `
            <div class="no-applications">
                <div class="no-applications-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <h3>No applications found</h3>
                <p>${filterStatus ? `No applications with status "${filterStatus}"` : 'You haven\'t applied to any jobs yet'}</p>
                <button class="btn btn-primary" onclick="loadContent('job-search')">
                    <i class="fas fa-search"></i> Browse Jobs
                </button>
            </div>
        `;
        return;
    }

    applicationsList.innerHTML = filteredApplications.map(app => renderApplicationCard(app)).join('');
}

// Render application card
function renderApplicationCard(application) {
    const statusConfig = {
        'Applied': { class: 'primary', icon: 'fas fa-paper-plane' },
        'Under Review': { class: 'warning', icon: 'fas fa-eye' },
        'Interview Scheduled': { class: 'info', icon: 'fas fa-calendar' },
        'Offer Received': { class: 'success', icon: 'fas fa-handshake' },
        'Rejected': { class: 'danger', icon: 'fas fa-times' }
    };

    const status = statusConfig[application.status] || statusConfig['Applied'];
    const appliedDate = new Date(application.createdAt).toLocaleDateString();

    return `
        <div class="application-card ${application.status.toLowerCase().replace(' ', '-')}">
            <div class="application-header">
                <div class="application-job-info">
                    <h4 class="job-title">${application.jobId?.title || 'Unknown Job'}</h4>
                    <p class="job-company">${application.jobId?.company || 'Unknown Company'}</p>
                    <div class="application-meta">
                        <span class="applied-date">
                            <i class="fas fa-clock"></i>
                            Applied: ${appliedDate}
                        </span>
                        ${application.jobId?.location ? `
                            <span class="job-location">
                                <i class="fas fa-map-marker-alt"></i>
                                ${application.jobId.location}
                            </span>
                        ` : ''}
                    </div>
                </div>
                <div class="application-status">
                    <span class="status-badge ${status.class}">
                        <i class="${status.icon}"></i>
                        ${application.status}
                    </span>
                </div>
            </div>

            <div class="application-body">
                <div class="application-details">
                    <div class="detail-item">
                        <span class="detail-label">Application ID:</span>
                        <span class="detail-value">#${application.id}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Job Type:</span>
                        <span class="detail-value">${application.jobId?.type || 'Not specified'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Salary:</span>
                        <span class="detail-value">${application.jobId?.salary || 'Not specified'}</span>
                    </div>
                </div>

                <div class="application-actions">
                    <button class="btn btn-outline" onclick="viewJobDetails('${application.jobId?.id}')">
                        <i class="fas fa-eye"></i> View Job
                    </button>
                    <button class="btn btn-secondary" onclick="viewApplicationDetails('${application.id}')">
                        <i class="fas fa-info-circle"></i> Details
                    </button>
                </div>
            </div>
        </div>
    `;
}

// View application details
function viewApplicationDetails(applicationId) {
    const application = jobApplications.find(app => app.id === applicationId);
    if (!application) {
        showNotification('Application not found', 'error');
        return;
    }

    showNotification('Application details modal will open here', 'info');
    // TODO: Implement application details modal
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize job search if the page is loaded
    if (document.getElementById('jobSearchResults')) {
        initializeJobSearch();
    }
    
    // Initialize application tracking if the page is loaded
    if (document.getElementById('applicationsList')) {
        initializeApplicationTracking();
    }
});
