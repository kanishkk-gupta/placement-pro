// Student Dashboard and Features
function loadStudentContent(contentType) {
    const contentArea = document.getElementById('contentArea');
    
    switch (contentType) {
        case 'student-dashboard':
            contentArea.innerHTML = getStudentDashboard();
            initializeDashboardCharts();
            break;
        case 'student-profile':
            contentArea.innerHTML = getStudentProfile();
            initializeProfileForm();
            break;
        case 'job-search':
            contentArea.innerHTML = getJobSearchPage();
            initializeJobSearch();
            break;
        case 'application-tracking':
            contentArea.innerHTML = getApplicationTrackingPage();
            initializeApplicationTracking();
            break;
        case 'my-applications':
            contentArea.innerHTML = getMyApplications();
            break;
        case 'recommendations':
            contentArea.innerHTML = getRecommendations();
            break;
        case 'certificates':
            contentArea.innerHTML = getCertificates();
            initializeCertificates();
            break;
        case 'career-guidance':
            contentArea.innerHTML = getCareerGuidance();
            break;
        case 'peer-network':
            contentArea.innerHTML = getPeerNetwork();
            // Initialize peer internships immediately after rendering
            setTimeout(() => {
                if (typeof initializePeerInternshipsApi === 'function') {
                    initializePeerInternshipsApi();
                }
            }, 100);
            break;
        case 'fraud-reports':
            contentArea.innerHTML = getStudentFraudReports();
            initializeStudentFraudReports();
            break;
        default:
            contentArea.innerHTML = getStudentDashboard();
    }
    
    contentArea.classList.add('fade-in');
}

function getStudentDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-title">
                <h1>Welcome back, ${currentUser.name}!</h1>
                <p class="dashboard-subtitle">Here's your placement journey overview</p>
            </div>
            <div class="dashboard-actions">
                <button class="btn btn-secondary" onclick="openFraudReportModal()">
                    <i class="fas fa-exclamation-triangle"></i> Report Fraud
                </button>
                <button class="btn btn-primary" onclick="quickApply()">
                    <i class="fas fa-plus"></i> Quick Apply
                </button>
            </div>
        </div>

        <div class="grid grid-cols-4 mb-8">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-primary">
                            <i class="fas fa-file-alt"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">5</div>
                            <div class="stat-label">Applications</div>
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
                            <div class="stat-number">2</div>
                            <div class="stat-label">Offers</div>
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
                            <div class="stat-label">Pending</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-chart-line"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">40%</div>
                            <div class="stat-label">Success Rate</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-8">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recent Applications</h3>
                    <a href="#" onclick="loadContent('my-applications')" class="btn btn-sm btn-secondary">View All</a>
                </div>
                <div class="card-body">
                    <div class="application-list">
                        ${getRecentApplicationsHTML()}
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recommended Jobs</h3>
                    <a href="#" onclick="loadContent('job-search')" class="btn btn-sm btn-secondary">View All</a>
                </div>
                <div class="card-body">
                    <div class="job-recommendations">
                        ${getRecommendedJobsHTML()}
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Profile Completion</h3>
                </div>
                <div class="card-body">
                    <div class="progress-section">
                        <div class="progress-item">
                            <span>Basic Information</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 100%"></div>
                            </div>
                            <span class="progress-text">100%</span>
                        </div>
                        <div class="progress-item">
                            <span>Skills & Projects</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 80%"></div>
                            </div>
                            <span class="progress-text">80%</span>
                        </div>
                        <div class="progress-item">
                            <span>Certifications</span>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 60%"></div>
                            </div>
                            <span class="progress-text">60%</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Upcoming Deadlines</h3>
                </div>
                <div class="card-body">
                    <div class="deadline-list">
                        <div class="deadline-item">
                            <div class="deadline-date">
                                <div class="date-day">15</div>
                                <div class="date-month">Feb</div>
                            </div>
                            <div class="deadline-content">
                                <h4>TechCorp Interview</h4>
                                <p>Technical Interview Round</p>
                            </div>
                        </div>
                        <div class="deadline-item">
                            <div class="deadline-date">
                                <div class="date-day">20</div>
                                <div class="date-month">Feb</div>
                            </div>
                            <div class="deadline-content">
                                <h4>DataTech Application</h4>
                                <p>Application Deadline</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getStudentProfile() {
    return `
        <div class="profile-container">
            <!-- Profile Header -->
            <div class="profile-header-section">
                <div class="profile-header-content">
                    <div class="profile-avatar-section">
                        <div class="profile-avatar" id="profileAvatar">
                            <img id="profileImage" src="" alt="Profile Picture" style="display: none;">
                            <i class="fas fa-user" id="profileIcon"></i>
                            <div class="avatar-overlay" onclick="document.getElementById('profilePictureInput').click()">
                                <i class="fas fa-camera"></i>
                            </div>
                        </div>
                        <input type="file" id="profilePictureInput" accept="image/*" style="display: none;">
                    </div>
                    <div class="profile-info">
                        <h1 id="profileDisplayName">${currentUser.name || 'Student'}</h1>
                        <p class="profile-email" id="profileDisplayEmail">Loading...</p>
                        <div class="profile-badges" id="profileBadges">
                            <span class="badge badge-primary" id="profileDepartmentBadge">Loading...</span>
                            <span class="badge badge-secondary" id="profileYearBadge">Loading...</span>
                            <span class="badge badge-success" id="profileCgpaBadge">Loading...</span>
                        </div>
                    </div>
                    <div class="profile-actions">
                        <button class="btn btn-primary" onclick="toggleProfileEdit()" id="editProfileBtn">
                            <i class="fas fa-edit"></i> Edit Profile
                        </button>
                        <button class="btn btn-secondary" onclick="downloadResume()" id="downloadResumeBtn" style="display: none;">
                            <i class="fas fa-download"></i> Download Resume
                        </button>
                    </div>
                </div>
            </div>

            <!-- Quick Stats -->
            <div class="profile-stats">
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-file-alt"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number" id="applicationsCount">0</div>
                        <div class="stat-label">Applications</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-code"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number" id="skillsCount">0</div>
                        <div class="stat-label">Skills</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-project-diagram"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number" id="projectsCount">0</div>
                        <div class="stat-label">Projects</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon">
                        <i class="fas fa-certificate"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number" id="certificatesCount">0</div>
                        <div class="stat-label">Certificates</div>
                    </div>
                </div>
            </div>

            <!-- Resume Upload Section -->
            <div class="card resume-upload-card">
                <div class="card-header">
                    <h3 class="card-title">
                        <i class="fas fa-file-upload"></i> Resume Management
                    </h3>
                    <p class="card-subtitle">Upload your resume for automatic profile parsing</p>
                </div>
                <div class="card-body">
                    <div class="resume-upload-section">
                        <div class="upload-area" id="uploadArea">
                            <div class="upload-content">
                                <i class="fas fa-cloud-upload-alt upload-icon"></i>
                                <h4>Drop your resume here or click to browse</h4>
                                <p>Supports PDF files up to 5MB</p>
                                <input type="file" id="resumeFile" accept=".pdf" style="display: none;">
                                <button class="btn btn-primary" onclick="document.getElementById('resumeFile').click()">
                                    <i class="fas fa-upload"></i> Choose File
                                </button>
                            </div>
                        </div>
                        <div class="upload-progress" id="uploadProgress" style="display: none;">
                            <div class="progress-bar">
                                <div class="progress-fill" id="progressFill"></div>
                            </div>
                            <p class="progress-text" id="progressText">Uploading and parsing resume...</p>
                        </div>
                        <div class="upload-success" id="uploadSuccess" style="display: none;">
                            <i class="fas fa-check-circle"></i>
                            <p>Resume uploaded and parsed successfully!</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Profile Information Tabs -->
            <div class="profile-tabs">
                <div class="tab-nav">
                    <button class="tab-btn active" onclick="switchProfileTab('personal')" data-tab="personal">
                        <i class="fas fa-user"></i> Personal Info
                    </button>
                    <button class="tab-btn" onclick="switchProfileTab('academic')" data-tab="academic">
                        <i class="fas fa-graduation-cap"></i> Academic
                    </button>
                    <button class="tab-btn" onclick="switchProfileTab('skills')" data-tab="skills">
                        <i class="fas fa-code"></i> Skills
                    </button>
                    <button class="tab-btn" onclick="switchProfileTab('projects')" data-tab="projects">
                        <i class="fas fa-project-diagram"></i> Projects
                    </button>
                </div>

                <!-- Personal Information Tab -->
                <div class="tab-content active" id="personal-tab">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">
                                <i class="fas fa-user-edit"></i> Personal Information
                            </h3>
                            <button class="btn btn-outline" onclick="toggleProfileEdit()" id="editPersonalBtn">
                                <i class="fas fa-edit"></i> Edit Personal Info
                            </button>
                        </div>
                        <div class="card-body">
                            <form id="profileForm">
                                <div class="form-grid">
                                    <div class="form-group">
                                        <label class="form-label required">Full Name</label>
                                        <input type="text" class="form-input" name="name" id="profileName" readonly>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label required">Email</label>
                                        <input type="email" class="form-input" name="email" id="profileEmail" readonly>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Phone Number</label>
                                        <input type="tel" class="form-input" name="phone" id="profilePhone" readonly>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Date of Birth</label>
                                        <input type="date" class="form-input" name="dob" id="profileDob" readonly>
                                    </div>
                                    <div class="form-group full-width">
                                        <label class="form-label">Cover Letter</label>
                                        <textarea class="form-textarea" name="coverLetter" id="profileCoverLetter" rows="4" placeholder="Tell us about yourself..." readonly></textarea>
                                    </div>
                                </div>
                                <div class="form-actions" id="profileFormActions" style="display: none;">
                                    <button type="button" class="btn btn-outline" onclick="cancelProfileEdit()">
                                        <i class="fas fa-times"></i> Cancel
                                    </button>
                                    <button type="submit" class="btn btn-primary">
                                        <i class="fas fa-save"></i> Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <!-- Academic Information Tab -->
                <div class="tab-content" id="academic-tab">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">
                                <i class="fas fa-graduation-cap"></i> Academic Information
                            </h3>
                            <button class="btn btn-outline" onclick="toggleAcademicEdit()" id="editAcademicBtn">
                                <i class="fas fa-edit"></i> Edit Academic Info
                            </button>
                        </div>
                        <div class="card-body">
                            <form id="academicForm">
                                <div class="form-grid">
                                    <div class="form-group">
                                        <label class="form-label required">Department</label>
                                        <select class="form-select" name="department" id="profileDepartment" disabled>
                                            <option value="">Select Department</option>
                                            <option value="Computer Science">Computer Science</option>
                                            <option value="Electronics">Electronics</option>
                                            <option value="Mechanical">Mechanical</option>
                                            <option value="Civil">Civil</option>
                                            <option value="Electrical">Electrical</option>
                                            <option value="Chemical">Chemical</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label required">Year of Study</label>
                                        <select class="form-select" name="year" id="profileYear" disabled>
                                            <option value="">Select Year</option>
                                            <option value="1st Year">1st Year</option>
                                            <option value="2nd Year">2nd Year</option>
                                            <option value="3rd Year">3rd Year</option>
                                            <option value="4th Year">4th Year</option>
                                        </select>
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">CGPA</label>
                                        <input type="number" step="0.01" min="0" max="10" class="form-input" name="cgpa" id="profileCgpa" disabled>
                                    </div>
                                </div>
                                <div class="form-actions" id="academicFormActions" style="display: none;">
                                    <button type="button" class="btn btn-outline" onclick="cancelAcademicEdit()">
                                        <i class="fas fa-times"></i> Cancel
                                    </button>
                                    <button type="submit" class="btn btn-primary">
                                        <i class="fas fa-save"></i> Save Changes
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <!-- Skills Tab -->
                <div class="tab-content" id="skills-tab">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">
                                <i class="fas fa-code"></i> Skills & Technologies
                            </h3>
                            <button class="btn btn-outline" onclick="toggleSkillsEdit()" id="editSkillsBtn">
                                <i class="fas fa-edit"></i> Edit Skills
                            </button>
                        </div>
                        <div class="card-body">
                            <div class="skills-display" id="skillsDisplay">
                                <div class="skills-grid" id="skillsList">
                                    <div class="empty-state">
                                        <i class="fas fa-code"></i>
                                        <h4>No skills added yet</h4>
                                        <p>Add your technical skills and technologies to showcase your expertise.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="skills-edit" id="skillsEdit" style="display: none;">
                                <div class="add-skill-form">
                                    <div class="input-group">
                                        <input type="text" placeholder="Enter skill name (e.g., JavaScript, Python, React)" class="form-input" id="newSkill">
                                        <button class="btn btn-primary" onclick="addSkill()">
                                            <i class="fas fa-plus"></i> Add Skill
                                        </button>
                                    </div>
                                    <p class="form-help">Press Enter or click Add Skill to add the skill to your profile.</p>
                                </div>
                                <div class="skills-actions">
                                    <button class="btn btn-outline" onclick="cancelSkillsEdit()">
                                        <i class="fas fa-times"></i> Cancel
                                    </button>
                                    <button class="btn btn-primary" onclick="saveSkills()">
                                        <i class="fas fa-save"></i> Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Projects Tab -->
                <div class="tab-content" id="projects-tab">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">
                                <i class="fas fa-project-diagram"></i> Academic Projects
                            </h3>
                            <button class="btn btn-outline" onclick="toggleProjectsEdit()" id="editProjectsBtn">
                                <i class="fas fa-edit"></i> Edit Projects
                            </button>
                        </div>
                        <div class="card-body">
                            <div class="projects-display" id="projectsDisplay">
                                <div class="projects-grid" id="projectsList">
                                    <div class="empty-state">
                                        <i class="fas fa-project-diagram"></i>
                                        <h4>No projects added yet</h4>
                                        <p>Add your academic and personal projects to showcase your work.</p>
                                    </div>
                                </div>
                            </div>
                            <div class="projects-edit" id="projectsEdit" style="display: none;">
                                <div class="add-project-form">
                                    <div class="form-grid">
                                        <div class="form-group">
                                            <label class="form-label required">Project Title</label>
                                            <input type="text" class="form-input" id="projectTitle" placeholder="Enter project title">
                                        </div>
                                        <div class="form-group">
                                            <label class="form-label">Duration</label>
                                            <input type="text" class="form-input" id="projectDuration" placeholder="e.g., 3 months, 6 weeks">
                                        </div>
                                        <div class="form-group full-width">
                                            <label class="form-label required">Description</label>
                                            <textarea class="form-textarea" id="projectDescription" rows="3" placeholder="Describe your project, what you built, and what you learned"></textarea>
                                        </div>
                                        <div class="form-group full-width">
                                            <label class="form-label">Technologies Used</label>
                                            <input type="text" class="form-input" id="projectTechnologies" placeholder="e.g., React, Node.js, MongoDB, Python">
                                            <p class="form-help">Separate multiple technologies with commas</p>
                                        </div>
                                    </div>
                                    <button class="btn btn-primary" onclick="addProject()">
                                        <i class="fas fa-plus"></i> Add Project
                                    </button>
                                </div>
                                <div class="projects-actions">
                                    <button class="btn btn-outline" onclick="cancelProjectsEdit()">
                                        <i class="fas fa-times"></i> Cancel
                                    </button>
                                    <button class="btn btn-primary" onclick="saveProjects()">
                                        <i class="fas fa-save"></i> Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Experience Section -->
        <div class="card mt-6">
            <div class="card-header">
                <h3 class="card-title">Work Experience</h3>
            </div>
            <div class="card-body">
                <div class="experience-list" id="experienceList">
                    <div class="experience-item">
                        <h4>Software Developer Intern</h4>
                        <p class="company">TechCorp Inc.</p>
                        <p class="duration">June 2023 - August 2023</p>
                        <p class="description">Developed web applications using React and Node.js. Collaborated with team on various projects.</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Education Section -->
        <div class="card mt-6">
            <div class="card-header">
                <h3 class="card-title">Education</h3>
            </div>
            <div class="card-body">
                <div class="education-list" id="educationList">
                    <div class="education-item">
                        <h4>Bachelor of Technology in Computer Science</h4>
                        <p class="institution">University Name</p>
                        <p class="duration">2020 - 2024</p>
                        <p class="cgpa">CGPA: 8.5/10</p>
                    </div>
                </div>
            </div>
        </div>

        <div class="form-actions mt-6">
            <button class="btn btn-primary" onclick="saveProfile()">Save Changes</button>
            <button class="btn btn-secondary">Cancel</button>
        </div>
    `;
}

function getJobSearch() {
    return `
        <div class="page-header">
            <h1>Job Search</h1>
            <p>Find the perfect opportunity for your career</p>
        </div>

        <div class="search-filters mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="grid grid-cols-4">
                        <div class="form-group">
                            <label class="form-label">Search Jobs</label>
                            <input type="text" class="form-input" placeholder="Job title, company, skills..." id="jobSearch">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Location</label>
                            <select class="form-select" id="locationFilter">
                                <option value="">All Locations</option>
                                <option value="Bangalore">Bangalore</option>
                                <option value="Mumbai">Mumbai</option>
                                <option value="Delhi">Delhi</option>
                                <option value="Pune">Pune</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Job Type</label>
                            <select class="form-select" id="typeFilter">
                                <option value="">All Types</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Internship">Internship</option>
                                <option value="Part-time">Part-time</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Department</label>
                            <select class="form-select" id="departmentFilter">
                                <option value="">All Departments</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mechanical">Mechanical</option>
                            </select>
                        </div>
                    </div>
                    <div class="filter-actions">
                        <button class="btn btn-primary" onclick="searchJobs()">Search</button>
                        <button class="btn btn-secondary" onclick="clearFilters()">Clear</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="job-results">
            <div class="results-header">
                <h3>Available Opportunities</h3>
                <div class="results-count">Showing 12 of 45 jobs</div>
            </div>
            
            <div class="job-grid">
                ${getJobListHTML()}
            </div>
        </div>
    `;
}

function getJobListHTML() {
    return mockData.jobs.map(job => `
        <div class="job-card">
            <div class="job-header">
                <div class="company-logo">
                    <i class="fas fa-building"></i>
                </div>
                <div class="job-title-company">
                    <h4>${job.title}</h4>
                    <p class="company-name">${job.company}</p>
                </div>
                <div class="job-actions">
                    <button class="btn btn-sm btn-primary" onclick="applyToJob(${job.id})">
                        <i class="fas fa-paper-plane"></i> Apply
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="saveJob(${job.id})">
                        <i class="fas fa-bookmark"></i>
                    </button>
                </div>
            </div>
            <div class="job-details">
                <div class="job-meta">
                    <span class="job-type">${job.type}</span>
                    <span class="job-location">${job.location}</span>
                    <span class="job-salary">${job.salary}</span>
                </div>
                <div class="job-requirements">
                    <h5>Required Skills:</h5>
                    <div class="skill-tags">
                        ${job.requirements.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                    </div>
                </div>
                <div class="job-deadline">
                    <i class="fas fa-clock"></i> Apply by ${formatDate(job.deadline)}
                </div>
            </div>
        </div>
    `).join('');
}

function getMyApplications() {
    return `
        <div class="page-header">
            <h1>My Applications</h1>
            <p>Track your job application status</p>
        </div>

        <div class="application-stats mb-6">
            <div class="grid grid-cols-4">
                <div class="stat-card">
                    <div class="stat-icon bg-info">
                        <i class="fas fa-file-alt"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number">5</div>
                        <div class="stat-label">Total Applications</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon bg-warning">
                        <i class="fas fa-hourglass-half"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number">2</div>
                        <div class="stat-label">Under Review</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon bg-success">
                        <i class="fas fa-calendar-check"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number">1</div>
                        <div class="stat-label">Interview Scheduled</div>
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-icon bg-success">
                        <i class="fas fa-handshake"></i>
                    </div>
                    <div class="stat-content">
                        <div class="stat-number">2</div>
                        <div class="stat-label">Offers Received</div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Application Timeline</h3>
                <div class="card-actions">
                    <select class="form-select">
                        <option>All Status</option>
                        <option>Applied</option>
                        <option>Under Review</option>
                        <option>Interview Scheduled</option>
                        <option>Offer Received</option>
                    </select>
                </div>
            </div>
            <div class="card-body">
                <div class="applications-list">
                    ${getApplicationListHTML()}
                </div>
            </div>
        </div>
    `;
}

function getApplicationListHTML() {
    return mockData.applications.map(application => {
        const job = mockData.jobs.find(j => j.id === application.jobId);
        if (!job) return '';
        
        return `
            <div class="application-item">
                <div class="application-info">
                    <div class="job-info">
                        <h4>${job.title}</h4>
                        <p class="company">${job.company}</p>
                        <p class="application-date">Applied on ${formatDate(application.appliedDate)}</p>
                    </div>
                    <div class="application-status">
                        <span class="status-badge ${getStatusBadgeClass(application.status)}">${application.status}</span>
                    </div>
                </div>
                <div class="application-timeline">
                    <div class="timeline-item active">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                            <h5>Application Submitted</h5>
                            <p>${formatDate(application.appliedDate)}</p>
                        </div>
                    </div>
                    <div class="timeline-item ${application.status !== 'Applied' ? 'active' : ''}">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                            <h5>Under Review</h5>
                            <p>${application.status !== 'Applied' ? formatDate(application.lastUpdate) : 'Pending'}</p>
                        </div>
                    </div>
                    <div class="timeline-item ${application.status === 'Interview Scheduled' || application.status === 'Offer Received' ? 'active' : ''}">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                            <h5>Interview</h5>
                            <p>${application.status === 'Interview Scheduled' ? 'Scheduled' : 'Pending'}</p>
                        </div>
                    </div>
                    <div class="timeline-item ${application.status === 'Offer Received' ? 'active' : ''}">
                        <div class="timeline-marker"></div>
                        <div class="timeline-content">
                            <h5>Decision</h5>
                            <p>Pending</p>
                        </div>
                    </div>
                </div>
                <div class="application-actions">
                    <button class="btn btn-sm btn-secondary">View Details</button>
                    <button class="btn btn-sm btn-primary">Send Follow-up</button>
                </div>
            </div>
        `;
    }).join('');
}

// Helper functions
function getRecentApplicationsHTML() {
    return mockData.applications.slice(0, 3).map(application => {
        const job = mockData.jobs.find(j => j.id === application.jobId);
        if (!job) return '';
        
        return `
            <div class="recent-application">
                <div class="application-info">
                    <h4>${job.title}</h4>
                    <p>${job.company}</p>
                </div>
                <div class="application-status">
                    <span class="status-badge ${getStatusBadgeClass(application.status)}">${application.status}</span>
                </div>
            </div>
        `;
    }).join('');
}

function getRecommendedJobsHTML() {
    return mockData.jobs.slice(0, 3).map(job => `
        <div class="recommended-job">
            <div class="job-info">
                <h4>${job.title}</h4>
                <p>${job.company}</p>
                <p class="job-location">${job.location}</p>
            </div>
            <button class="btn btn-sm btn-primary" onclick="applyToJob(${job.id})">
                Apply Now
            </button>
        </div>
    `).join('');
}

// Event handlers
function applyToJob(jobId) {
    // This function is now handled by student-jobs.js
    if (typeof window.applyToJob === 'function') {
        window.applyToJob(jobId);
    } else {
        showNotification('Application submitted successfully!', 'success');
    }
}

function saveJob(jobId) {
    // This function is now handled by student-jobs.js
    if (typeof window.saveJob === 'function') {
        window.saveJob(jobId);
    } else {
        showNotification('Job saved to your favorites!', 'info');
    }
}

function quickApply() {
    loadContent('job-search');
}

// Download resume function
function downloadResume() {
    if (currentUser?.profile?.resumeFile) {
        const link = document.createElement('a');
        link.href = `/uploads/resume-${currentUser.profile.resumeFile}`;
        link.download = `resume-${currentUser.name}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        showNotification('Resume download started', 'info');
    } else {
        showNotification('No resume file found', 'warning');
    }
}

function addSkill() {
    const skillInput = document.getElementById('newSkill');
    const skill = skillInput.value.trim();
    
    if (!skill) {
        showNotification('Please enter a skill name', 'error');
        return;
    }
    
    // Add to current user data
    if (!currentUser.profile) {
        currentUser.profile = {};
    }
    if (!currentUser.profile.skills) {
        currentUser.profile.skills = [];
    }
    
    // Check if skill already exists
    if (currentUser.profile.skills.includes(skill)) {
        showNotification('Skill already exists', 'warning');
        return;
    }
    
    currentUser.profile.skills.push(skill);
    
    // Refresh skills display
    loadSkills();
    
    skillInput.value = '';
    showNotification('Skill added successfully!', 'success');
}

function removeSkill(button) {
    const skillTag = button.parentElement;
    const skillText = skillTag.textContent.replace('×', '').trim();
    
    // Remove from current user data
    if (currentUser?.profile?.skills) {
        const index = currentUser.profile.skills.indexOf(skillText);
        if (index > -1) {
            currentUser.profile.skills.splice(index, 1);
        }
    }
    
    // Remove from DOM
    skillTag.remove();
    
    // Refresh skills display
    loadSkills();
    
    showNotification('Skill removed successfully!', 'info');
}

function addProject() {
    const title = document.getElementById('projectTitle').value.trim();
    const description = document.getElementById('projectDescription').value.trim();
    const technologies = document.getElementById('projectTechnologies').value.trim();
    const duration = document.getElementById('projectDuration').value.trim();
    
    if (!title || !description) {
        showNotification('Please fill in title and description', 'error');
        return;
    }
    
    // Add to current user data
    if (!currentUser.profile) {
        currentUser.profile = {};
    }
    if (!currentUser.profile.projects) {
        currentUser.profile.projects = [];
    }
    
    const techArray = technologies ? technologies.split(',').map(t => t.trim()) : [];
    
    const newProject = {
        title,
        description,
        technologies: techArray,
        duration
    };
    
    // Check if we're editing an existing project
    if (window.editingProjectIndex !== undefined) {
        currentUser.profile.projects[window.editingProjectIndex] = newProject;
        delete window.editingProjectIndex;
        showNotification('Project updated successfully!', 'success');
    } else {
        currentUser.profile.projects.push(newProject);
        showNotification('Project added successfully!', 'success');
    }
    
    // Refresh projects display
    loadProjects();
    
    // Clear form
    document.getElementById('projectTitle').value = '';
    document.getElementById('projectDescription').value = '';
    document.getElementById('projectTechnologies').value = '';
    document.getElementById('projectDuration').value = '';
}

// Edit project
function editProject(index) {
    const projects = currentUser?.profile?.projects || [];
    const project = projects[index];
    
    if (!project) return;
    
    // Fill form with project data
    document.getElementById('projectTitle').value = project.title || '';
    document.getElementById('projectDescription').value = project.description || '';
    document.getElementById('projectTechnologies').value = (project.technologies || []).join(', ');
    document.getElementById('projectDuration').value = project.duration || '';
    
    // Store editing index
    window.editingProjectIndex = index;
    
    // Switch to edit mode
    toggleProjectsEdit();
    
    showNotification('Project loaded for editing', 'info');
}

// Delete project
function deleteProject(index) {
    if (confirm('Are you sure you want to delete this project?')) {
        const projects = currentUser?.profile?.projects || [];
        projects.splice(index, 1);
        
        // Refresh projects display
        loadProjects();
        
        showNotification('Project deleted successfully!', 'success');
    }
}

function removeProject(button) {
    button.closest('.project-item').remove();
    showNotification('Project removed successfully!', 'info');
}

function editProject(button) {
    // Simple edit functionality - could be enhanced with a modal
    const projectItem = button.closest('.project-item');
    const title = projectItem.querySelector('h4').textContent;
    const description = projectItem.querySelector('p').textContent;
    
    // For now, just remove and let user add again
    projectItem.remove();
    
    // Pre-fill the form
    document.getElementById('projectTitle').value = title;
    document.getElementById('projectDescription').value = description;
    
    showNotification('Project moved to form for editing', 'info');
}

function saveProfile() {
    showNotification('Profile updated successfully!', 'success');
    // Implement profile save logic
}

function initializeProfileForm() {
    // Add form validation and enhancement logic
    loadUserProfile();
    setupResumeUpload();
    setupProfilePictureUpload();
    setupProfileFormSubmission();
    setupTabNavigation();
    updateProfileStats();
}

// Setup tab navigation
function setupTabNavigation() {
    // Add event listeners for tab switching
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const tabName = e.currentTarget.getAttribute('data-tab');
            switchProfileTab(tabName);
        });
    });
    
    // Add Enter key support for skill input
    const skillInput = document.getElementById('newSkill');
    if (skillInput) {
        skillInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                addSkill();
            }
        });
    }
}

// Tab Navigation Functions
function switchProfileTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected tab content
    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }
    
    // Add active class to selected tab button
    const selectedBtn = document.querySelector(`[data-tab="${tabName}"]`);
    if (selectedBtn) {
        selectedBtn.classList.add('active');
    }
    
    // Load data for the selected tab
    loadTabData(tabName);
}

function loadTabData(tabName) {
    switch(tabName) {
        case 'personal':
            loadPersonalInfo();
            break;
        case 'academic':
            loadAcademicInfo();
            break;
        case 'skills':
            loadSkills();
            break;
        case 'projects':
            loadProjects();
            break;
    }
}

// Profile Stats Update
async function updateProfileStats() {
    try {
        const response = await fetch('/api/profile', {
            credentials: 'include'
        });
        
        if (response.ok) {
            const data = await response.json();
            const user = data.user;
            
            // Update stats
            document.getElementById('applicationsCount').textContent = '0'; // TODO: Get from applications API
            document.getElementById('skillsCount').textContent = user.profile?.skills?.length || 0;
            document.getElementById('projectsCount').textContent = user.profile?.projects?.length || 0;
            document.getElementById('certificatesCount').textContent = '0'; // TODO: Get from certificates API
        }
    } catch (error) {
        console.error('Error loading profile stats:', error);
    }
}

// Setup profile form submission
function setupProfileFormSubmission() {
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileFormSubmit);
    }
    
    const academicForm = document.getElementById('academicForm');
    if (academicForm) {
        academicForm.addEventListener('submit', handleAcademicFormSubmit);
    }
}

// Handle profile form submission
async function handleProfileFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const profileData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        dateOfBirth: formData.get('dob'),
        coverLetter: formData.get('coverLetter')
    };
    
    try {
        const data = await apiCall('/api/profile', {
            method: 'PUT',
            body: JSON.stringify(profileData)
        });
        
        if (data) {
            showNotification('Profile updated successfully!', 'success');
            // Update the display values
            updateProfileDisplay(profileData);
            // Switch back to view mode
            toggleProfileEdit();
            // Refresh global data
            refreshData();
        }
    } catch (error) {
        console.error('Profile update error:', error);
        showNotification('Failed to update profile: ' + error.message, 'error');
    }
}

// Handle academic form submission
async function handleAcademicFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const academicData = {
        department: formData.get('department'),
        year: formData.get('year'),
        cgpa: parseFloat(formData.get('cgpa'))
    };
    
    try {
        const data = await apiCall('/api/profile', {
            method: 'PUT',
            body: JSON.stringify(academicData)
        });
        
        if (data) {
            showNotification('Academic information updated successfully!', 'success');
            // Update the display values
            updateProfileDisplay(academicData);
            // Switch back to view mode
            cancelAcademicEdit();
            // Refresh global data
            refreshData();
        }
    } catch (error) {
        console.error('Academic update error:', error);
        showNotification('Failed to update academic information: ' + error.message, 'error');
    }
}

// Update profile display after successful update
function updateProfileDisplay(profileData) {
    // Update profile overview section
    if (profileData.name) {
        document.getElementById('profileDisplayName').textContent = profileData.name;
    }
    if (profileData.email) {
        document.getElementById('profileDisplayEmail').textContent = profileData.email;
    }
    if (profileData.department) {
        document.getElementById('profileDepartmentBadge').textContent = profileData.department;
    }
    if (profileData.year) {
        document.getElementById('profileYearBadge').textContent = profileData.year;
    }
    if (profileData.cgpa) {
        document.getElementById('profileCgpaBadge').textContent = `CGPA: ${profileData.cgpa}`;
    }
}

// Load user profile data
async function loadUserProfile() {
    try {
        const data = await apiCall('/api/profile');
        if (data && data.user && data.user.profile) {
            updateProfileForm(data.user);
        }
    } catch (error) {
        console.error('Error loading profile:', error);
        showNotification('Failed to load profile data', 'error');
    }
}

// Update profile form with user data
function updateProfileForm(user) {
    const profile = user.profile || {};
    
    // Update profile display
    document.getElementById('profileDisplayName').textContent = user.name || 'Student';
    document.getElementById('profileDisplayEmail').textContent = user.email || 'Loading...';
    
    // Update badges
    document.getElementById('profileDepartmentBadge').textContent = profile.department || 'Not Set';
    document.getElementById('profileYearBadge').textContent = profile.year || 'Not Set';
    document.getElementById('profileCgpaBadge').textContent = profile.cgpa ? 
        `CGPA: ${profile.cgpa}` : 'CGPA: Not Set';
    
    // Update basic info
    if (document.getElementById('profileName')) document.getElementById('profileName').value = user.name || '';
    if (document.getElementById('profileEmail')) document.getElementById('profileEmail').value = user.email || '';
    if (document.getElementById('profilePhone')) document.getElementById('profilePhone').value = profile.phone || '';
    if (document.getElementById('profileDob')) document.getElementById('profileDob').value = profile.dateOfBirth ? profile.dateOfBirth.split('T')[0] : '';
    if (document.getElementById('profileDepartment')) document.getElementById('profileDepartment').value = profile.department || '';
    if (document.getElementById('profileYear')) document.getElementById('profileYear').value = profile.year || '';
    if (document.getElementById('profileCgpa')) document.getElementById('profileCgpa').value = profile.cgpa || '';
    if (document.getElementById('profileCoverLetter')) document.getElementById('profileCoverLetter').value = profile.coverLetter || '';
    
    // Update skills
    if (profile.skills && profile.skills.length > 0) {
        updateSkillsList(profile.skills);
    }
    
    // Update projects
    if (profile.projects && profile.projects.length > 0) {
        updateProjectsList(profile.projects);
    }
    
    // Update experience
    if (profile.experience && profile.experience.length > 0) {
        updateExperienceList(profile.experience);
    }
    
    // Update education
    if (profile.education && profile.education.length > 0) {
        updateEducationList(profile.education);
    }
    
    // Store user data globally for easy access
    currentUser = user;
}

// Load personal information
function loadPersonalInfo() {
    // Personal info is already loaded in loadUserProfile
    console.log('Personal info loaded');
}

// Load academic information
function loadAcademicInfo() {
    // Academic info is already loaded in loadUserProfile
    console.log('Academic info loaded');
}

// Load skills
function loadSkills() {
    const skillsList = document.getElementById('skillsList');
    if (!skillsList) return;
    
    // Clear existing content
    skillsList.innerHTML = '';
    
    // Get skills from profile data
    const skills = currentUser?.profile?.skills || [];
    
    if (skills.length === 0) {
        skillsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-code"></i>
                <h4>No skills added yet</h4>
                <p>Add your technical skills and technologies to showcase your expertise.</p>
            </div>
        `;
        return;
    }
    
    // Display skills
    skills.forEach(skill => {
        const skillTag = document.createElement('span');
        skillTag.className = 'skill-tag';
        skillTag.innerHTML = `${skill} <span class="remove-skill" onclick="removeSkill(this)">×</span>`;
        skillsList.appendChild(skillTag);
    });
}

// Load projects
function loadProjects() {
    const projectsList = document.getElementById('projectsList');
    if (!projectsList) return;
    
    // Clear existing content
    projectsList.innerHTML = '';
    
    // Get projects from profile data
    const projects = currentUser?.profile?.projects || [];
    
    if (projects.length === 0) {
        projectsList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-project-diagram"></i>
                <h4>No projects added yet</h4>
                <p>Add your academic and personal projects to showcase your work.</p>
            </div>
        `;
        return;
    }
    
    // Display projects
    projects.forEach((project, index) => {
        const projectCard = document.createElement('div');
        projectCard.className = 'project-card';
        
        const techArray = project.technologies || [];
        const techTags = techArray.map(tech => `<span class="project-tech-tag">${tech}</span>`).join('');
        
        projectCard.innerHTML = `
            <div class="project-actions">
                <button class="btn-icon edit" onclick="editProject(${index})" title="Edit Project">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn-icon delete" onclick="deleteProject(${index})" title="Delete Project">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <h4>${project.title}</h4>
            <p class="project-description">${project.description}</p>
            <div class="project-technologies">${techTags}</div>
            <div class="project-duration">${project.duration || 'Duration not specified'}</div>
        `;
        
        projectsList.appendChild(projectCard);
    });
}

// Update skills list
function updateSkillsList(skills) {
    const skillsList = document.getElementById('skillsList');
    if (skillsList) {
        skillsList.innerHTML = skills.map(skill => 
            `<span class="skill-tag">${skill} <button onclick="removeSkill(this)">×</button></span>`
        ).join('');
    }
}

// Update projects list
function updateProjectsList(projects) {
    const projectsList = document.getElementById('projectsList');
    if (projectsList) {
        projectsList.innerHTML = projects.map(project => `
            <div class="project-item">
                <h4>${project.title || 'Untitled Project'}</h4>
                <p>${project.description || 'No description available'}</p>
                <div class="project-tags">
                    ${(project.technologies || []).map(tech => `<span class="tag">${tech}</span>`).join('')}
                </div>
                <div class="project-actions">
                    <button class="btn btn-sm btn-secondary">Edit</button>
                    <button class="btn btn-sm btn-danger">Delete</button>
                </div>
            </div>
        `).join('');
    }
}

// Update experience list
function updateExperienceList(experience) {
    const experienceList = document.getElementById('experienceList');
    if (experienceList) {
        experienceList.innerHTML = experience.map(exp => `
            <div class="experience-item">
                <h4>${exp.position || 'Position'}</h4>
                <p class="company">${exp.company || 'Company'}</p>
                <p class="duration">${formatDateRange(exp.startDate, exp.endDate, exp.current)}</p>
                <p class="description">${exp.description || 'No description available'}</p>
            </div>
        `).join('');
    }
}

// Update education list
function updateEducationList(education) {
    const educationList = document.getElementById('educationList');
    if (educationList) {
        educationList.innerHTML = education.map(edu => `
            <div class="education-item">
                <h4>${edu.degree || 'Degree'} ${edu.field ? `in ${edu.field}` : ''}</h4>
                <p class="institution">${edu.institution || 'Institution'}</p>
                <p class="duration">${formatDateRange(edu.startDate, edu.endDate, edu.current)}</p>
                ${edu.cgpa ? `<p class="cgpa">CGPA: ${edu.cgpa}</p>` : ''}
            </div>
        `).join('');
    }
}

// Format date range
function formatDateRange(startDate, endDate, current) {
    if (!startDate) return 'Duration not specified';
    
    const start = new Date(startDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    const end = current ? 'Present' : (endDate ? new Date(endDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : '');
    
    return `${start} - ${end}`;
}

// Setup resume upload functionality
function setupResumeUpload() {
    const fileInput = document.getElementById('resumeFile');
    const uploadArea = document.getElementById('uploadArea');
    
    if (fileInput) {
        fileInput.addEventListener('change', handleResumeUpload);
    }
    
    if (uploadArea) {
        uploadArea.addEventListener('dragover', handleDragOver);
        uploadArea.addEventListener('dragleave', handleDragLeave);
        uploadArea.addEventListener('drop', handleDrop);
        uploadArea.addEventListener('click', () => fileInput.click());
    }
}

// Handle resume upload
async function handleResumeUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    if (file.type !== 'application/pdf') {
        showNotification('Please select a PDF file', 'error');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        showNotification('File size must be less than 5MB', 'error');
        return;
    }
    
    await uploadResume(file);
}

// Handle drag and drop
function handleDragOver(e) {
    e.preventDefault();
    e.currentTarget.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    e.currentTarget.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        const file = files[0];
        if (file.type === 'application/pdf') {
            uploadResume(file);
        } else {
            showNotification('Please drop a PDF file', 'error');
        }
    }
}

// Upload resume to server
async function uploadResume(file) {
    const formData = new FormData();
    formData.append('resume', file);
    
    // Show progress
    showUploadProgress();
    
    try {
        const response = await fetch('/api/resume/upload', {
            method: 'POST',
            body: formData,
            credentials: 'include'
        });
        
        const data = await response.json();
        
        if (response.ok) {
            showUploadSuccess();
            updateProfileForm({ profile: data.profile });
            showNotification('Resume uploaded and parsed successfully!', 'success');
        } else {
            throw new Error(data.message || 'Upload failed');
        }
    } catch (error) {
        console.error('Upload error:', error);
        showNotification('Failed to upload resume: ' + error.message, 'error');
        hideUploadProgress();
    }
}

// Show upload progress
function showUploadProgress() {
    document.getElementById('uploadArea').style.display = 'none';
    document.getElementById('uploadProgress').style.display = 'block';
    document.getElementById('uploadSuccess').style.display = 'none';
}

// Show upload success
function showUploadSuccess() {
    document.getElementById('uploadArea').style.display = 'none';
    document.getElementById('uploadProgress').style.display = 'none';
    document.getElementById('uploadSuccess').style.display = 'block';
    
    // Reset after 3 seconds
    setTimeout(() => {
        document.getElementById('uploadArea').style.display = 'block';
        document.getElementById('uploadSuccess').style.display = 'none';
    }, 3000);
}

// Hide upload progress
function hideUploadProgress() {
    document.getElementById('uploadArea').style.display = 'block';
    document.getElementById('uploadProgress').style.display = 'none';
    document.getElementById('uploadSuccess').style.display = 'none';
}

// Generate career guidance
async function generateCareerGuidance() {
    const loading = document.getElementById('guidanceLoading');
    const content = document.getElementById('guidanceContent');
    
    loading.style.display = 'block';
    content.innerHTML = '';
    
    try {
        const response = await fetch('/api/career-guidance', {
            credentials: 'include'
        });
        
        const data = await response.json();
        
        if (response.ok) {
            const guidance = data.guidance;
            content.innerHTML = renderStructuredGuidance(guidance);
        } else {
            throw new Error(data.message || 'Failed to generate guidance');
        }
    } catch (error) {
        console.error('Guidance error:', error);
        content.innerHTML = `
            <div class="guidance-error">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Failed to generate career guidance: ${error.message}</p>
            </div>
        `;
    } finally {
        loading.style.display = 'none';
    }
}

// Render structured guidance with visual indicators
function renderStructuredGuidance(guidance) {
    return `
        <div class="guidance-dashboard">
            <!-- Overall Score Card -->
            <div class="score-card">
                <div class="score-circle ${getScoreClass(guidance.overallScore)}">
                    <div class="score-number">${guidance.overallScore}</div>
                    <div class="score-label">Overall Score</div>
                </div>
                <div class="score-details">
                    <h3 class="score-status ${getStatusClass(guidance.overallStatus)}">${guidance.overallStatus}</h3>
                    <p class="score-message">${guidance.overallMessage}</p>
                </div>
            </div>

            <!-- Strengths & Improvements Grid -->
            <div class="guidance-grid">
                <div class="guidance-section">
                    <h3 class="section-title">
                        <i class="fas fa-check-circle text-green"></i>
                        Strengths
                    </h3>
                    <div class="items-list">
                        ${guidance.strengths.map(item => `
                            <div class="guidance-item strength-item">
                                <div class="item-header">
                                    <span class="item-title">${item.title}</span>
                                    <span class="status-badge ${getStatusClass(item.status)}">${item.status}</span>
                                </div>
                                <p class="item-description">${item.description}</p>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <div class="guidance-section">
                    <h3 class="section-title">
                        <i class="fas fa-exclamation-triangle text-orange"></i>
                        Areas for Improvement
                    </h3>
                    <div class="items-list">
                        ${guidance.improvements.map(item => `
                            <div class="guidance-item improvement-item">
                                <div class="item-header">
                                    <span class="item-title">${item.title}</span>
                                    <span class="priority-badge ${getPriorityClass(item.priority)}">${item.priority}</span>
                                </div>
                                <p class="item-description">${item.description}</p>
                                <div class="action-item">
                                    <i class="fas fa-lightbulb"></i>
                                    <span>${item.action}</span>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>

            <!-- Career Paths -->
            <div class="career-paths-section">
                <h3 class="section-title">
                    <i class="fas fa-route text-blue"></i>
                    Recommended Career Paths
                </h3>
                <div class="career-paths-grid">
                    ${guidance.careerPaths.map(path => `
                        <div class="career-path-card">
                            <div class="path-header">
                                <h4 class="path-title">${path.title}</h4>
                                <div class="match-score ${getMatchClass(path.match)}">
                                    ${path.match}% Match
                                </div>
                            </div>
                            <p class="path-description">${path.description}</p>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Next Steps -->
            <div class="next-steps-section">
                <h3 class="section-title">
                    <i class="fas fa-tasks text-purple"></i>
                    Next Steps
                </h3>
                <div class="steps-timeline">
                    ${guidance.nextSteps.map((step, index) => `
                        <div class="timeline-item">
                            <div class="timeline-marker ${getPriorityClass(step.priority)}">${index + 1}</div>
                            <div class="timeline-content">
                                <div class="step-header">
                                    <span class="step-action">${step.action}</span>
                                    <span class="step-timeline">${step.timeline}</span>
                                </div>
                                <span class="priority-tag ${getPriorityClass(step.priority)}">${step.priority} priority</span>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Skill Gaps -->
            <div class="skill-gaps-section">
                <h3 class="section-title">
                    <i class="fas fa-graduation-cap text-red"></i>
                    Skill Gaps to Address
                </h3>
                <div class="skill-gaps-grid">
                    ${guidance.skillGaps.map(skill => `
                        <div class="skill-gap-card">
                            <div class="skill-header">
                                <h4 class="skill-name">${skill.skill}</h4>
                                <span class="importance-badge ${getPriorityClass(skill.importance)}">${skill.importance}</span>
                            </div>
                            <div class="skill-resources">
                                <p class="resources-label">Resources:</p>
                                <ul class="resources-list">
                                    ${skill.resources.map(resource => `<li>${resource}</li>`).join('')}
                                </ul>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>

            <!-- Interview Tips -->
            <div class="interview-tips-section">
                <h3 class="section-title">
                    <i class="fas fa-comments text-green"></i>
                    Interview Preparation Tips
                </h3>
                <div class="tips-grid">
                    ${guidance.interviewTips.map(tip => `
                        <div class="tip-card">
                            <i class="fas fa-lightbulb"></i>
                            <span>${tip}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
}

// Helper functions for styling
function getScoreClass(score) {
    if (score >= 80) return 'excellent';
    if (score >= 60) return 'good';
    if (score >= 40) return 'average';
    return 'needs-improvement';
}

function getStatusClass(status) {
    const statusMap = {
        'excellent': 'excellent',
        'good': 'good',
        'average': 'average',
        'needs-improvement': 'needs-improvement'
    };
    return statusMap[status] || 'average';
}

function getPriorityClass(priority) {
    const priorityMap = {
        'high': 'high',
        'medium': 'medium',
        'low': 'low'
    };
    return priorityMap[priority] || 'medium';
}

function getMatchClass(match) {
    if (match >= 80) return 'excellent';
    if (match >= 60) return 'good';
    if (match >= 40) return 'average';
    return 'needs-improvement';
}

// Profile Picture Functions
function setupProfilePictureUpload() {
    const profilePictureInput = document.getElementById('profilePictureInput');
    if (profilePictureInput) {
        profilePictureInput.addEventListener('change', handleProfilePictureUpload);
    }
}

function handleProfilePictureUpload(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const profileImage = document.getElementById('profileImage');
            const profileIcon = document.getElementById('profileIcon');
            const removeBtn = document.getElementById('removePictureBtn');
            
            profileImage.src = e.target.result;
            profileImage.style.display = 'block';
            profileIcon.style.display = 'none';
            removeBtn.style.display = 'inline-block';
        };
        reader.readAsDataURL(file);
    }
}

function removeProfilePicture() {
    const profileImage = document.getElementById('profileImage');
    const profileIcon = document.getElementById('profileIcon');
    const removeBtn = document.getElementById('removePictureBtn');
    const profilePictureInput = document.getElementById('profilePictureInput');
    
    profileImage.src = '';
    profileImage.style.display = 'none';
    profileIcon.style.display = 'block';
    removeBtn.style.display = 'none';
    profilePictureInput.value = '';
}

// Profile Edit Functions
function toggleProfileEdit() {
    const editBtn = document.getElementById('editPersonalBtn');
    const formActions = document.getElementById('profileFormActions');
    const inputs = document.querySelectorAll('#profileForm input, #profileForm select, #profileForm textarea');
    
    if (editBtn && editBtn.textContent.includes('Edit')) {
        // Enable edit mode
        editBtn.innerHTML = '<i class="fas fa-eye"></i> View';
        if (formActions) formActions.style.display = 'flex';
        inputs.forEach(input => {
            input.removeAttribute('readonly');
            input.disabled = false;
        });
    } else {
        // Disable edit mode
        if (editBtn) editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Personal Info';
        if (formActions) formActions.style.display = 'none';
        inputs.forEach(input => {
            input.setAttribute('readonly', 'readonly');
            input.disabled = true;
        });
    }
}

function cancelProfileEdit() {
    toggleProfileEdit();
    // Reset form to original values
    loadUserProfile();
}

// Academic Edit Functions
function toggleAcademicEdit() {
    const editBtn = document.getElementById('editAcademicBtn');
    const academicFormActions = document.getElementById('academicFormActions');
    const inputs = document.querySelectorAll('#academicForm input, #academicForm select');
    
    if (editBtn && editBtn.textContent.includes('Edit')) {
        // Enable edit mode
        editBtn.innerHTML = '<i class="fas fa-eye"></i> View';
        if (academicFormActions) academicFormActions.style.display = 'flex';
        inputs.forEach(input => {
            input.disabled = false;
            input.removeAttribute('readonly');
        });
    } else {
        // Disable edit mode
        if (editBtn) editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit Academic Info';
        if (academicFormActions) academicFormActions.style.display = 'none';
        inputs.forEach(input => {
            input.disabled = true;
        });
    }
}

function cancelAcademicEdit() {
    toggleAcademicEdit();
    // Reset form to original values
    loadUserProfile();
}

// Skills Edit Functions
function toggleSkillsEdit() {
    const editBtn = document.getElementById('editSkillsBtn');
    const skillsDisplay = document.getElementById('skillsDisplay');
    const skillsEdit = document.getElementById('skillsEdit');
    
    if (editBtn.textContent.includes('Edit')) {
        editBtn.innerHTML = '<i class="fas fa-eye"></i> View';
        skillsDisplay.style.display = 'none';
        skillsEdit.style.display = 'block';
    } else {
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit';
        skillsDisplay.style.display = 'block';
        skillsEdit.style.display = 'none';
    }
}

function cancelSkillsEdit() {
    toggleSkillsEdit();
    // Reset skills to original values
    loadUserProfile();
}

async function saveSkills() {
    try {
        const skills = currentUser?.profile?.skills || [];
        
        const data = await apiCall('/api/profile', {
            method: 'PUT',
            body: JSON.stringify({ skills: skills })
        });
        
        if (data) {
            showNotification('Skills updated successfully!', 'success');
            toggleSkillsEdit();
            updateProfileStats();
            refreshData();
        }
    } catch (error) {
        console.error('Skills update error:', error);
        showNotification('Failed to update skills: ' + error.message, 'error');
    }
}

// Projects Edit Functions
function toggleProjectsEdit() {
    const editBtn = document.getElementById('editProjectsBtn');
    const projectsDisplay = document.getElementById('projectsDisplay');
    const projectsEdit = document.getElementById('projectsEdit');
    
    if (editBtn.textContent.includes('Edit')) {
        editBtn.innerHTML = '<i class="fas fa-eye"></i> View';
        projectsDisplay.style.display = 'none';
        projectsEdit.style.display = 'block';
    } else {
        editBtn.innerHTML = '<i class="fas fa-edit"></i> Edit';
        projectsDisplay.style.display = 'block';
        projectsEdit.style.display = 'none';
    }
}

function cancelProjectsEdit() {
    toggleProjectsEdit();
    // Reset projects to original values
    loadUserProfile();
}

async function saveProjects() {
    try {
        const projects = currentUser?.profile?.projects || [];
        
        const data = await apiCall('/api/profile', {
            method: 'PUT',
            body: JSON.stringify({ projects: projects })
        });
        
        if (data) {
            showNotification('Projects updated successfully!', 'success');
            toggleProjectsEdit();
            updateProfileStats();
            refreshData();
        }
    } catch (error) {
        console.error('Projects update error:', error);
        showNotification('Failed to update projects: ' + error.message, 'error');
    }
}

// Refresh guidance
function refreshGuidance() {
    const content = document.getElementById('guidanceContent');
    content.innerHTML = `
        <div class="guidance-placeholder">
            <i class="fas fa-graduation-cap"></i>
            <h3>Ready for Career Guidance?</h3>
            <p>Click the button above to get personalized career advice based on your profile and resume.</p>
        </div>
    `;
}

function initializeDashboardCharts() {
    const container = document.querySelector('.dashboard-title');
    if (!container) return;
    const chartCard = document.createElement('div');
    chartCard.className = 'card mt-6';
    chartCard.innerHTML = `
        <div class="card-header">
            <h3 class="card-title">Applications Over Time</h3>
        </div>
        <div class="card-body">
            <canvas id="applicationsChart" height="120"></canvas>
        </div>
    `;
    container.parentElement.parentElement.appendChild(chartCard);

    const ctx = document.getElementById('applicationsChart');
    if (!window.Chart || !ctx) return;
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Applications',
                data: [1, 2, 3, 4, 3, 5],
                borderColor: '#2563eb',
                backgroundColor: 'rgba(37, 99, 235, 0.2)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
}

function initializeJobSearch() {
    // Add search functionality
    const searchInput = document.getElementById('jobSearch');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(searchJobs, 300));
    }
}

function searchJobs() {
    // Implement job search logic
    showNotification('Searching for jobs...', 'info');
}

function clearFilters() {
    document.getElementById('jobSearch').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('departmentFilter').value = '';
    searchJobs();
}

// Debounce function for search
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

// Stub functions for other content types
function getRecommendations() {
    return `
        <div class="page-header">
            <h1>Job Recommendations</h1>
            <p>Personalized job suggestions based on your profile</p>
        </div>
        <div class="recommendations-content">
            <p>Recommendations feature coming soon...</p>
        </div>
    `;
}

function getCertificates() {
    return `
        <div class="page-header">
            <h1>Digital Certificates</h1>
            <p>Upload and manage your certificates and achievements</p>
        </div>
        
        <div class="card mb-6">
            <div class="card-header">
                <h3 class="card-title">Upload New Certificate</h3>
            </div>
            <div class="card-body">
                <form id="certificateForm" enctype="multipart/form-data">
                    <div class="grid grid-cols-2">
                        <div class="form-group">
                            <label class="form-label">Certificate Title</label>
                            <input type="text" class="form-input" name="title" required placeholder="e.g., AWS Certified Solutions Architect" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Issuing Organization</label>
                            <input type="text" class="form-input" name="issuer" required placeholder="e.g., Amazon Web Services" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Issue Date</label>
                            <input type="date" class="form-input" name="issuedAt" required />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Certificate File</label>
                            <input type="file" class="form-input" name="certificateFile" accept=".jpg,.jpeg,.png,.pdf" required />
                            <small class="text-gray-500">Upload JPEG, PNG, or PDF (max 5MB)</small>
                        </div>
                    </div>
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">
                            <i class="fas fa-upload"></i> Upload Certificate
                        </button>
                    </div>
                </form>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">My Certificates</h3>
                <button class="btn btn-sm btn-secondary" id="refreshCertificatesBtn">
                    <i class="fas fa-sync"></i> Refresh
                </button>
            </div>
            <div class="card-body">
                <div id="certificatesList" class="certificates-grid">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getCareerGuidance() {
    return `
        <div class="page-header">
            <h1>Career Guidance</h1>
            <p>Get personalized career advice and improvement suggestions</p>
        </div>
        
        <div class="card mb-6">
            <div class="card-header">
                <h3 class="card-title">
                    <i class="fas fa-lightbulb"></i> AI-Powered Career Guidance
                </h3>
                <p class="text-sm text-gray-600">Get personalized recommendations based on your profile and resume</p>
            </div>
            <div class="card-body">
                <div class="guidance-actions">
                    <button class="btn btn-primary" onclick="generateCareerGuidance()">
                        <i class="fas fa-magic"></i> Generate Career Guidance
                    </button>
                    <button class="btn btn-secondary" onclick="refreshGuidance()">
                        <i class="fas fa-sync"></i> Refresh
                    </button>
                </div>
                
                <div class="guidance-loading" id="guidanceLoading" style="display: none;">
                    <div class="loading-container">
                        <div class="loading"></div>
                        <p>Generating personalized career guidance...</p>
                    </div>
                </div>
                
                <div class="guidance-content" id="guidanceContent">
                    <div class="guidance-placeholder">
                        <i class="fas fa-graduation-cap"></i>
                        <h3>Ready for Career Guidance?</h3>
                        <p>Click the button above to get personalized career advice based on your profile and resume.</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="guidance-features">
            <div class="grid grid-cols-2">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Profile Analysis</h3>
                    </div>
                    <div class="card-body">
                        <ul class="feature-list">
                            <li><i class="fas fa-check"></i> Skills assessment</li>
                            <li><i class="fas fa-check"></i> Experience evaluation</li>
                            <li><i class="fas fa-check"></i> Education analysis</li>
                            <li><i class="fas fa-check"></i> Project portfolio review</li>
                        </ul>
                    </div>
                </div>
                
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Recommendations</h3>
                    </div>
                    <div class="card-body">
                        <ul class="feature-list">
                            <li><i class="fas fa-check"></i> Career path suggestions</li>
                            <li><i class="fas fa-check"></i> Skill gap identification</li>
                            <li><i class="fas fa-check"></i> Interview preparation tips</li>
                            <li><i class="fas fa-check"></i> Industry insights</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getPeerNetwork() {
    return `
        <div class="page-header">
            <h1>Peer Network</h1>
            <p>Share peer-recommended internships and discover opportunities from your network</p>
        </div>
        <div class="card mb-6 peer-share-card">
            <div class="card-header">
                <h3 class="card-title">Share an Internship (Peer-Recommended)</h3>
            </div>
            <div class="card-body">
                <form id="peerForm" class="grid grid-cols-2">
                    <div class="form-group">
                        <label class="form-label">Title</label>
                        <input class="form-input" name="title" required />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Company</label>
                        <input class="form-input" name="company" required />
                    </div>
                    <div class="form-group" style="grid-column: span 2;">
                        <label class="form-label">Description</label>
                        <textarea class="form-textarea" name="description"></textarea>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Tags (comma separated)</label>
                        <input class="form-input" name="tags" placeholder="e.g., frontend, remote" />
                    </div>
                    <div class="form-group">
                        <label class="form-label">Contact Info</label>
                        <input class="form-input" name="contactInfo" placeholder="Email/LinkedIn/Phone" />
                    </div>
                    <div class="form-group" style="grid-column: span 2;">
                        <label class="form-label">Application Tips</label>
                        <textarea class="form-textarea" name="tips" placeholder="What helped, how to stand out, etc."></textarea>
                    </div>
                    <div class="form-actions" style="grid-column: span 2;">
                        <button class="btn btn-primary" type="submit"><i class="fas fa-share"></i> Post</button>
                    </div>
                </form>
            </div>
        </div>

        <div class="card peer-community-card">
            <div class="card-header">
                <h3 class="card-title">Community Posts</h3>
                <div class="card-actions">
                    <button class="btn btn-sm btn-secondary" id="refreshPeerPostsBtn"><i class="fas fa-sync"></i> Refresh</button>
                </div>
            </div>
            <div class="card-body">
                <div id="peerList" class="peer-list-grid"></div>
            </div>
        </div>

        <div id="peerEditModal" class="modal" style="display:none;">
            <div class="modal-content">
                <div class="modal-header">
                    <h3 class="modal-title">Update Post</h3>
                    <button class="modal-close" id="peerEditClose">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="peerEditForm" class="grid grid-cols-2">
                        <input type="hidden" name="id" />
                        <div class="form-group">
                            <label class="form-label">Title</label>
                            <input class="form-input" name="title" required />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Company</label>
                            <input class="form-input" name="company" required />
                        </div>
                        <div class="form-group" style="grid-column: span 2;">
                            <label class="form-label">Description</label>
                            <textarea class="form-textarea" name="description"></textarea>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tags (comma separated)</label>
                            <input class="form-input" name="tags" />
                        </div>
                        <div class="form-group">
                            <label class="form-label">Contact Info</label>
                            <input class="form-input" name="contactInfo" />
                        </div>
                        <div class="form-group" style="grid-column: span 2;">
                            <label class="form-label">Application Tips</label>
                            <textarea class="form-textarea" name="tips"></textarea>
                        </div>
                        <div class="form-actions" style="grid-column: span 2;">
                            <button class="btn btn-primary" type="submit"><i class="fas fa-save"></i> Save Changes</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('peerList')) initializePeerInternshipsApi();
});

function initializePeerInternshipsApi() {
    const list = document.getElementById('peerList');
    const form = document.getElementById('peerForm');
    if (!list || !form) return;

    async function refreshList() {
        list.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';
        try {
            const items = await apiCall('/api/peer-posts');
            if (items) {
                list.innerHTML = items.map(renderPeerItem).join('') || '<p class="text-center text-gray-500">No posts yet. Be the first to share an opportunity!</p>';
            } else {
                list.innerHTML = '<p class="text-center text-red-500">Failed to load posts. Please try again.</p>';
            }
        } catch (error) {
            console.error('Failed to load peer posts:', error);
            list.innerHTML = '<p class="text-center text-red-500">Failed to load posts. Please try again.</p>';
        }
    }

    function renderPeerItem(item) {
        const tags = (item.tags || []).map(t => `<span class="skill-tag">${t}</span>`).join(' ');
        const postedBy = item.postedBy?.name ? `${item.postedBy.name} (${item.postedBy.email})` : 'Peer';
        const itemId = item._id || item.id;
        const postedByUserId = item.postedBy?.userId ? String(item.postedBy.userId) : '';
        const canDelete = currentUser && (currentRole === 'admin' || postedByUserId === String(currentUser.id));
        const canEdit = canDelete;
        return `
            <div class="peer-card">
                <div class="peer-card-header">
                    <div>
                        <div class="peer-title">${item.title || 'Untitled Opportunity'}</div>
                        <div class="peer-company"><i class="fas fa-building"></i> ${item.company || '—'}</div>
                    </div>
                    </div>
                <div class="peer-card-body">
                    <div class="peer-field">
                        <div class="peer-label">Description</div>
                        <div class="peer-description">${(item.description || '—').replace(/\n/g, '<br/>')}</div>
                    </div>
                    <div class="peer-field">
                        <div class="peer-label">Tags</div>
                        <div class="peer-tags">${tags || '<span class="skill-tag">No tags</span>'}</div>
                    </div>
                    <div class="peer-meta-grid">
                        <div class="peer-field">
                            <div class="peer-label">Contact</div>
                            <div>${item.contactInfo || '—'}</div>
                        </div>
                        <div class="peer-field">
                            <div class="peer-label">Tips</div>
                            <div>${item.tips || '—'}</div>
                        </div>
                    </div>
                </div>
                <div class="peer-card-footer">
                    <span class="peer-posted-by">Shared by ${postedBy} on ${new Date(item.createdAt).toLocaleString()}</span>
                    <div class="peer-actions">
                        ${canEdit ? `<button class="btn btn-sm btn-secondary" data-id="${itemId}" data-action="edit"><i class="fas fa-edit"></i> Update</button>` : ''}
                        ${canDelete ? `<button class="btn btn-sm btn-danger" data-id="${itemId}" data-action="delete"><i class="fas fa-trash"></i> Delete</button>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        
        // Validate required fields
        if (!data.title || !data.company) {
            showNotification('Please fill in all required fields (Title and Company)', 'error');
            return;
        }
        
        const body = {
            title: data.title.trim(),
            company: data.company.trim(),
            description: (data.description || '').trim(),
            tags: (data.tags || '').split(',').map(s => s.trim()).filter(Boolean),
            contactInfo: (data.contactInfo || '').trim(),
            tips: (data.tips || '').trim()
        };
        
        try {
            const data = await apiCall('/api/peer-posts', {
                method: 'POST',
                body: JSON.stringify(body)
            });
            
            if (data) {
                showNotification('Peer internship posted successfully!', 'success');
                form.reset();
                refreshList();
                refreshData(); // Refresh global data
            }
        } catch (error) {
            console.error('Peer post error:', error);
            showNotification('Failed to post: ' + error.message, 'error');
        }
    });

    list.addEventListener('click', async (e) => {
        const delBtn = e.target.closest('button[data-action="delete"]');
        const editBtn = e.target.closest('button[data-action="edit"]');
        if (delBtn) {
            const id = delBtn.getAttribute('data-id');
            if (!id) return;
            
            if (!confirm('Are you sure you want to delete this post?')) return;
            
            try {
                const data = await apiCall(`/api/peer-posts/${id}`, { method: 'DELETE' });
                if (data) {
                    showNotification('Post deleted successfully', 'success');
                    refreshList();
                    refreshData(); // Refresh global data
                }
            } catch (error) {
                console.error('Delete error:', error);
                showNotification('Delete failed: ' + error.message, 'error');
            }
            return;
        }
        if (editBtn) {
            openEditModal(editBtn.getAttribute('data-id'));
            return;
        }
    });

    const refreshBtn = document.getElementById('refreshPeerPostsBtn');
    if (refreshBtn) refreshBtn.addEventListener('click', refreshList);

    // Modal logic
    const modal = document.getElementById('peerEditModal');
    const modalClose = document.getElementById('peerEditClose');
    const editForm = document.getElementById('peerEditForm');

    async function openEditModal(id) {
        try {
            const items = await apiCall('/api/peer-posts');
            if (items) {
                const item = items.find(x => String(x._id || x.id) === String(id));
                if (item) {
                    editForm.elements['id'].value = item._id || item.id;
                    editForm.elements['title'].value = item.title || '';
                    editForm.elements['company'].value = item.company || '';
                    editForm.elements['description'].value = item.description || '';
                    editForm.elements['tags'].value = (item.tags || []).join(', ');
                    editForm.elements['contactInfo'].value = item.contactInfo || '';
                    editForm.elements['tips'].value = item.tips || '';
                    modal.style.display = 'block';
                }
            }
        } catch (error) {
            console.error('Failed to load post for editing:', error);
            showNotification('Failed to load post for editing', 'error');
        }
    }

    if (modalClose) modalClose.addEventListener('click', () => { modal.style.display = 'none'; });
    window.addEventListener('click', (evt) => { if (evt.target === modal) modal.style.display = 'none'; });

    if (editForm) editForm.addEventListener('submit', async (evt) => {
        evt.preventDefault();
        const formData = Object.fromEntries(new FormData(editForm).entries());
        const id = formData.id;
        
        // Validate required fields
        if (!formData.title || !formData.company) {
            showNotification('Please fill in all required fields (Title and Company)', 'error');
            return;
        }
        
        const body = {
            title: formData.title.trim(),
            company: formData.company.trim(),
            description: (formData.description || '').trim(),
            tags: (formData.tags || '').split(',').map(s => s.trim()).filter(Boolean),
            contactInfo: (formData.contactInfo || '').trim(),
            tips: (formData.tips || '').trim()
        };
        
        try {
            const data = await apiCall(`/api/peer-posts/${id}`, {
                method: 'PUT',
                body: JSON.stringify(body)
            });
            
            if (data) {
                showNotification('Post updated successfully', 'success');
                modal.style.display = 'none';
                refreshList();
                refreshData(); // Refresh global data
            }
        } catch (error) {
            console.error('Update error:', error);
            showNotification('Update failed: ' + error.message, 'error');
        }
    });

    refreshList();
}

// Certificate Management Functions
function initializeCertificates() {
    const form = document.getElementById('certificateForm');
    const list = document.getElementById('certificatesList');
    const refreshBtn = document.getElementById('refreshCertificatesBtn');
    
    if (!form || !list) return;

    // Load certificates on page load
    loadCertificates();

    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Check if user is authenticated
        if (!currentUser || !currentUser.id) {
            showNotification('Please log in to upload certificates.', 'error');
            return;
        }
        
        const formData = new FormData(form);
        
        // Show loading state
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Uploading...';
        submitBtn.disabled = true;
        
        try {
            console.log('Uploading certificate with data:', Object.fromEntries(formData.entries()));
            
            const res = await fetch('/api/certificates', {
                method: 'POST',
                credentials: 'include',
                body: formData
            });
            
            console.log('Upload response status:', res.status);
            
            if (res.status === 401) {
                showNotification('Please log in to upload certificates.', 'error');
                return;
            }
            
            if (!res.ok) {
                const error = await res.json();
                console.error('Upload error response:', error);
                throw new Error(error.message || `Upload failed with status ${res.status}`);
            }
            
            const result = await res.json();
            console.log('Upload successful:', result);
            
            showNotification('Certificate uploaded successfully!', 'success');
            form.reset();
            loadCertificates();
        } catch (error) {
            console.error('Certificate upload error:', error);
            if (error.message.includes('401')) {
                showNotification('Please log in to upload certificates.', 'error');
            } else {
                showNotification(error.message || 'Upload failed. Please try again.', 'error');
            }
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });

    // Handle refresh button
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadCertificates);
    }
}

async function loadCertificates() {
    const list = document.getElementById('certificatesList');
    if (!list) return;

    // Check if user is authenticated
    if (!currentUser || !currentUser.id) {
        list.innerHTML = '<p class="text-center text-gray-500">Please log in to view certificates.</p>';
        return;
    }

    list.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';
    
    try {
        const res = await fetch('/api/certificates', { credentials: 'include' });
        
        if (res.status === 401) {
            list.innerHTML = '<p class="text-center text-gray-500">Please log in to view certificates.</p>';
            return;
        }
        
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const certificates = await res.json();
        console.log('Loaded certificates:', certificates);
        
        if (!certificates || certificates.length === 0) {
            list.innerHTML = '<p class="text-center text-gray-500">No certificates uploaded yet.</p>';
            return;
        }
        
        list.innerHTML = certificates.map(renderCertificate).join('');
    } catch (error) {
        console.error('Certificate loading error:', error);
        if (error.message.includes('401')) {
            list.innerHTML = '<p class="text-center text-gray-500">Please log in to view certificates.</p>';
        } else {
            list.innerHTML = `<p class="text-center text-red-500">Failed to load certificates: ${error.message}</p>`;
        }
    }
}

function renderCertificate(cert) {
    const statusConfig = {
        'pending': { class: 'warning', text: 'Pending Review', icon: 'fas fa-clock' },
        'verified': { class: 'success', text: 'Verified', icon: 'fas fa-check-circle' },
        'rejected': { class: 'danger', text: 'Rejected', icon: 'fas fa-times-circle' },
        'fake': { class: 'danger', text: 'Fake Certificate', icon: 'fas fa-exclamation-triangle' }
    };
    
    const status = statusConfig[cert.verificationStatus] || statusConfig['pending'];
    
    return `
        <div class="certificate-card ${cert.verificationStatus}">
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
        </div>
    `;
}

function getStudentFraudReports() {
    return `
        <div class="page-header">
            <h1>My Fraud Reports</h1>
            <p>Track the status of fraud reports you've submitted</p>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Submitted Reports</h3>
                <button class="btn btn-sm btn-secondary" id="refreshStudentFraudReportsBtn">
                    <i class="fas fa-sync"></i> Refresh
                </button>
            </div>
            <div class="card-body">
                <div id="studentFraudReportsList" class="fraud-reports-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function initializeStudentFraudReports() {
    const list = document.getElementById('studentFraudReportsList');
    const refreshBtn = document.getElementById('refreshStudentFraudReportsBtn');
    
    if (!list) return;

    // Load fraud reports on page load
    loadStudentFraudReports();

    // Handle refresh button
    if (refreshBtn) {
        refreshBtn.addEventListener('click', loadStudentFraudReports);
    }
}

async function loadStudentFraudReports() {
    const list = document.getElementById('studentFraudReportsList');
    if (!list) return;

    // Check if user is authenticated
    if (!currentUser || !currentUser.id) {
        list.innerHTML = '<p class="text-center text-gray-500">Please log in to view fraud reports.</p>';
        return;
    }

    list.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';
    
    try {
        const res = await fetch('/api/fraud-reports', { credentials: 'include' });
        
        if (res.status === 401) {
            list.innerHTML = '<p class="text-center text-gray-500">Please log in to view fraud reports.</p>';
            return;
        }
        
        if (!res.ok) {
            throw new Error(`HTTP ${res.status}: ${res.statusText}`);
        }
        
        const reports = await res.json();
        console.log('Loaded student fraud reports:', reports);
        
        if (!reports || reports.length === 0) {
            list.innerHTML = '<p class="text-center text-gray-500">No fraud reports submitted yet.</p>';
            return;
        }
        
        list.innerHTML = reports.map(renderStudentFraudReport).join('');
    } catch (error) {
        console.error('Student fraud reports loading error:', error);
        if (error.message.includes('401')) {
            list.innerHTML = '<p class="text-center text-gray-500">Please log in to view fraud reports.</p>';
        } else {
            list.innerHTML = `<p class="text-center text-red-500">Failed to load fraud reports: ${error.message}</p>`;
        }
    }
}

function renderStudentFraudReport(report) {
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
                        <span class="fraud-label">Submitted on:</span>
                        <span>${new Date(report.createdAt).toLocaleString()}</span>
                    </div>
                    ${report.reviewedBy ? `
                        <div class="fraud-detail-item">
                            <span class="fraud-label">Reviewed by:</span>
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
        </div>
    `;
}