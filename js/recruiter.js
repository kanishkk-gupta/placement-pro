// Recruiter Dashboard and Features
function loadRecruiterContent(contentType) {
    const contentArea = document.getElementById('contentArea');
    
    switch (contentType) {
        case 'recruiter-dashboard':
            contentArea.innerHTML = getRecruiterDashboard();
            break;
        case 'job-postings':
            contentArea.innerHTML = getJobPostings();
            initializeRecruiterJobPostings();
            break;
        case 'candidate-pool':
            contentArea.innerHTML = getCandidatePool();
            break;
        case 'recruiter-applications':
            contentArea.innerHTML = getRecruiterApplications();
            initializeRecruiterApplications();
            break;
        case 'interview-scheduling':
            contentArea.innerHTML = getInterviewScheduling();
            break;
        case 'offer-management':
            contentArea.innerHTML = getOfferManagement();
            break;
        case 'company-profile':
            contentArea.innerHTML = getCompanyProfile();
            break;
        case 'certificate-verification':
            contentArea.innerHTML = getCertificateVerification();
            initializeCertificateVerification();
            break;
        case 'fraud-reports':
            contentArea.innerHTML = getRecruiterFraudReports();
            initializeRecruiterFraudReports();
            break;
        default:
            contentArea.innerHTML = getRecruiterDashboard();
    }
    
    contentArea.classList.add('fade-in');
}

function getRecruiterDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-title">
                <h1>Recruiter Dashboard</h1>
                <p class="dashboard-subtitle">Manage your recruitment process efficiently</p>
            </div>
            <div class="dashboard-actions">
                <button class="btn btn-secondary" onclick="openFraudReportModal()">
                    <i class="fas fa-exclamation-triangle"></i> Report Fraud
                </button>
                <button class="btn btn-secondary">
                    <i class="fas fa-download"></i> Export Report
                </button>
                <button class="btn btn-primary" onclick="postNewJob()">
                    <i class="fas fa-plus"></i> Post Job
                </button>
            </div>
        </div>

        <div class="grid grid-cols-4 mb-8">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-primary">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">8</div>
                            <div class="stat-label">Active Jobs</div>
                            <div class="stat-change positive">+2 this month</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">145</div>
                            <div class="stat-label">Total Applications</div>
                            <div class="stat-change positive">+23% from last month</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-user-check"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">34</div>
                            <div class="stat-label">Shortlisted</div>
                            <div class="stat-change positive">+12 this week</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-handshake"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">12</div>
                            <div class="stat-label">Hired</div>
                            <div class="stat-change positive">+4 this month</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-8">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recent Applications</h3>
                    <a href="#" onclick="loadContent('recruiter-applications')" class="btn btn-sm btn-secondary">View All</a>
                </div>
                <div class="card-body">
                    <div class="recent-applications">
                        <div class="application-item">
                            <div class="applicant-info">
                                <div class="applicant-avatar">
                                    <i class="fas fa-user"></i>
                                </div>
                                <div class="applicant-details">
                                    <h4>John Doe</h4>
                                    <p>Computer Science • 8.5 CGPA</p>
                                    <p class="application-time">Applied 2 hours ago</p>
                                </div>
                            </div>
                            <div class="job-applied">
                                <span class="job-title">Software Developer</span>
                            </div>
                            <div class="application-actions">
                                <button class="btn btn-sm btn-success" onclick="shortlistCandidate(1)">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="rejectCandidate(1)">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                        
                        <div class="application-item">
                            <div class="applicant-info">
                                <div class="applicant-avatar">
                                    <i class="fas fa-user"></i>
                                </div>
                                <div class="applicant-details">
                                    <h4>Jane Smith</h4>
                                    <p>Electronics • 9.2 CGPA</p>
                                    <p class="application-time">Applied 4 hours ago</p>
                                </div>
                            </div>
                            <div class="job-applied">
                                <span class="job-title">Data Analyst</span>
                            </div>
                            <div class="application-actions">
                                <button class="btn btn-sm btn-success" onclick="shortlistCandidate(2)">
                                    <i class="fas fa-check"></i>
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="rejectCandidate(2)">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Job Performance</h3>
                    <div class="card-actions">
                        <select class="form-select-sm" id="performanceFilter" onchange="filterJobPerformance()">
                            <option value="all">All Jobs</option>
                            <option value="active">Active Only</option>
                            <option value="closed">Closed Only</option>
                            <option value="high-performing">High Performing</option>
                        </select>
                        <button class="btn btn-sm btn-outline" onclick="refreshJobPerformance()">
                            <i class="fas fa-sync-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="performance-summary mb-4">
                        <div class="summary-stats">
                            <div class="summary-item">
                                <span class="summary-label">Total Jobs</span>
                                <span class="summary-value">8</span>
                            </div>
                            <div class="summary-item">
                                <span class="summary-label">Avg Conversion</span>
                                <span class="summary-value">24.3%</span>
                            </div>
                            <div class="summary-item">
                                <span class="summary-label">Best Performer</span>
                                <span class="summary-value">Software Dev</span>
                            </div>
                        </div>
                    </div>
                    <div class="job-performance-list">
                        ${getJobPerformanceHTML()}
                    </div>
                    <div class="performance-actions mt-4">
                        <button class="btn btn-sm btn-primary" onclick="viewDetailedAnalytics()">
                            <i class="fas fa-chart-bar"></i> Detailed Analytics
                        </button>
                        <button class="btn btn-sm btn-secondary" onclick="exportJobPerformance()">
                            <i class="fas fa-download"></i> Export Data
                        </button>
                        <button class="btn btn-sm btn-outline" onclick="compareJobs()">
                            <i class="fas fa-balance-scale"></i> Compare Jobs
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-3">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Upcoming Interviews</h3>
                    <button class="btn btn-sm btn-primary" onclick="scheduleInterview()">
                        Schedule New
                    </button>
                </div>
                <div class="card-body">
                    <div class="interviews-list">
                        <div class="interview-item">
                            <div class="interview-time">
                                <div class="time">10:00 AM</div>
                                <div class="date">Today</div>
                            </div>
                            <div class="interview-details">
                                <h4>John Doe</h4>
                                <p>Software Developer</p>
                                <p class="interview-type">Technical Round</p>
                            </div>
                            <button class="btn btn-sm btn-success">Join</button>
                        </div>
                        <div class="interview-item">
                            <div class="interview-time">
                                <div class="time">2:30 PM</div>
                                <div class="date">Tomorrow</div>
                            </div>
                            <div class="interview-details">
                                <h4>Jane Smith</h4>
                                <p>Data Analyst</p>
                                <p class="interview-type">HR Round</p>
                            </div>
                            <button class="btn btn-sm btn-primary">Upcoming</button>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Hiring Pipeline</h3>
                </div>
                <div class="card-body">
                    <div class="pipeline-stages">
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Applied</span>
                                <span class="stage-count">145</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 100%"></div>
                            </div>
                        </div>
                        
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Screening</span>
                                <span class="stage-count">89</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 61%"></div>
                            </div>
                        </div>
                        
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Interview</span>
                                <span class="stage-count">34</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 23%"></div>
                            </div>
                        </div>
                        
                        <div class="pipeline-stage">
                            <div class="stage-header">
                                <span class="stage-name">Offer</span>
                                <span class="stage-count">12</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 8%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Quick Actions</h3>
                    <p class="card-subtitle">Streamline your recruitment workflow</p>
                </div>
                <div class="card-body">
                    <div class="quick-actions">
                        <!-- Job Management Section -->
                        <div class="action-group">
                            <h4 class="action-group-title">
                                <i class="fas fa-briefcase"></i>
                                Job Management
                            </h4>
                            <div class="action-buttons">
                                <button class="action-btn primary" onclick="postNewJob()">
                                    <div class="action-icon">
                            <i class="fas fa-plus"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Post New Job</span>
                                        <span class="action-description">Create and publish job listings</span>
                                    </div>
                        </button>
                                <button class="action-btn secondary" onclick="reviewApplications()">
                                    <div class="action-icon">
                            <i class="fas fa-tasks"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Review Applications</span>
                                        <span class="action-description">Manage candidate applications</span>
                                    </div>
                        </button>
                            </div>
                        </div>

                        <!-- Candidate Management Section -->
                        <div class="action-group">
                            <h4 class="action-group-title">
                                <i class="fas fa-users"></i>
                                Candidate Management
                            </h4>
                            <div class="action-buttons">
                                <button class="action-btn secondary" onclick="scheduleInterview()">
                                    <div class="action-icon">
                            <i class="fas fa-calendar"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Schedule Interview</span>
                                        <span class="action-description">Set up candidate interviews</span>
                                    </div>
                        </button>
                                <button class="action-btn success" onclick="sendOffer()">
                                    <div class="action-icon">
                            <i class="fas fa-handshake"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Send Offer</span>
                                        <span class="action-description">Create and send job offers</span>
                                    </div>
                        </button>
                            </div>
                        </div>

                        <!-- Analytics & Reports Section -->
                        <div class="action-group">
                            <h4 class="action-group-title">
                                <i class="fas fa-chart-bar"></i>
                                Analytics & Reports
                            </h4>
                            <div class="action-buttons">
                                <button class="action-btn info" onclick="viewAnalytics()">
                                    <div class="action-icon">
                            <i class="fas fa-chart-line"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">View Analytics</span>
                                        <span class="action-description">Track recruitment metrics</span>
                                    </div>
                        </button>
                                <button class="action-btn warning" onclick="exportCandidates()">
                                    <div class="action-icon">
                            <i class="fas fa-download"></i>
                                    </div>
                                    <div class="action-content">
                                        <span class="action-title">Export Data</span>
                                        <span class="action-description">Download candidate reports</span>
                                    </div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Post Job Modal -->
        <div id="postJobModal" class="modal-overlay" style="display: none;">
            <div class="modal-container">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-plus"></i>
                        Post New Job
                    </h2>
                    <button class="modal-close" onclick="closePostJobModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form id="postJobForm" class="modal-form">
                        <div class="form-row">
                            <div class="form-group">
                                <label for="jobTitle" class="form-label required">Job Title</label>
                                <input type="text" id="jobTitle" class="form-input" placeholder="e.g., Software Developer" required>
                            </div>
                            <div class="form-group">
                                <label for="company" class="form-label required">Company</label>
                                <input type="text" id="company" class="form-input" placeholder="e.g., TechCorp Inc." required>
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="jobType" class="form-label required">Job Type</label>
                                <select id="jobType" class="form-select" required>
                                    <option value="">Select Type</option>
                                    <option value="Full-time">Full-time</option>
                                    <option value="Part-time">Part-time</option>
                                    <option value="Internship">Internship</option>
                                    <option value="Contract">Contract</option>
                                    <option value="Freelance">Freelance</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="location" class="form-label">Location</label>
                                <input type="text" id="location" class="form-input" placeholder="e.g., New York, NY">
                            </div>
                        </div>

                        <div class="form-row">
                            <div class="form-group">
                                <label for="salary" class="form-label">Salary Range</label>
                                <input type="text" id="salary" class="form-input" placeholder="e.g., $50,000 - $70,000">
                            </div>
                            <div class="form-group">
                                <label for="deadline" class="form-label">Application Deadline</label>
                                <input type="date" id="deadline" class="form-input">
                            </div>
                        </div>

                        <div class="form-group">
                            <label for="description" class="form-label required">Job Description</label>
                            <textarea id="description" class="form-textarea" rows="4" placeholder="Describe the role, responsibilities, and what you're looking for..." required></textarea>
                        </div>

                        <div class="form-group">
                            <label for="requirements" class="form-label">Requirements</label>
                            <input type="text" id="requirements" class="form-input" placeholder="e.g., JavaScript, React, Node.js, Python">
                            <small class="form-help">Separate multiple requirements with commas</small>
                        </div>

                        <div class="form-group">
                            <label for="benefits" class="form-label">Benefits & Perks</label>
                            <input type="text" id="benefits" class="form-input" placeholder="e.g., Health insurance, Remote work, Flexible hours">
                            <small class="form-help">Separate multiple benefits with commas</small>
                        </div>

                        <div class="form-group">
                            <label class="form-label">Application Process</label>
                            <div class="checkbox-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" id="resumeRequired" checked>
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Resume Required</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" id="coverLetterRequired">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Cover Letter Required</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" id="portfolioRequired">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Portfolio Required</span>
                                </label>
                            </div>
                        </div>

                        <!-- Additional Job Settings -->
                        <div class="form-group">
                            <label class="form-label">Job Visibility</label>
                            <div class="radio-group">
                                <label class="radio-label">
                                    <input type="radio" name="visibility" value="public" checked>
                                    <span class="radio-mark"></span>
                                    <span class="radio-text">Public - Visible to all students</span>
                                </label>
                                <label class="radio-label">
                                    <input type="radio" name="visibility" value="restricted">
                                    <span class="radio-mark"></span>
                                    <span class="radio-text">Restricted - Only invited students</span>
                                </label>
                            </div>
                        </div>

                        <!-- Job Priority -->
                        <div class="form-group">
                            <label for="priority" class="form-label">Job Priority</label>
                            <select id="priority" class="form-select">
                                <option value="normal">Normal Priority</option>
                                <option value="high">High Priority</option>
                                <option value="urgent">Urgent - Featured Listing</option>
                            </select>
                            <small class="form-help">High priority jobs appear at the top of job listings</small>
                        </div>

                        <!-- Contact Information -->
                        <div class="form-group">
                            <label for="contactEmail" class="form-label">Contact Email</label>
                            <input type="email" id="contactEmail" class="form-input" placeholder="hr@company.com">
                            <small class="form-help">Students will contact this email for job-related queries</small>
                        </div>

                        <!-- Job Tags -->
                        <div class="form-group">
                            <label for="jobTags" class="form-label">Job Tags</label>
                            <input type="text" id="jobTags" class="form-input" placeholder="e.g., Remote, Entry Level, Startup">
                            <small class="form-help">Add relevant tags to help students find this job</small>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <div class="footer-info">
                        <small class="text-muted">
                            <i class="fas fa-info-circle"></i>
                            Job will be reviewed and published within 24 hours
                        </small>
                    </div>
                    <div class="footer-actions">
                        <button type="button" class="btn btn-secondary" onclick="closePostJobModal()">
                            <i class="fas fa-times"></i>
                            Cancel
                        </button>
                        <button type="button" class="btn btn-outline" onclick="previewJobPosting()">
                            <i class="fas fa-eye"></i>
                            Preview
                        </button>
                        <button type="button" class="btn btn-outline" onclick="saveAsDraft()">
                            <i class="fas fa-save"></i>
                            Save as Draft
                        </button>
                        <button type="button" class="btn btn-primary" onclick="submitJobPosting()">
                            <i class="fas fa-paper-plane"></i>
                            Post Job
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Job Preview Modal -->
        <div id="jobPreviewModal" class="modal-overlay" style="display: none;">
            <div class="modal-container preview-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-eye"></i>
                        Job Preview
                    </h2>
                    <button class="modal-close" onclick="closeJobPreviewModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body preview-body">
                    <div class="job-preview-card">
                        <div class="preview-header">
                            <div class="preview-job-title">
                                <h2 id="previewTitle">Software Developer</h2>
                                <div class="preview-company">
                                    <i class="fas fa-building"></i>
                                    <span id="previewCompany">TechCorp Inc.</span>
                                </div>
                            </div>
                            <div class="preview-job-meta">
                                <span class="preview-type" id="previewType">Full-time</span>
                                <span class="preview-location" id="previewLocation">New York, NY</span>
                                <span class="preview-salary" id="previewSalary">$50,000 - $70,000</span>
                            </div>
                        </div>

                        <div class="preview-content">
                            <div class="preview-section">
                                <h3><i class="fas fa-info-circle"></i> Job Description</h3>
                                <div class="preview-description" id="previewDescription">
                                    Describe the role, responsibilities, and what you're looking for...
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-list-check"></i> Requirements</h3>
                                <div class="preview-requirements" id="previewRequirements">
                                    <span class="requirement-tag">JavaScript</span>
                                    <span class="requirement-tag">React</span>
                                    <span class="requirement-tag">Node.js</span>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-gift"></i> Benefits & Perks</h3>
                                <div class="preview-benefits" id="previewBenefits">
                                    <span class="benefit-tag">Health insurance</span>
                                    <span class="benefit-tag">Remote work</span>
                                    <span class="benefit-tag">Flexible hours</span>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-clipboard-list"></i> Application Process</h3>
                                <div class="preview-application" id="previewApplication">
                                    <div class="application-item">
                                        <i class="fas fa-file-alt"></i>
                                        <span>Resume Required</span>
                                    </div>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-tags"></i> Job Tags</h3>
                                <div class="preview-tags" id="previewTags">
                                    <span class="job-tag">Remote</span>
                                    <span class="job-tag">Entry Level</span>
                                    <span class="job-tag">Startup</span>
                                </div>
                            </div>

                            <div class="preview-section">
                                <h3><i class="fas fa-calendar"></i> Important Dates</h3>
                                <div class="preview-dates">
                                    <div class="date-item">
                                        <i class="fas fa-clock"></i>
                                        <span>Posted: <strong id="previewPostedDate">Today</strong></span>
                                    </div>
                                    <div class="date-item">
                                        <i class="fas fa-calendar-times"></i>
                                        <span>Deadline: <strong id="previewDeadline">Not specified</strong></span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="preview-footer">
                            <div class="preview-contact">
                                <i class="fas fa-envelope"></i>
                                <span>Contact: <strong id="previewContactEmail">hr@company.com</strong></span>
                            </div>
                            <div class="preview-priority">
                                <span class="priority-badge" id="previewPriority">Normal Priority</span>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <div class="footer-info">
                        <small class="text-muted">
                            <i class="fas fa-info-circle"></i>
                            This is how students will see your job posting
                        </small>
                    </div>
                    <div class="footer-actions">
                        <button type="button" class="btn btn-secondary" onclick="closeJobPreviewModal()">
                            <i class="fas fa-times"></i>
                            Close Preview
                        </button>
                        <button type="button" class="btn btn-primary" onclick="closeJobPreviewModal(); submitJobPosting();">
                            <i class="fas fa-paper-plane"></i>
                            Post This Job
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getJobPerformanceHTML() {
    return mockData.jobs.map((job, index) => `
        <div class="job-performance-item" data-job-id="${job.id}">
            <div class="job-info">
                <div class="job-title-section">
                <h4>${job.title}</h4>
                    <div class="job-meta">
                        <span class="job-location">
                            <i class="fas fa-map-marker-alt"></i> ${job.location}
                        </span>
                        <span class="job-status ${job.status === 'Open' ? 'active' : 'closed'}">
                            <i class="fas fa-circle"></i> ${job.status}
                        </span>
                    </div>
                </div>
                <div class="job-actions">
                    <button class="btn btn-xs btn-outline" onclick="viewJobDetails(${job.id})" title="View Details">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-xs btn-outline" onclick="editJobPerformance(${job.id})" title="Edit">
                        <i class="fas fa-edit"></i>
                    </button>
                </div>
            </div>
            <div class="performance-stats">
                <div class="stat">
                    <span class="stat-number">${45 + index * 5}</span>
                    <span class="stat-label">Applications</span>
                    <div class="stat-trend ${index % 2 === 0 ? 'positive' : 'negative'}">
                        <i class="fas fa-arrow-${index % 2 === 0 ? 'up' : 'down'}"></i>
                        ${index % 2 === 0 ? '+12%' : '-3%'}
                    </div>
                </div>
                <div class="stat">
                    <span class="stat-number">${12 + index}</span>
                    <span class="stat-label">Shortlisted</span>
                    <div class="stat-trend positive">
                        <i class="fas fa-arrow-up"></i>
                        +${8 + index}%
                    </div>
                </div>
                <div class="stat">
                    <span class="stat-number">${3 + index}</span>
                    <span class="stat-label">Hired</span>
                    <div class="stat-trend positive">
                        <i class="fas fa-arrow-up"></i>
                        +${2 + index}%
                </div>
            </div>
                <div class="stat">
                    <span class="stat-number">${Math.round((26.7 + index * 2.3) * 10) / 10}%</span>
                    <span class="stat-label">Conversion</span>
                    <div class="conversion-bar">
                        <div class="conversion-fill" style="width: ${26.7 + index * 2.3}%"></div>
                    </div>
                </div>
            </div>
            <div class="performance-insights">
                <div class="insight-item">
                    <i class="fas fa-clock"></i>
                    <span>Avg. Response: ${2 + index} days</span>
                </div>
                <div class="insight-item">
                    <i class="fas fa-star"></i>
                    <span>Quality Score: ${8 + index}/10</span>
                </div>
            </div>
        </div>
    `).join('');
}

function getJobPostings() {
    return `
        <div class="page-header">
            <h1>Job Postings</h1>
            <p>Manage your active and draft job postings</p>
            <div class="page-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-eye"></i> Preview
                </button>
                <button class="btn btn-primary" onclick="postNewJob()">
                    <i class="fas fa-plus"></i> Post New Job
                </button>
            </div>
        </div>

        <div class="grid grid-cols-3 mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">8</div>
                            <div class="stat-label">Active Jobs</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-clock"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">3</div>
                            <div class="stat-label">Draft</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-archive"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">15</div>
                            <div class="stat-label">Closed</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Your Job Postings</h3>
                <div class="card-actions">
                    <select class="form-select">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Draft</option>
                        <option>Closed</option>
                    </select>
                </div>
            </div>
            <div class="card-body">
                <div class="jobs-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize recruiter job postings
function initializeRecruiterJobPostings() {
    loadRecruiterJobs();
    loadRecruiterJobStats();
    setupRecruiterJobEventListeners();
}

// Load recruiter jobs from API
async function loadRecruiterJobs() {
    try {
        const response = await apiCall('/api/jobs');
        if (response && response.jobs) {
            renderRecruiterJobs(response.jobs);
        } else {
            // Fallback to mock data
            renderRecruiterJobs(mockData.jobs);
        }
    } catch (error) {
        console.error('Error loading recruiter jobs:', error);
        // Fallback to mock data
        renderRecruiterJobs(mockData.jobs);
    }
}

// Render recruiter jobs
function renderRecruiterJobs(jobs) {
    const jobsList = document.querySelector('.jobs-list');
    if (jobsList) {
        jobsList.innerHTML = jobs.map(job => renderRecruiterJobCard(job)).join('');
    }
}

// Render individual recruiter job card
function renderRecruiterJobCard(job) {
    const deadline = job.deadline ? new Date(job.deadline).toLocaleDateString() : 'No deadline';
    const postedDate = new Date(job.createdAt).toLocaleDateString();
    
    return `
        <div class="recruiter-job-item">
            <div class="job-main-info">
                <div class="job-title-section">
                    <h4>${job.title}</h4>
                    <div class="job-meta">
                        <span class="job-type">${job.type}</span>
                        <span class="job-location">${job.location}</span>
                        <span class="job-salary">${job.salary}</span>
                    </div>
                </div>
                <div class="job-status-section">
                    <span class="status-badge ${job.status === 'Open' ? 'success' : job.status === 'Draft' ? 'warning' : 'info'}">${job.status}</span>
                    <p class="deadline">Deadline: ${deadline}</p>
                </div>
            </div>
            
            <div class="job-performance-metrics">
                <div class="metric">
                    <span class="metric-number">${job.applicationCount || 0}</span>
                    <span class="metric-label">Applications</span>
                </div>
                <div class="metric">
                    <span class="metric-number">${job.views || 0}</span>
                    <span class="metric-label">Views</span>
                </div>
                <div class="metric">
                    <span class="metric-number">${Math.round(((job.applicationCount || 0) / Math.max(job.views || 1, 1)) * 100)}%</span>
                    <span class="metric-label">Conversion</span>
                </div>
            </div>
            
            <div class="job-actions">
                <button class="btn btn-sm btn-secondary" onclick="viewJobDetails('${job.id}')">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-primary" onclick="editJob('${job.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-info" onclick="viewCandidates('${job.id}')">
                    <i class="fas fa-users"></i> Candidates
                </button>
                <button class="btn btn-sm btn-warning" onclick="cloneJob('${job.id}')">
                    <i class="fas fa-copy"></i> Clone
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteJob('${job.id}')">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `;
}

// Load recruiter job statistics
async function loadRecruiterJobStats() {
    try {
        const response = await apiCall('/api/jobs/stats');
        if (response) {
            updateRecruiterJobStatsUI(response);
        }
    } catch (error) {
        console.error('Error loading job stats:', error);
        // Use mock data
        updateRecruiterJobStatsUI({
            total: 8,
            open: 5,
            closed: 3,
            draft: 0,
            totalViews: 120,
            totalApplications: 45
        });
    }
}

// Update recruiter job statistics UI
function updateRecruiterJobStatsUI(stats) {
    const statCards = document.querySelectorAll('.stat-number');
    if (statCards.length >= 3) {
        statCards[0].textContent = stats.open || 0;
        statCards[1].textContent = stats.draft || 0;
        statCards[2].textContent = stats.closed || 0;
    }
}

// Setup event listeners for recruiter jobs
function setupRecruiterJobEventListeners() {
    const statusFilter = document.querySelector('.form-select');
    if (statusFilter) {
        statusFilter.addEventListener('change', filterRecruiterJobs);
    }
}

// Filter recruiter jobs
function filterRecruiterJobs() {
    const statusFilter = document.querySelector('.form-select');
    const selectedStatus = statusFilter ? statusFilter.value : '';
    
    // This would filter the jobs based on status
    // For now, just reload all jobs
    loadRecruiterJobs();
}

// Delete job
async function deleteJob(jobId) {
    if (confirm('Are you sure you want to delete this job?')) {
        try {
            const response = await apiCall(`/api/jobs/${jobId}`, {
                method: 'DELETE'
            });
            
            if (response) {
                showNotification('Job deleted successfully', 'success');
                loadRecruiterJobs();
                loadRecruiterJobStats();
            }
        } catch (error) {
            console.error('Error deleting job:', error);
            showNotification('Failed to delete job', 'error');
        }
    }
}

function getRecruiterJobsHTML() {
    return mockData.jobs.map(job => `
        <div class="recruiter-job-item">
            <div class="job-main-info">
                <div class="job-title-section">
                    <h4>${job.title}</h4>
                    <div class="job-meta">
                        <span class="job-type">${job.type}</span>
                        <span class="job-location">${job.location}</span>
                        <span class="job-salary">${job.salary}</span>
                    </div>
                </div>
                <div class="job-status-section">
                    <span class="status-badge success">Active</span>
                    <p class="deadline">Expires: ${formatDate(job.deadline)}</p>
                </div>
            </div>
            
            <div class="job-performance-metrics">
                <div class="metric">
                    <span class="metric-number">45</span>
                    <span class="metric-label">Applications</span>
                </div>
                <div class="metric">
                    <span class="metric-number">12</span>
                    <span class="metric-label">Shortlisted</span>
                </div>
                <div class="metric">
                    <span class="metric-number">8</span>
                    <span class="metric-label">Interviews</span>
                </div>
                <div class="metric">
                    <span class="metric-number">3</span>
                    <span class="metric-label">Offers</span>
                </div>
            </div>
            
            <div class="job-actions">
                <button class="btn btn-sm btn-secondary" onclick="viewJobDetails(${job.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-primary" onclick="editJob(${job.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-info" onclick="viewCandidates(${job.id})">
                    <i class="fas fa-users"></i> Candidates
                </button>
                <button class="btn btn-sm btn-warning" onclick="cloneJob(${job.id})">
                    <i class="fas fa-copy"></i> Clone
                </button>
            </div>
        </div>
    `).join('');
}

function getCandidatePool() {
    return `
        <div class="page-header">
            <h1>Candidate Pool</h1>
            <p>Browse and filter available candidates</p>
            <div class="page-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-filter"></i> Advanced Filters
                </button>
                <button class="btn btn-primary" onclick="inviteCandidates()">
                    <i class="fas fa-envelope"></i> Invite to Apply
                </button>
            </div>
        </div>

        <div class="filters-section mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="grid grid-cols-4">
                        <div class="form-group">
                            <label class="form-label">Search Candidates</label>
                            <input type="text" class="form-input" placeholder="Name, skills, keywords..." id="candidateSearch">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Department</label>
                            <select class="form-select" id="deptFilter">
                                <option value="">All Departments</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mechanical">Mechanical</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">CGPA Range</label>
                            <select class="form-select" id="cgpaFilter">
                                <option value="">All CGPA</option>
                                <option value="9-10">9.0 - 10.0</option>
                                <option value="8-9">8.0 - 8.9</option>
                                <option value="7-8">7.0 - 7.9</option>
                                <option value="6-7">6.0 - 6.9</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Skills</label>
                            <input type="text" class="form-input" placeholder="JavaScript, Python..." id="skillsFilter">
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="candidates-grid">
            ${getCandidatesHTML()}
        </div>
    `;
}

function getCandidatesHTML() {
    return mockData.students.map(student => `
        <div class="candidate-card">
            <div class="candidate-header">
                <div class="candidate-avatar">
                    <i class="fas fa-user"></i>
                </div>
                <div class="candidate-basic-info">
                    <h4>${student.name}</h4>
                    <p class="candidate-department">${student.department} • 4th Year</p>
                    <div class="candidate-cgpa">
                        <span class="cgpa-label">CGPA:</span>
                        <span class="cgpa-value ${student.cgpa >= 8.0 ? 'excellent' : student.cgpa >= 7.0 ? 'good' : 'average'}">
                            ${student.cgpa}
                        </span>
                    </div>
                </div>
                <div class="candidate-status">
                    <span class="availability-badge ${student.offers > 0 ? 'placed' : 'available'}">
                        ${student.offers > 0 ? 'Placed' : 'Available'}
                    </span>
                </div>
            </div>
            
            <div class="candidate-skills">
                <h5>Skills</h5>
                <div class="skills-list">
                    ${student.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            </div>
            
            <div class="candidate-stats">
                <div class="stat-item">
                    <span class="stat-label">Applications</span>
                    <span class="stat-value">${student.applications}</span>
                </div>
                <div class="stat-item">
                    <span class="stat-label">Success Rate</span>
                    <span class="stat-value">${Math.round((student.offers / student.applications) * 100)}%</span>
                </div>
            </div>
            
            <div class="candidate-actions">
                <button class="btn btn-sm btn-primary" onclick="viewCandidateProfile(${student.id})">
                    <i class="fas fa-eye"></i> View Profile
                </button>
                <button class="btn btn-sm btn-success" onclick="inviteCandidate(${student.id})">
                    <i class="fas fa-envelope"></i> Invite
                </button>
                <button class="btn btn-sm btn-secondary" onclick="saveCandidate(${student.id})">
                    <i class="fas fa-bookmark"></i> Save
                </button>
            </div>
        </div>
    `).join('');
}

// Event handlers for recruiter functions
function postNewJob() {
    // Open the modal
    const modal = document.getElementById('postJobModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closePostJobModal() {
    const modal = document.getElementById('postJobModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Restore scrolling
        // Reset form
        document.getElementById('postJobForm').reset();
    }
}

function previewJobPosting() {
    // Get form data
    const getElementValue = (id) => {
        const element = document.getElementById(id);
        return element ? element.value : '';
    };

    const getElementChecked = (id) => {
        const element = document.getElementById(id);
        return element ? element.checked : false;
    };

    const getRadioValue = (name) => {
        const element = document.querySelector(`input[name="${name}"]:checked`);
        return element ? element.value : 'public';
    };

    // Update preview with form data
    const updatePreviewElement = (id, value, fallback = 'Not specified') => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value || fallback;
        }
    };

    // Update preview elements
    updatePreviewElement('previewTitle', getElementValue('jobTitle'), 'Job Title');
    updatePreviewElement('previewCompany', getElementValue('company'), 'Company Name');
    updatePreviewElement('previewType', getElementValue('jobType'), 'Job Type');
    updatePreviewElement('previewLocation', getElementValue('location'), 'Location not specified');
    updatePreviewElement('previewSalary', getElementValue('salary'), 'Salary not specified');
    updatePreviewElement('previewDescription', getElementValue('description'), 'No description provided');
    updatePreviewElement('previewContactEmail', getElementValue('contactEmail'), 'No contact email');
    updatePreviewElement('previewDeadline', getElementValue('deadline'), 'No deadline set');

    // Update requirements
    const requirements = getElementValue('requirements').split(',').map(s => s.trim()).filter(Boolean);
    const requirementsContainer = document.getElementById('previewRequirements');
    if (requirementsContainer) {
        if (requirements.length > 0) {
            requirementsContainer.innerHTML = requirements.map(req => 
                `<span class="requirement-tag">${req}</span>`
            ).join('');
        } else {
            requirementsContainer.innerHTML = '<span class="text-muted">No requirements specified</span>';
        }
    }

    // Update benefits
    const benefits = getElementValue('benefits').split(',').map(s => s.trim()).filter(Boolean);
    const benefitsContainer = document.getElementById('previewBenefits');
    if (benefitsContainer) {
        if (benefits.length > 0) {
            benefitsContainer.innerHTML = benefits.map(benefit => 
                `<span class="benefit-tag">${benefit}</span>`
            ).join('');
        } else {
            benefitsContainer.innerHTML = '<span class="text-muted">No benefits specified</span>';
        }
    }

    // Update job tags
    const tags = getElementValue('jobTags').split(',').map(s => s.trim()).filter(Boolean);
    const tagsContainer = document.getElementById('previewTags');
    if (tagsContainer) {
        if (tags.length > 0) {
            tagsContainer.innerHTML = tags.map(tag => 
                `<span class="job-tag">${tag}</span>`
            ).join('');
        } else {
            tagsContainer.innerHTML = '<span class="text-muted">No tags specified</span>';
        }
    }

    // Update application process
    const applicationContainer = document.getElementById('previewApplication');
    if (applicationContainer) {
        const applications = [];
        if (getElementChecked('resumeRequired')) applications.push('<div class="application-item"><i class="fas fa-file-alt"></i><span>Resume Required</span></div>');
        if (getElementChecked('coverLetterRequired')) applications.push('<div class="application-item"><i class="fas fa-file-text"></i><span>Cover Letter Required</span></div>');
        if (getElementChecked('portfolioRequired')) applications.push('<div class="application-item"><i class="fas fa-briefcase"></i><span>Portfolio Required</span></div>');
        
        if (applications.length > 0) {
            applicationContainer.innerHTML = applications.join('');
        } else {
            applicationContainer.innerHTML = '<span class="text-muted">No specific requirements</span>';
        }
    }

    // Update priority
    const priority = getElementValue('priority');
    const priorityContainer = document.getElementById('previewPriority');
    if (priorityContainer) {
        const priorityText = priority === 'high' ? 'High Priority' : 
                           priority === 'urgent' ? 'Urgent - Featured' : 'Normal Priority';
        priorityContainer.textContent = priorityText;
        priorityContainer.className = `priority-badge ${priority}`;
    }

    // Show preview modal
    const previewModal = document.getElementById('jobPreviewModal');
    if (previewModal) {
        previewModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeJobPreviewModal() {
    const modal = document.getElementById('jobPreviewModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Add event listeners for modal functionality
document.addEventListener('DOMContentLoaded', function() {
    // Close modal when clicking outside
    document.addEventListener('click', function(e) {
        const postJobModal = document.getElementById('postJobModal');
        const previewModal = document.getElementById('jobPreviewModal');
        
        if (e.target === postJobModal) {
            closePostJobModal();
        }
        if (e.target === previewModal) {
            closeJobPreviewModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const postJobModal = document.getElementById('postJobModal');
            const previewModal = document.getElementById('jobPreviewModal');
            
            if (postJobModal && postJobModal.style.display === 'flex') {
                closePostJobModal();
            }
            if (previewModal && previewModal.style.display === 'flex') {
                closeJobPreviewModal();
            }
        }
    });
});

function saveAsDraft() {
    // Get form data
    const jobData = {
        title: document.getElementById('jobTitle').value,
        company: document.getElementById('company').value,
        type: document.getElementById('jobType').value,
        location: document.getElementById('location').value,
        salary: document.getElementById('salary').value,
        deadline: document.getElementById('deadline').value,
        description: document.getElementById('description').value,
        requirements: document.getElementById('requirements').value.split(',').map(s => s.trim()).filter(Boolean),
        benefits: document.getElementById('benefits').value.split(',').map(s => s.trim()).filter(Boolean),
        resumeRequired: document.getElementById('resumeRequired').checked,
        coverLetterRequired: document.getElementById('coverLetterRequired').checked,
        portfolioRequired: document.getElementById('portfolioRequired').checked,
        visibility: document.querySelector('input[name="visibility"]:checked').value,
        priority: document.getElementById('priority').value,
        contactEmail: document.getElementById('contactEmail').value,
        jobTags: document.getElementById('jobTags').value.split(',').map(s => s.trim()).filter(Boolean),
        status: 'Draft'
    };

    // Show loading state
    const saveBtn = document.querySelector('#postJobModal .btn-outline');
    const originalText = saveBtn.innerHTML;
    saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
    saveBtn.disabled = true;

    // Save as draft
    apiCall('/api/jobs', {
        method: 'POST',
        body: JSON.stringify(jobData)
    }).then((response) => {
        if (response) {
            console.log('Job saved as draft successfully:', response);
            showNotification('Job saved as draft successfully!', 'success');
            closePostJobModal();
            refreshData().then(() => loadContent('job-postings'));
        }
    }).catch((error) => {
        console.error('Error saving draft:', error);
        
        // For demo purposes, if API fails, simulate success
        if (error.message.includes('404') || error.message.includes('Failed to fetch')) {
            console.log('API endpoint not available, simulating success for demo');
            showNotification('Job saved as draft successfully! (Demo Mode)', 'success');
            closePostJobModal();
            if (typeof loadBackendData === 'function') {
                loadBackendData().then(() => loadContent('job-postings'));
            } else {
                loadContent('job-postings');
            }
        } else {
            showNotification(`Failed to save draft: ${error.message}`, 'error');
        }
    }).finally(() => {
        // Reset button state
        if (saveBtn) {
            saveBtn.innerHTML = originalText;
            saveBtn.disabled = false;
        }
    });
}

function submitJobPosting() {
    // Check if modal exists
    const modal = document.getElementById('postJobModal');
    if (!modal) {
        console.error('Post Job modal not found');
        showNotification('Modal not found. Please refresh the page.', 'error');
        return;
    }

    // Get form data with error handling
    const getElementValue = (id) => {
        const element = document.getElementById(id);
        return element ? element.value : '';
    };

    const getElementChecked = (id) => {
        const element = document.getElementById(id);
        return element ? element.checked : false;
    };

    const getRadioValue = (name) => {
        const element = document.querySelector(`input[name="${name}"]:checked`);
        return element ? element.value : 'public';
    };

    const jobData = {
        title: getElementValue('jobTitle'),
        company: getElementValue('company'),
        type: getElementValue('jobType'),
        location: getElementValue('location'),
        salary: getElementValue('salary'),
        deadline: getElementValue('deadline'),
        description: getElementValue('description'),
        requirements: getElementValue('requirements').split(',').map(s => s.trim()).filter(Boolean),
        benefits: getElementValue('benefits').split(',').map(s => s.trim()).filter(Boolean),
        resumeRequired: getElementChecked('resumeRequired'),
        coverLetterRequired: getElementChecked('coverLetterRequired'),
        portfolioRequired: getElementChecked('portfolioRequired'),
        visibility: getRadioValue('visibility'),
        priority: getElementValue('priority'),
        contactEmail: getElementValue('contactEmail'),
        jobTags: getElementValue('jobTags').split(',').map(s => s.trim()).filter(Boolean),
        status: 'Open'
    };

    // Validate required fields
    if (!jobData.title || !jobData.company || !jobData.type || !jobData.description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    const submitBtn = document.querySelector('#postJobModal .btn-primary');
    if (!submitBtn) {
        console.error('Submit button not found');
        showNotification('Submit button not found. Please refresh the page.', 'error');
        return;
    }

    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Posting...';
    submitBtn.disabled = true;

    // Submit job posting
    apiCall('/api/jobs', {
        method: 'POST',
        body: JSON.stringify(jobData)
    }).then((response) => {
        if (response) {
            console.log('Job posted successfully:', response);
            showNotification('Job posted successfully!', 'success');
            closePostJobModal();
            refreshData().then(() => loadContent('job-postings'));
        }
    }).catch((error) => {
        console.error('Error posting job:', error);
        
        // For demo purposes, if API fails, simulate success
        if (error.message.includes('404') || error.message.includes('Failed to fetch')) {
            console.log('API endpoint not available, simulating success for demo');
            showNotification('Job posted successfully! (Demo Mode)', 'success');
            closePostJobModal();
            if (typeof loadBackendData === 'function') {
                loadBackendData().then(() => loadContent('job-postings'));
            } else {
                loadContent('job-postings');
            }
        } else {
            showNotification(`Failed to post job: ${error.message}`, 'error');
        }
    }).finally(() => {
        // Reset button state
        if (submitBtn) {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

function shortlistCandidate(candidateId) {
    showNotification(`Candidate ${candidateId} shortlisted successfully`, 'success');
}

function rejectCandidate(candidateId) {
    if (confirm('Are you sure you want to reject this candidate?')) {
        showNotification(`Candidate ${candidateId} rejected`, 'info');
    }
}

function scheduleInterview() {
    showNotification('Interview scheduling form will open here', 'info');
}

function viewJobDetails(jobId) {
    showNotification(`Viewing job details for ID: ${jobId}`, 'info');
}

function editJob(jobId) {
    showNotification(`Editing job for ID: ${jobId}`, 'info');
}

function viewCandidates(jobId) {
    showNotification(`Viewing candidates for job ID: ${jobId}`, 'info');
}

function cloneJob(jobId) {
    showNotification(`Cloning job ID: ${jobId}`, 'info');
}

function inviteCandidates() {
    showNotification('Bulk candidate invitation form will open here', 'info');
}

function viewCandidateProfile(candidateId) {
    showNotification(`Viewing profile for candidate ID: ${candidateId}`, 'info');
}

function inviteCandidate(candidateId) {
    showNotification(`Invitation sent to candidate ID: ${candidateId}`, 'success');
}

function saveCandidate(candidateId) {
    showNotification(`Candidate ${candidateId} saved to your list`, 'info');
}

function reviewApplications() {
    loadContent('recruiter-applications');
}

function sendOffer() {
    showNotification('Offer management form will open here', 'info');
}

function viewAnalytics() {
    showNotification('Analytics dashboard will open here', 'info');
}

function exportCandidates() {
    showNotification('Candidates data export initiated', 'success');
}

// Certificate Verification Functions
function initializeCertificateVerification() {
    const list = document.getElementById('certificatesList');
    const refreshBtn = document.getElementById('refreshCertificatesBtn');
    
    if (!list) return;

    // Load certificates on page load
    loadCertificatesForVerification();

    // Handle refresh button
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadCertificatesForVerification);
    }
}

async function loadCertificatesForVerification() {
    const list = document.getElementById('certificatesList');
    if (!list) return;

    // Check if user is authenticated
    if (!currentUser || !currentUser.id) {
        list.innerHTML = '<p class="text-center text-gray-500">Please log in to view certificates.</p>';
        return;
    }

    list.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';
    
    try {
        const certificates = await apiCall('/api/certificates');
        console.log('Loaded certificates for verification:', certificates);
        
        if (!certificates || certificates.length === 0) {
            list.innerHTML = '<p class="text-center text-gray-500">No certificates to verify.</p>';
            return;
        }
        
        list.innerHTML = certificates.map(renderCertificateForVerification).join('');
    } catch (error) {
        console.error('Certificate verification loading error:', error);
        if (error.message.includes('401')) {
            list.innerHTML = '<p class="text-center text-gray-500">Please log in to view certificates.</p>';
        } else {
            list.innerHTML = `<p class="text-center text-red-500">Failed to load certificates: ${error.message}</p>`;
        }
    }
}

function renderCertificateForVerification(cert) {
    const statusConfig = {
        'pending': { class: 'warning', text: 'Pending Review', icon: 'fas fa-clock' },
        'verified': { class: 'success', text: 'Verified', icon: 'fas fa-check-circle' },
        'rejected': { class: 'danger', text: 'Rejected', icon: 'fas fa-times-circle' },
        'fake': { class: 'danger', text: 'Fake Certificate', icon: 'fas fa-exclamation-triangle' }
    };
    
    const status = statusConfig[cert.verificationStatus] || statusConfig['pending'];
    
    return `
        <div class="certificate-verification-card ${cert.verificationStatus}">
            <div class="certificate-header">
                <div class="certificate-title">
                    <i class="fas fa-certificate"></i>
                    ${cert.title}
                </div>
                <div class="certificate-status">
                    <span class="status-badge ${status.class}">
                        <i class="${status.icon}"></i>
                        ${status.text}
                    </span>
                </div>
            </div>
            <div class="certificate-body">
                <div class="certificate-info">
                    <div class="cert-info-item">
                        <span class="cert-label">
                            <i class="fas fa-user-graduate"></i> Student:
                        </span>
                        <span>${cert.studentId?.name || 'Unknown Student'}</span>
                    </div>
                    <div class="cert-info-item">
                        <span class="cert-label">
                            <i class="fas fa-building"></i> Issuer:
                        </span>
                        <span>${cert.issuer}</span>
                    </div>
                    <div class="cert-info-item">
                        <span class="cert-label">
                            <i class="fas fa-calendar"></i> Issue Date:
                        </span>
                        <span>${new Date(cert.issuedAt).toLocaleDateString()}</span>
                    </div>
                    <div class="cert-info-item">
                        <span class="cert-label">
                            <i class="fas fa-clock"></i> Uploaded:
                        </span>
                        <span>${new Date(cert.createdAt).toLocaleDateString()}</span>
                    </div>
                    ${cert.verifiedAt ? `
                        <div class="cert-info-item">
                            <span class="cert-label">
                                <i class="fas fa-user-check"></i> Verified:
                            </span>
                            <span>${new Date(cert.verifiedAt).toLocaleDateString()}</span>
                        </div>
                    ` : ''}
                    ${cert.verificationNotes ? `
                        <div class="cert-info-item">
                            <span class="cert-label">
                                <i class="fas fa-sticky-note"></i> Notes:
                            </span>
                            <span class="verification-notes">${cert.verificationNotes}</span>
                        </div>
                    ` : ''}
                </div>
                ${cert.url ? `
                    <div class="certificate-actions">
                        <a href="${cert.url}" target="_blank" class="btn btn-sm btn-primary">
                            <i class="fas fa-eye"></i> View Certificate
                        </a>
                        <a href="${cert.url}" download class="btn btn-sm btn-secondary">
                            <i class="fas fa-download"></i> Download
                        </a>
                    </div>
                ` : ''}
            </div>
            ${cert.verificationStatus === 'pending' ? `
                <div class="certificate-verification-actions">
                    <button class="btn btn-sm btn-success" onclick="verifyCertificate('${cert._id}', 'verified')">
                        <i class="fas fa-check"></i> Verify
                    </button>
                    <button class="btn btn-sm btn-warning" onclick="verifyCertificate('${cert._id}', 'rejected')">
                        <i class="fas fa-times"></i> Reject
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="verifyCertificate('${cert._id}', 'fake')">
                        <i class="fas fa-exclamation-triangle"></i> Mark as Fake
                    </button>
                </div>
            ` : ''}
        </div>
    `;
}

async function verifyCertificate(certId, status) {
    // Check if user is authenticated
    if (!currentUser || !currentUser.id) {
        showNotification('Please log in to verify certificates.', 'error');
        return;
    }
    
    const statusMessages = {
        'verified': 'verified successfully!',
        'rejected': 'rejected.',
        'fake': 'marked as fake certificate.'
    };
    
    const notes = prompt(`Add verification notes (optional):`);
    if (notes === null) return; // User cancelled
    
    try {
        const data = await apiCall(`/api/certificates/${certId}/verify`, {
            method: 'PUT',
            body: JSON.stringify({ status, notes: notes || '' })
        });
        
        if (data) {
            const message = statusMessages[status] || 'processed successfully!';
            showNotification(`Certificate ${message}`, 'success');
            loadCertificatesForVerification();
            refreshData(); // Refresh global data
        }
    } catch (error) {
        showNotification(error.message || 'Verification failed. Please try again.', 'error');
    }
}

// Enhanced recruiter applications management
function getRecruiterApplications() {
    return `
        <div class="page-header">
            <h1>Application Management</h1>
            <p>Review and manage job applications from candidates</p>
            <div class="page-actions">
                <button class="btn btn-secondary" onclick="exportApplications()">
                    <i class="fas fa-download"></i> Export Applications
                </button>
                <button class="btn btn-primary" onclick="refreshApplications()">
                    <i class="fas fa-sync"></i> Refresh
                </button>
            </div>
        </div>

        <div class="applications-management-container">
            <!-- Application Statistics -->
            <div class="application-stats-section">
                <h3>Application Overview</h3>
                <div id="recruiterApplicationStats" class="application-stats">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>

            <!-- Application Filters -->
            <div class="application-filters-section">
                <div class="card">
                    <div class="card-body">
                        <div class="filters-grid">
                            <div class="filter-group">
                                <label class="form-label">Status Filter</label>
                                <select id="applicationStatusFilter" class="form-select">
                                    <option value="">All Status</option>
                                    <option value="Applied">Applied</option>
                                    <option value="Under Review">Under Review</option>
                                    <option value="Interview Scheduled">Interview Scheduled</option>
                                    <option value="Offer Received">Offer Received</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Job Filter</label>
                                <select id="applicationJobFilter" class="form-select">
                                    <option value="">All Jobs</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Date Range</label>
                                <select id="applicationDateFilter" class="form-select">
                                    <option value="">All Time</option>
                                    <option value="today">Today</option>
                                    <option value="week">This Week</option>
                                    <option value="month">This Month</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Search</label>
                                <input type="text" id="applicationSearchInput" class="form-input" placeholder="Search by candidate name...">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Applications List -->
            <div class="applications-list-section">
                <div class="applications-header">
                    <h3>Applications</h3>
                    <div class="applications-actions">
                        <button class="btn btn-sm btn-success" onclick="bulkApproveApplications()">
                            <i class="fas fa-check"></i> Bulk Approve
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="bulkRejectApplications()">
                            <i class="fas fa-times"></i> Bulk Reject
                        </button>
                    </div>
                </div>

                <div id="recruiterApplicationsList" class="applications-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize recruiter applications
function initializeRecruiterApplications() {
    loadRecruiterApplications();
    loadRecruiterApplicationStats();
    setupRecruiterApplicationEventListeners();
}

// Setup event listeners for recruiter applications
function setupRecruiterApplicationEventListeners() {
    const statusFilter = document.getElementById('applicationStatusFilter');
    const jobFilter = document.getElementById('applicationJobFilter');
    const dateFilter = document.getElementById('applicationDateFilter');
    const searchInput = document.getElementById('applicationSearchInput');

    if (statusFilter) {
        statusFilter.addEventListener('change', loadRecruiterApplications);
    }
    if (jobFilter) {
        jobFilter.addEventListener('change', loadRecruiterApplications);
    }
    if (dateFilter) {
        dateFilter.addEventListener('change', loadRecruiterApplications);
    }
    if (searchInput) {
        searchInput.addEventListener('input', debounce(loadRecruiterApplications, 500));
    }
}

// Load recruiter applications
async function loadRecruiterApplications() {
    const applicationsList = document.getElementById('recruiterApplicationsList');
    if (!applicationsList) return;

    applicationsList.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';

    try {
        const response = await apiCall('/api/applications');
        if (response) {
            renderRecruiterApplications(response);
        }
    } catch (error) {
        console.error('Error loading recruiter applications:', error);
        applicationsList.innerHTML = '<p class="text-center text-red-500">Failed to load applications</p>';
    }
}

// Render recruiter applications
function renderRecruiterApplications(applications) {
    const applicationsList = document.getElementById('recruiterApplicationsList');
    if (!applicationsList) return;

    if (applications.length === 0) {
        applicationsList.innerHTML = `
            <div class="no-applications">
                <div class="no-applications-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <h3>No applications found</h3>
                <p>No applications have been submitted for your job postings yet</p>
            </div>
        `;
        return;
    }

    applicationsList.innerHTML = applications.map(app => renderRecruiterApplicationCard(app)).join('');
}

// Render recruiter application card
function renderRecruiterApplicationCard(application) {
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
        <div class="recruiter-application-card ${application.status.toLowerCase().replace(' ', '-')}">
            <div class="application-header">
                <div class="candidate-info">
                    <div class="candidate-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="candidate-details">
                        <h4 class="candidate-name">${application.studentId?.name || 'Unknown Candidate'}</h4>
                        <p class="candidate-email">${application.studentId?.email || 'No email'}</p>
                        <div class="candidate-meta">
                            <span class="applied-date">
                                <i class="fas fa-clock"></i>
                                Applied: ${appliedDate}
                            </span>
                            <span class="application-id">
                                <i class="fas fa-hashtag"></i>
                                #${application.id}
                            </span>
                        </div>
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
                <div class="job-info">
                    <h5 class="job-title">${application.jobId?.title || 'Unknown Job'}</h5>
                    <p class="job-company">${application.jobId?.company || 'Unknown Company'}</p>
                    <div class="job-meta">
                        <span class="job-type">${application.jobId?.type || 'Not specified'}</span>
                        <span class="job-location">${application.jobId?.location || 'Not specified'}</span>
                        <span class="job-salary">${application.jobId?.salary || 'Not specified'}</span>
                    </div>
                </div>

                <div class="candidate-profile">
                    <div class="profile-item">
                        <span class="profile-label">Department:</span>
                        <span class="profile-value">${application.studentId?.profile?.department || 'Not specified'}</span>
                    </div>
                    <div class="profile-item">
                        <span class="profile-label">CGPA:</span>
                        <span class="profile-value">${application.studentId?.profile?.cgpa || 'Not specified'}</span>
                    </div>
                    <div class="profile-item">
                        <span class="profile-label">Skills:</span>
                        <span class="profile-value">
                            ${application.studentId?.profile?.skills ? 
                                application.studentId.profile.skills.slice(0, 3).join(', ') + 
                                (application.studentId.profile.skills.length > 3 ? '...' : '') : 
                                'Not specified'
                            }
                        </span>
                    </div>
                </div>

                <div class="application-actions">
                    <button class="btn btn-sm btn-primary" onclick="viewCandidateProfile('${application.studentId?.id}')">
                        <i class="fas fa-eye"></i> View Profile
                    </button>
                    <button class="btn btn-sm btn-success" onclick="updateApplicationStatus('${application.id}', 'Under Review')">
                        <i class="fas fa-eye"></i> Review
                    </button>
                    <button class="btn btn-sm btn-info" onclick="updateApplicationStatus('${application.id}', 'Interview Scheduled')">
                        <i class="fas fa-calendar"></i> Schedule Interview
                    </button>
                    <button class="btn btn-sm btn-warning" onclick="updateApplicationStatus('${application.id}', 'Offer Received')">
                        <i class="fas fa-handshake"></i> Send Offer
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="updateApplicationStatus('${application.id}', 'Rejected')">
                        <i class="fas fa-times"></i> Reject
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Update application status
async function updateApplicationStatus(applicationId, status) {
    try {
        const response = await apiCall(`/api/applications/${applicationId}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });

        if (response) {
            showNotification(`Application ${status.toLowerCase()} successfully`, 'success');
            loadRecruiterApplications();
            loadRecruiterApplicationStats();
        }
    } catch (error) {
        console.error('Error updating application status:', error);
        showNotification('Failed to update application status', 'error');
    }
}

// Load recruiter application statistics
async function loadRecruiterApplicationStats() {
    const statsContainer = document.getElementById('recruiterApplicationStats');
    if (!statsContainer) return;

    try {
        const response = await apiCall('/api/applications/stats');
        if (response) {
            updateRecruiterApplicationStatsUI(response);
        }
    } catch (error) {
        console.error('Error loading application stats:', error);
        // Use mock data for demo
        updateRecruiterApplicationStatsUI({
            total: 15,
            applied: 8,
            underReview: 4,
            interviewScheduled: 2,
            offerReceived: 1,
            rejected: 0
        });
    }
}

// Update recruiter application statistics UI
function updateRecruiterApplicationStatsUI(stats) {
    const statsContainer = document.getElementById('recruiterApplicationStats');
    if (!statsContainer) return;

    statsContainer.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-icon bg-primary">
                    <i class="fas fa-paper-plane"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${stats.total || 0}</div>
                    <div class="stat-label">Total Applications</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-warning">
                    <i class="fas fa-eye"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${stats.underReview || 0}</div>
                    <div class="stat-label">Under Review</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-info">
                    <i class="fas fa-calendar"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${stats.interviewScheduled || 0}</div>
                    <div class="stat-label">Interviews Scheduled</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-icon bg-success">
                    <i class="fas fa-handshake"></i>
                </div>
                <div class="stat-content">
                    <div class="stat-number">${stats.offerReceived || 0}</div>
                    <div class="stat-label">Offers Sent</div>
                </div>
            </div>
        </div>
    `;
}

// Bulk approve applications
function bulkApproveApplications() {
    const selectedApplications = getSelectedApplications();
    if (selectedApplications.length === 0) {
        showNotification('Please select applications to approve', 'warning');
        return;
    }

    if (confirm(`Are you sure you want to approve ${selectedApplications.length} applications?`)) {
        selectedApplications.forEach(appId => {
            updateApplicationStatus(appId, 'Under Review');
        });
    }
}

// Bulk reject applications
function bulkRejectApplications() {
    const selectedApplications = getSelectedApplications();
    if (selectedApplications.length === 0) {
        showNotification('Please select applications to reject', 'warning');
        return;
    }

    if (confirm(`Are you sure you want to reject ${selectedApplications.length} applications?`)) {
        selectedApplications.forEach(appId => {
            updateApplicationStatus(appId, 'Rejected');
        });
    }
}

// Get selected applications
function getSelectedApplications() {
    const checkboxes = document.querySelectorAll('.application-checkbox:checked');
    return Array.from(checkboxes).map(cb => cb.dataset.applicationId);
}

// View candidate profile
function viewCandidateProfile(candidateId) {
    showNotification(`Viewing profile for candidate ${candidateId}`, 'info');
    // TODO: Implement candidate profile modal
}

// Export applications
function exportApplications() {
    showNotification('Exporting applications...', 'info');
    // TODO: Implement export functionality
}

// Refresh applications
function refreshApplications() {
    loadRecruiterApplications();
    loadRecruiterApplicationStats();
}

function getInterviewScheduling() {
    return `
        <div class="page-header">
            <h1>Interview Scheduling</h1>
            <p>Schedule and manage candidate interviews</p>
        </div>
        <div class="content-placeholder">
            <p>Interview scheduling system coming soon...</p>
        </div>
    `;
}

function getOfferManagement() {
    return `
        <div class="page-header">
            <h1>Offer Management</h1>
            <p>Create and track job offers</p>
        </div>
        <div class="content-placeholder">
            <p>Offer management system coming soon...</p>
        </div>
    `;
}

function getCompanyProfile() {
    return `
        <div class="page-header">
            <h1>Company Profile</h1>
            <p>Manage your company information and settings</p>
        </div>
        <div class="content-placeholder">
            <p>Company profile management coming soon...</p>
        </div>
    `;
}

function getCertificateVerification() {
    return `
        <div class="page-header">
            <h1>Certificate Verification</h1>
            <p>Review and verify student certificates</p>
        </div>
        
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Pending Certificates</h3>
                <button class="btn btn-sm btn-secondary" id="refreshCertificatesBtn">
                    <i class="fas fa-sync"></i> Refresh
                </button>
            </div>
            <div class="card-body">
                <div id="certificatesList" class="certificates-verification-grid">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getRecruiterFraudReports() {
    return `
        <div class="page-header">
            <h1>Fraud Reports</h1>
            <p>Monitor fraud reports related to your job postings</p>
        </div>

        <div class="grid grid-cols-3 mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number" id="recruiterPendingReports">0</div>
                            <div class="stat-label">Pending Reports</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-search"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number" id="recruiterUnderReviewReports">0</div>
                            <div class="stat-label">Under Review</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-danger">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number" id="recruiterVerifiedReports">0</div>
                            <div class="stat-label">Verified Fraud</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Job Posting Fraud Reports</h3>
                <div class="card-actions">
                    <select class="form-select" id="recruiterFraudStatusFilter">
                        <option value="">All Status</option>
                        <option value="submitted">Submitted</option>
                        <option value="under_review">Under Review</option>
                        <option value="verified">Verified</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <button class="btn btn-sm btn-secondary" id="refreshRecruiterFraudReportsBtn">
                        <i class="fas fa-sync"></i> Refresh
                    </button>
                </div>
            </div>
            <div class="card-body">
                <div id="recruiterFraudReportsList" class="fraud-reports-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initializeRecruiterFraudReports() {
    const list = document.getElementById('recruiterFraudReportsList');
    const refreshBtn = document.getElementById('refreshRecruiterFraudReportsBtn');
    const statusFilter = document.getElementById('recruiterFraudStatusFilter');
    
    if (!list) return;

    // Load fraud reports on page load
    loadRecruiterFraudReports();

    // Handle refresh button
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadRecruiterFraudReports);
    }

    // Handle status filter
    if (statusFilter) {
        statusFilter.addEventListener('change', loadRecruiterFraudReports);
    }
}

async function loadRecruiterFraudReports() {
    const list = document.getElementById('recruiterFraudReportsList');
    const statusFilter = document.getElementById('recruiterFraudStatusFilter');
    
    if (!list) return;

    // Check if user is authenticated
    if (!currentUser || !currentUser.id) {
        list.innerHTML = '<p class="text-center text-gray-500">Please log in to view fraud reports.</p>';
        return;
    }

    list.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';
    
    try {
        let url = '/api/fraud-reports';
        if (statusFilter && statusFilter.value) {
            url += `?status=${statusFilter.value}`;
        }
        
        const reports = await apiCall(url);
        console.log('Loaded recruiter fraud reports:', reports);
        
        if (!reports || reports.length === 0) {
            list.innerHTML = '<p class="text-center text-gray-500">No fraud reports related to your job postings found.</p>';
            return;
        }
        
        // Update statistics
        updateRecruiterFraudStatistics(reports);
        
        list.innerHTML = reports.map(renderRecruiterFraudReport).join('');
    } catch (error) {
        console.error('Recruiter fraud reports loading error:', error);
        if (error.message.includes('401')) {
            list.innerHTML = '<p class="text-center text-gray-500">Please log in to view fraud reports.</p>';
        } else {
            list.innerHTML = `<p class="text-center text-red-500">Failed to load fraud reports: ${error.message}</p>`;
        }
    }
}

function updateRecruiterFraudStatistics(reports) {
    const stats = {
        submitted: 0,
        under_review: 0,
        verified: 0,
        rejected: 0
    };
    
    reports.forEach(report => {
        if (stats.hasOwnProperty(report.status)) {
            stats[report.status]++;
        }
    });
    
    const pendingEl = document.getElementById('recruiterPendingReports');
    const underReviewEl = document.getElementById('recruiterUnderReviewReports');
    const verifiedEl = document.getElementById('recruiterVerifiedReports');
    
    if (pendingEl) pendingEl.textContent = stats.submitted;
    if (underReviewEl) underReviewEl.textContent = stats.under_review;
    if (verifiedEl) verifiedEl.textContent = stats.verified;
}

function renderRecruiterFraudReport(report) {
    const statusConfig = {
        'submitted': { class: 'warning', text: 'Submitted', icon: 'fas fa-clock' },
        'under_review': { class: 'info', text: 'Under Review', icon: 'fas fa-search' },
        'verified': { class: 'danger', text: 'Verified Fraud', icon: 'fas fa-check-circle' },
        'rejected': { class: 'success', text: 'Rejected', icon: 'fas fa-times-circle' }
    };
    
    const status = statusConfig[report.status] || statusConfig['submitted'];
    
    return `
        <div class="fraud-report-card ${report.status}">
            <div class="fraud-report-header">
                <div class="fraud-report-info">
                    <div class="fraud-report-title">
                        <i class="fas fa-exclamation-triangle"></i>
                        ${report.entityType}: ${report.entityTitle || 'Untitled'}
                    </div>
                    <div class="fraud-report-meta">
                        <span class="fraud-company">${report.entityCompany || 'Unknown Company'}</span>
                        <span class="fraud-context">${report.context.replace('_', ' ').toUpperCase()}</span>
                    </div>
                </div>
                <div class="fraud-report-status">
                    <span class="status-badge ${status.class}">
                        <i class="${status.icon}"></i>
                        ${status.text}
                    </span>
                </div>
            </div>
            <div class="fraud-report-body">
                <div class="fraud-report-description">
                    <strong>Description:</strong> ${report.description}
                </div>
                <div class="fraud-report-details">
                    <div class="fraud-detail-item">
                        <span class="fraud-label">Reported by:</span>
                        <span>${report.reportedBy?.name || 'Unknown'} (${report.reportedBy?.email || 'Unknown'})</span>
                    </div>
                    <div class="fraud-detail-item">
                        <span class="fraud-label">Reported on:</span>
                        <span>${new Date(report.createdAt).toLocaleString()}</span>
                    </div>
                    ${report.reviewedBy ? `
                        <div class="fraud-detail-item">
                            <span class="fraud-label">Reviewed by Admin:</span>
                            <span>${report.reviewedBy.name} on ${new Date(report.reviewedAt).toLocaleString()}</span>
                        </div>
                    ` : ''}
                    ${report.adminNotes ? `
                        <div class="fraud-detail-item">
                            <span class="fraud-label">Admin Notes:</span>
                            <span>${report.adminNotes}</span>
                        </div>
                    ` : ''}
                </div>
                ${report.evidenceFiles && report.evidenceFiles.length > 0 ? `
                    <div class="fraud-evidence">
                        <strong>Evidence Files:</strong>
                        <div class="evidence-files">
                            ${report.evidenceFiles.map(file => `
                                <a href="${file}" target="_blank" class="evidence-file">
                                    <i class="fas fa-file"></i> ${file.split('/').pop()}
                                </a>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
            ${report.status === 'verified' ? `
                <div class="fraud-report-actions">
                    <div class="alert alert-warning">
                        <i class="fas fa-exclamation-triangle"></i>
                        <strong>Action Required:</strong> This job posting has been flagged as fraudulent. Please provide clarification or take corrective action.
                    </div>
                </div>
            ` : ''}
        </div>
    `;
}