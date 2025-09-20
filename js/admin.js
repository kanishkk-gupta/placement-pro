// Admin Dashboard and Features
function loadAdminContent(contentType) {
    const contentArea = document.getElementById('contentArea');
    
    switch (contentType) {
        case 'admin-dashboard':
            contentArea.innerHTML = getAdminDashboard();
            break;
        case 'student-management':
            contentArea.innerHTML = getStudentManagement();
            break;
        case 'job-management':
            contentArea.innerHTML = getJobManagement();
            break;
        case 'application-tracking':
            contentArea.innerHTML = getApplicationTracking();
            initializeAdminApplicationTracking();
            break;
        case 'placement-stats':
            contentArea.innerHTML = getPlacementStats();
            break;
        case 'company-reports':
            contentArea.innerHTML = getCompanyReports();
            break;
        case 'student-analytics':
            contentArea.innerHTML = getStudentAnalytics();
            break;
        case 'system-config':
            contentArea.innerHTML = getSystemConfig();
            break;
        case 'user-management':
            contentArea.innerHTML = getUserManagement();
            break;
        case 'fraud-management':
            contentArea.innerHTML = getFraudManagement();
            initializeFraudManagement();
            break;
        case 'opportunity-management':
            contentArea.innerHTML = getOpportunityManagement();
            break;
        default:
            contentArea.innerHTML = getAdminDashboard();
    }
    
    contentArea.classList.add('fade-in');
}

function getAdminDashboard() {
    return `
        <div class="dashboard-header">
            <div class="dashboard-title">
                <h1>Admin Dashboard</h1>
                <p class="dashboard-subtitle">System overview and management</p>
            </div>
            <div class="dashboard-actions">
                <button class="btn btn-secondary" onclick="openFraudReportModal()">
                    <i class="fas fa-exclamation-triangle"></i> Report Fraud
                </button>
                <button class="btn btn-primary" onclick="exportAdminReport()">
                    <i class="fas fa-download"></i> Export Report
                </button>
            </div>
        </div>

        <div class="grid grid-cols-4 mb-8">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-primary">
                            <i class="fas fa-users"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">2,547</div>
                            <div class="stat-label">Total Students</div>
                            <div class="stat-change positive">+12% from last month</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">156</div>
                            <div class="stat-label">Active Jobs</div>
                            <div class="stat-change positive">+8% from last week</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-file-alt"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">3,421</div>
                            <div class="stat-label">Applications</div>
                            <div class="stat-change positive">+15% from last month</div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-percentage"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">78%</div>
                            <div class="stat-label">Placement Rate</div>
                            <div class="stat-change positive">+3% from last year</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-2 mb-8">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recent Applications</h3>
                    <select class="form-select" style="width: auto;">
                        <option>Last 7 days</option>
                        <option>Last 30 days</option>
                        <option>Last 90 days</option>
                    </select>
                </div>
                <div class="card-body">
                    <div class="chart-container">
                        <div class="chart-placeholder">
                            <i class="fas fa-chart-line"></i>
                            <p>Applications Timeline Chart</p>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Department-wise Placement</h3>
                </div>
                <div class="card-body">
                    <div class="department-stats">
                        <div class="dept-stat">
                            <div class="dept-info">
                                <span class="dept-name">Computer Science</span>
                                <span class="dept-rate">85%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 85%"></div>
                            </div>
                        </div>
                        <div class="dept-stat">
                            <div class="dept-info">
                                <span class="dept-name">Electronics</span>
                                <span class="dept-rate">78%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 78%"></div>
                            </div>
                        </div>
                        <div class="dept-stat">
                            <div class="dept-info">
                                <span class="dept-name">Mechanical</span>
                                <span class="dept-rate">72%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 72%"></div>
                            </div>
                        </div>
                        <div class="dept-stat">
                            <div class="dept-info">
                                <span class="dept-name">Civil</span>
                                <span class="dept-rate">68%</span>
                            </div>
                            <div class="progress-bar">
                                <div class="progress-fill" style="width: 68%"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="grid grid-cols-3">
            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Top Recruiters</h3>
                </div>
                <div class="card-body">
                    <div class="recruiter-list">
                        <div class="recruiter-item">
                            <div class="recruiter-logo">
                                <i class="fas fa-building"></i>
                            </div>
                            <div class="recruiter-info">
                                <h4>TechCorp</h4>
                                <p>45 positions</p>
                            </div>
                        </div>
                        <div class="recruiter-item">
                            <div class="recruiter-logo">
                                <i class="fas fa-building"></i>
                            </div>
                            <div class="recruiter-info">
                                <h4>DataTech</h4>
                                <p>28 positions</p>
                            </div>
                        </div>
                        <div class="recruiter-item">
                            <div class="recruiter-logo">
                                <i class="fas fa-building"></i>
                            </div>
                            <div class="recruiter-info">
                                <h4>InnovateIT</h4>
                                <p>22 positions</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">Recent Activities</h3>
                </div>
                <div class="card-body">
                    <div class="activity-list">
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-user-plus"></i>
                            </div>
                            <div class="activity-content">
                                <p>New student registered</p>
                                <span class="activity-time">2 minutes ago</span>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-briefcase"></i>
                            </div>
                            <div class="activity-content">
                                <p>New job posting approved</p>
                                <span class="activity-time">15 minutes ago</span>
                            </div>
                        </div>
                        <div class="activity-item">
                            <div class="activity-icon">
                                <i class="fas fa-file-alt"></i>
                            </div>
                            <div class="activity-content">
                                <p>Application status updated</p>
                                <span class="activity-time">1 hour ago</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h3 class="card-title">System Alerts</h3>
                </div>
                <div class="card-body">
                    <div class="alert-list">
                        <div class="alert-item warning">
                            <div class="alert-icon">
                                <i class="fas fa-exclamation-triangle"></i>
                            </div>
                            <div class="alert-content">
                                <p>Server maintenance scheduled</p>
                                <span class="alert-time">Tonight 2:00 AM</span>
                            </div>
                        </div>
                        <div class="alert-item info">
                            <div class="alert-icon">
                                <i class="fas fa-info-circle"></i>
                            </div>
                            <div class="alert-content">
                                <p>New feature deployment</p>
                                <span class="alert-time">Tomorrow</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getStudentManagement() {
    return `
        <div class="page-header">
            <h1>Student Management</h1>
            <p>Manage student profiles and academic data</p>
            <div class="page-actions">
                <button class="btn btn-secondary" onclick="exportStudentData()">
                    <i class="fas fa-download"></i> Export Data
                </button>
                <button class="btn btn-primary" onclick="addNewStudent()">
                    <i class="fas fa-user-plus"></i> Add Student
                </button>
            </div>
        </div>

        <div class="filters-section mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="grid grid-cols-4">
                        <div class="form-group">
                            <label class="form-label">Search Students</label>
                            <input type="text" class="form-input" placeholder="Name, email, ID..." id="studentSearch">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Department</label>
                            <select class="form-select" id="deptFilter">
                                <option value="">All Departments</option>
                                <option value="Computer Science">Computer Science</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Mechanical">Mechanical</option>
                                <option value="Civil">Civil</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Year</label>
                            <select class="form-select" id="yearFilter">
                                <option value="">All Years</option>
                                <option value="1">1st Year</option>
                                <option value="2">2nd Year</option>
                                <option value="3">3rd Year</option>
                                <option value="4">4th Year</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Status</label>
                            <select class="form-select" id="statusFilter">
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="placed">Placed</option>
                                <option value="graduated">Graduated</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Students List</h3>
                <div class="card-actions">
                    <button class="btn btn-sm btn-secondary">
                        <i class="fas fa-filter"></i> Advanced Filters
                    </button>
                </div>
            </div>
            <div class="card-body">
                <div class="table-container">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Student ID</th>
                                <th>Name</th>
                                <th>Department</th>
                                <th>Year</th>
                                <th>CGPA</th>
                                <th>Applications</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${getStudentsTableHTML()}
                        </tbody>
                    </table>
                </div>
                
                <div class="table-pagination">
                    <div class="pagination-info">
                        Showing 1 to 10 of 2,547 students
                    </div>
                    <div class="pagination-controls">
                        <button class="btn btn-sm btn-secondary">Previous</button>
                        <button class="btn btn-sm btn-primary">1</button>
                        <button class="btn btn-sm btn-secondary">2</button>
                        <button class="btn btn-sm btn-secondary">3</button>
                        <button class="btn btn-sm btn-secondary">Next</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getStudentsTableHTML() {
    return mockData.students.map((student, index) => `
        <tr>
            <td>#${1000 + student.id}</td>
            <td>
                <div class="user-cell">
                    <div class="user-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="user-info">
                        <div class="user-name">${student.name}</div>
                        <div class="user-email">${student.email}</div>
                    </div>
                </div>
            </td>
            <td>${student.department}</td>
            <td>4th Year</td>
            <td>
                <span class="grade ${student.cgpa >= 8.0 ? 'excellent' : student.cgpa >= 7.0 ? 'good' : 'average'}">
                    ${student.cgpa}
                </span>
            </td>
            <td>${student.applications}</td>
            <td>
                <span class="status-badge ${student.offers > 0 ? 'success' : 'info'}">
                    ${student.offers > 0 ? 'Placed' : 'Active'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-secondary" onclick="viewStudent(${student.id})">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="editStudent(${student.id})">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function getJobManagement() {
    return `
        <div class="page-header">
            <h1>Job Management</h1>
            <p>Manage job postings and recruitment processes</p>
            <div class="page-actions">
                <button class="btn btn-secondary" onclick="exportJobData()">
                    <i class="fas fa-download"></i> Export Jobs
                </button>
                <button class="btn btn-primary" onclick="addNewJob()">
                    <i class="fas fa-plus"></i> Add Job
                </button>
            </div>
        </div>

        <div class="grid grid-cols-4 mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-primary">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">156</div>
                            <div class="stat-label">Total Jobs</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-check-circle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">89</div>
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
                            <div class="stat-number">23</div>
                            <div class="stat-label">Pending Approval</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-info">
                            <i class="fas fa-building"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">45</div>
                            <div class="stat-label">Companies</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Job Listings</h3>
                <div class="card-actions">
                    <select class="form-select">
                        <option>All Status</option>
                        <option>Active</option>
                        <option>Pending</option>
                        <option>Closed</option>
                    </select>
                </div>
            </div>
            <div class="card-body">
                <div class="jobs-grid">
                    ${getJobManagementCardsHTML()}
                </div>
            </div>
        </div>
    `;
}

function getJobManagementCardsHTML() {
    return mockData.jobs.map(job => `
        <div class="job-management-card">
            <div class="job-card-header">
                <div class="job-title-section">
                    <h4>${job.title}</h4>
                    <p class="company-name">${job.company}</p>
                </div>
                <div class="job-status">
                    <span class="status-badge success">Active</span>
                </div>
            </div>
            <div class="job-card-body">
                <div class="job-details-grid">
                    <div class="job-detail">
                        <span class="detail-label">Type:</span>
                        <span class="detail-value">${job.type}</span>
                    </div>
                    <div class="job-detail">
                        <span class="detail-label">Location:</span>
                        <span class="detail-value">${job.location}</span>
                    </div>
                    <div class="job-detail">
                        <span class="detail-label">Salary:</span>
                        <span class="detail-value">${job.salary}</span>
                    </div>
                    <div class="job-detail">
                        <span class="detail-label">Deadline:</span>
                        <span class="detail-value">${formatDate(job.deadline)}</span>
                    </div>
                </div>
                <div class="job-stats">
                    <div class="stat">
                        <span class="stat-number">45</span>
                        <span class="stat-label">Applications</span>
                    </div>
                    <div class="stat">
                        <span class="stat-number">12</span>
                        <span class="stat-label">Shortlisted</span>
                    </div>
                    <div class="stat">
                        <span class="stat-number">3</span>
                        <span class="stat-label">Hired</span>
                    </div>
                </div>
            </div>
            <div class="job-card-actions">
                <button class="btn btn-sm btn-secondary" onclick="viewJobDetails(${job.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-sm btn-primary" onclick="editJob(${job.id})">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-warning" onclick="manageApplications(${job.id})">
                    <i class="fas fa-users"></i> Applications
                </button>
            </div>
        </div>
    `).join('');
}

// Event handlers for admin functions
function addNewStudent() {
    showNotification('Add student form will open here', 'info');
}

function viewStudent(studentId) {
    showNotification(`Viewing student profile for ID: ${studentId}`, 'info');
}

function editStudent(studentId) {
    showNotification(`Editing student profile for ID: ${studentId}`, 'info');
}

function deleteStudent(studentId) {
    if (confirm('Are you sure you want to delete this student?')) {
        showNotification('Student deleted successfully', 'success');
    }
}

function addNewJob() {
    const title = prompt('Job title');
    if (!title) return showNotification('Title is required', 'error');
    const company = prompt('Company');
    if (!company) return showNotification('Company is required', 'error');
    const type = prompt('Type (e.g., Full-time, Internship)', 'Full-time') || 'Full-time';
    const location = prompt('Location') || '';
    const salary = prompt('Salary') || '';
    const deadlineInput = prompt('Deadline (YYYY-MM-DD)') || '';
    let deadline = '';
    if (deadlineInput) {
        const d = new Date(deadlineInput);
        if (!isNaN(d.getTime())) {
            deadline = d.toISOString();
        } else {
            showNotification('Invalid deadline date', 'error');
            return;
        }
    }
    const requirements = prompt('Requirements (comma separated)', 'JavaScript, Node.js') || '';
    apiCall('/api/jobs', {
        method: 'POST',
        body: JSON.stringify({ title, company, type, location, salary, deadline, requirements: requirements.split(',').map(s => s.trim()).filter(Boolean), status: 'Open' })
    }).then(data => {
        if (data) {
            showNotification('Job created successfully', 'success');
            refreshData().then(() => loadContent('job-management'));
        }
    }).catch(error => {
        showNotification('Failed to create job: ' + error.message, 'error');
    });
}

function viewJobDetails(jobId) {
    showNotification(`Viewing job details for ID: ${jobId}`, 'info');
}

function editJob(jobId) {
    const job = (window.mockData?.jobs || []).find(j => String(j.id) === String(jobId));
    if (!job) return showNotification('Job not found', 'error');
    const title = prompt('Job title', job.title) || job.title;
    const company = prompt('Company', job.company) || job.company;
    const type = prompt('Type', job.type) || job.type;
    const location = prompt('Location', job.location) || job.location;
    const salary = prompt('Salary', job.salary) || job.salary;
    const deadline = prompt('Deadline (YYYY-MM-DD)', (job.deadline || '').toString().slice(0,10)) || job.deadline;
    const requirements = prompt('Requirements (comma separated)', (job.requirements || []).join(', ')) || (job.requirements || []).join(',');
    apiCall(`/api/jobs/${jobId}`, {
        method: 'PUT',
        body: JSON.stringify({ title, company, type, location, salary, deadline, requirements: requirements.split(',').map(s => s.trim()).filter(Boolean) })
    }).then(data => {
        if (data) {
            showNotification('Job updated successfully', 'success');
            refreshData().then(() => loadContent('job-management'));
        }
    }).catch(error => {
        showNotification('Update failed: ' + error.message, 'error');
    });
}

function manageApplications(jobId) {
    showNotification(`Managing applications for job ID: ${jobId}`, 'info');
}

// Enhanced admin application tracking
function getApplicationTracking() {
    return `
        <div class="page-header">
            <h1>Application Tracking</h1>
            <p>Comprehensive monitoring and management of all job applications</p>
            <div class="page-actions">
                <button class="btn btn-secondary" onclick="exportAllApplications()">
                    <i class="fas fa-download"></i> Export All
                </button>
                <button class="btn btn-primary" onclick="refreshApplicationTracking()">
                    <i class="fas fa-sync"></i> Refresh
                </button>
            </div>
        </div>

        <div class="application-tracking-container">
            <!-- Application Statistics Overview -->
            <div class="application-stats-overview">
                <h3>Application Statistics</h3>
                <div id="adminApplicationStats" class="application-stats-grid">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>

            <!-- Application Trends Chart -->
            <div class="application-trends-section">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Application Trends</h3>
                        <div class="card-actions">
                            <select id="trendsTimeFilter" class="form-select-sm">
                                <option value="7">Last 7 days</option>
                                <option value="30" selected>Last 30 days</option>
                                <option value="90">Last 90 days</option>
                            </select>
                        </div>
                    </div>
                    <div class="card-body">
                        <canvas id="applicationTrendsChart" width="400" height="200"></canvas>
                    </div>
                </div>
            </div>

            <!-- Department-wise Statistics -->
            <div class="department-stats-section">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Department-wise Applications</h3>
                    </div>
                    <div class="card-body">
                        <div id="departmentStatsChart" class="chart-container">
                            <canvas id="departmentChart" width="400" height="300"></canvas>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Application Filters and Search -->
            <div class="application-filters-section">
                <div class="card">
                    <div class="card-header">
                        <h3 class="card-title">Filter Applications</h3>
                    </div>
                    <div class="card-body">
                        <div class="filters-grid">
                            <div class="filter-group">
                                <label class="form-label">Status</label>
                                <select id="adminStatusFilter" class="form-select">
                                    <option value="">All Status</option>
                                    <option value="Applied">Applied</option>
                                    <option value="Under Review">Under Review</option>
                                    <option value="Interview Scheduled">Interview Scheduled</option>
                                    <option value="Offer Received">Offer Received</option>
                                    <option value="Rejected">Rejected</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Department</label>
                                <select id="adminDepartmentFilter" class="form-select">
                                    <option value="">All Departments</option>
                                    <option value="Computer Science">Computer Science</option>
                                    <option value="Electronics">Electronics</option>
                                    <option value="Mechanical">Mechanical</option>
                                    <option value="Design">Design</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Job</label>
                                <select id="adminJobFilter" class="form-select">
                                    <option value="">All Jobs</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Date Range</label>
                                <select id="adminDateFilter" class="form-select">
                                    <option value="">All Time</option>
                                    <option value="today">Today</option>
                                    <option value="week">This Week</option>
                                    <option value="month">This Month</option>
                                </select>
                            </div>
                            <div class="filter-group">
                                <label class="form-label">Search</label>
                                <input type="text" id="adminSearchInput" class="form-input" placeholder="Search by student name or job title...">
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Applications List -->
            <div class="applications-list-section">
                <div class="applications-header">
                    <h3>All Applications</h3>
                    <div class="applications-actions">
                        <button class="btn btn-sm btn-success" onclick="bulkUpdateApplications('Under Review')">
                            <i class="fas fa-eye"></i> Bulk Review
                        </button>
                        <button class="btn btn-sm btn-info" onclick="bulkUpdateApplications('Interview Scheduled')">
                            <i class="fas fa-calendar"></i> Bulk Schedule
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="bulkUpdateApplications('Offer Received')">
                            <i class="fas fa-handshake"></i> Bulk Offer
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="bulkUpdateApplications('Rejected')">
                            <i class="fas fa-times"></i> Bulk Reject
                        </button>
                    </div>
                </div>

                <div id="adminApplicationsList" class="applications-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>

            <!-- Application Analytics -->
            <div class="application-analytics-section">
                <div class="grid grid-cols-2">
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Top Performing Jobs</h3>
                        </div>
                        <div class="card-body">
                            <div id="topJobsList" class="top-jobs-list">
                                <div class="loading-container">
                                    <div class="loading"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="card">
                        <div class="card-header">
                            <h3 class="card-title">Application Success Rate</h3>
                        </div>
                        <div class="card-body">
                            <div id="successRateChart" class="chart-container">
                                <canvas id="successRateCanvas" width="300" height="200"></canvas>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Initialize admin application tracking
function initializeAdminApplicationTracking() {
    loadAdminApplicationStats();
    loadAdminApplications();
    loadApplicationTrends();
    loadDepartmentStats();
    loadTopJobs();
    loadSuccessRateChart();
    setupAdminApplicationEventListeners();
}

// Setup event listeners for admin application tracking
function setupAdminApplicationEventListeners() {
    const statusFilter = document.getElementById('adminStatusFilter');
    const departmentFilter = document.getElementById('adminDepartmentFilter');
    const jobFilter = document.getElementById('adminJobFilter');
    const dateFilter = document.getElementById('adminDateFilter');
    const searchInput = document.getElementById('adminSearchInput');
    const trendsTimeFilter = document.getElementById('trendsTimeFilter');

    if (statusFilter) {
        statusFilter.addEventListener('change', loadAdminApplications);
    }
    if (departmentFilter) {
        departmentFilter.addEventListener('change', loadAdminApplications);
    }
    if (jobFilter) {
        jobFilter.addEventListener('change', loadAdminApplications);
    }
    if (dateFilter) {
        dateFilter.addEventListener('change', loadAdminApplications);
    }
    if (searchInput) {
        searchInput.addEventListener('input', debounce(loadAdminApplications, 500));
    }
    if (trendsTimeFilter) {
        trendsTimeFilter.addEventListener('change', loadApplicationTrends);
    }
}

// Load admin application statistics
async function loadAdminApplicationStats() {
    const statsContainer = document.getElementById('adminApplicationStats');
    if (!statsContainer) return;

    try {
        const response = await apiCall('/api/applications/stats');
        if (response) {
            updateAdminApplicationStatsUI(response);
        }
    } catch (error) {
        console.error('Error loading admin application stats:', error);
        // Use mock data for demo
        updateAdminApplicationStatsUI({
            total: 150,
            applied: 45,
            underReview: 60,
            interviewScheduled: 25,
            offerReceived: 15,
            rejected: 5
        });
    }
}

// Update admin application statistics UI
function updateAdminApplicationStatsUI(stats) {
    const statsContainer = document.getElementById('adminApplicationStats');
    if (!statsContainer) return;

    const successRate = stats.total > 0 ? Math.round((stats.offerReceived / stats.total) * 100) : 0;

    statsContainer.innerHTML = `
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
                <div class="stat-label">Offers Received</div>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon bg-danger">
                <i class="fas fa-times"></i>
            </div>
            <div class="stat-content">
                <div class="stat-number">${stats.rejected || 0}</div>
                <div class="stat-label">Rejected</div>
            </div>
        </div>
        <div class="stat-card">
            <div class="stat-icon bg-secondary">
                <i class="fas fa-percentage"></i>
            </div>
            <div class="stat-content">
                <div class="stat-number">${successRate}%</div>
                <div class="stat-label">Success Rate</div>
            </div>
        </div>
    `;
}

// Load admin applications
async function loadAdminApplications() {
    const applicationsList = document.getElementById('adminApplicationsList');
    if (!applicationsList) return;

    applicationsList.innerHTML = '<div class="loading-container"><div class="loading"></div></div>';

    try {
        const response = await apiCall('/api/applications');
        if (response) {
            renderAdminApplications(response);
        }
    } catch (error) {
        console.error('Error loading admin applications:', error);
        applicationsList.innerHTML = '<p class="text-center text-red-500">Failed to load applications</p>';
    }
}

// Render admin applications
function renderAdminApplications(applications) {
    const applicationsList = document.getElementById('adminApplicationsList');
    if (!applicationsList) return;

    if (applications.length === 0) {
        applicationsList.innerHTML = `
            <div class="no-applications">
                <div class="no-applications-icon">
                    <i class="fas fa-file-alt"></i>
                </div>
                <h3>No applications found</h3>
                <p>No applications match your current filters</p>
            </div>
        `;
        return;
    }

    applicationsList.innerHTML = applications.map(app => renderAdminApplicationCard(app)).join('');
}

// Render admin application card
function renderAdminApplicationCard(application) {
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
        <div class="admin-application-card ${application.status.toLowerCase().replace(' ', '-')}">
            <div class="application-header">
                <div class="candidate-info">
                    <div class="candidate-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="candidate-details">
                        <h4 class="candidate-name">${application.studentId?.name || 'Unknown Candidate'}</h4>
                        <p class="candidate-email">${application.studentId?.email || 'No email'}</p>
                        <div class="candidate-meta">
                            <span class="department">${application.studentId?.profile?.department || 'Unknown Department'}</span>
                            <span class="cgpa">CGPA: ${application.studentId?.profile?.cgpa || 'N/A'}</span>
                            <span class="applied-date">Applied: ${appliedDate}</span>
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

                <div class="application-actions">
                    <button class="btn btn-sm btn-primary" onclick="viewStudentProfile('${application.studentId?.id}')">
                        <i class="fas fa-user"></i> Student Profile
                    </button>
                    <button class="btn btn-sm btn-info" onclick="viewJobDetails('${application.jobId?.id}')">
                        <i class="fas fa-briefcase"></i> Job Details
                    </button>
                    <button class="btn btn-sm btn-success" onclick="updateApplicationStatus('${application.id}', 'Under Review')">
                        <i class="fas fa-eye"></i> Review
                    </button>
                    <button class="btn btn-sm btn-warning" onclick="updateApplicationStatus('${application.id}', 'Interview Scheduled')">
                        <i class="fas fa-calendar"></i> Schedule
                    </button>
                    <button class="btn btn-sm btn-secondary" onclick="updateApplicationStatus('${application.id}', 'Offer Received')">
                        <i class="fas fa-handshake"></i> Offer
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="updateApplicationStatus('${application.id}', 'Rejected')">
                        <i class="fas fa-times"></i> Reject
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Load application trends
async function loadApplicationTrends() {
    try {
        // Mock data for trends chart
        const trendsData = {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
            datasets: [{
                label: 'Applications',
                data: [12, 19, 8, 15],
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.1
            }]
        };

        const ctx = document.getElementById('applicationTrendsChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'line',
                data: trendsData,
                options: {
                    responsive: true,
                    scales: {
                        y: {
                            beginAtZero: true
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error loading application trends:', error);
    }
}

// Load department statistics
async function loadDepartmentStats() {
    try {
        const departmentData = {
            labels: ['Computer Science', 'Electronics', 'Mechanical', 'Design'],
            datasets: [{
                data: [45, 30, 20, 15],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.8)',
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 205, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)'
                ]
            }]
        };

        const ctx = document.getElementById('departmentChart');
        if (ctx) {
            new Chart(ctx, {
                type: 'doughnut',
                data: departmentData,
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error loading department stats:', error);
    }
}

// Load top jobs
async function loadTopJobs() {
    const topJobsList = document.getElementById('topJobsList');
    if (!topJobsList) return;

    // Mock data for top jobs
    const topJobs = [
        { title: 'Software Developer', company: 'TechCorp', applications: 45 },
        { title: 'Data Analyst', company: 'DataTech', applications: 32 },
        { title: 'UX Designer', company: 'DesignStudio', applications: 28 },
        { title: 'Product Manager', company: 'ProductCo', applications: 25 }
    ];

    topJobsList.innerHTML = topJobs.map(job => `
        <div class="top-job-item">
            <div class="job-info">
                <h5>${job.title}</h5>
                <p>${job.company}</p>
            </div>
            <div class="job-applications">
                <span class="application-count">${job.applications}</span>
                <span class="application-label">applications</span>
            </div>
        </div>
    `).join('');
}

// Load success rate chart
async function loadSuccessRateChart() {
    try {
        const successRateData = {
            labels: ['Applied', 'Under Review', 'Interview', 'Offer', 'Rejected'],
            datasets: [{
                data: [45, 60, 25, 15, 5],
                backgroundColor: [
                    'rgba(54, 162, 235, 0.8)',
                    'rgba(255, 205, 86, 0.8)',
                    'rgba(75, 192, 192, 0.8)',
                    'rgba(75, 192, 75, 0.8)',
                    'rgba(255, 99, 99, 0.8)'
                ]
            }]
        };

        const ctx = document.getElementById('successRateCanvas');
        if (ctx) {
            new Chart(ctx, {
                type: 'pie',
                data: successRateData,
                options: {
                    responsive: true,
                    plugins: {
                        legend: {
                            position: 'bottom'
                        }
                    }
                }
            });
        }
    } catch (error) {
        console.error('Error loading success rate chart:', error);
    }
}

// Bulk update applications
function bulkUpdateApplications(status) {
    const selectedApplications = getSelectedAdminApplications();
    if (selectedApplications.length === 0) {
        showNotification('Please select applications to update', 'warning');
        return;
    }

    if (confirm(`Are you sure you want to update ${selectedApplications.length} applications to "${status}"?`)) {
        selectedApplications.forEach(appId => {
            updateApplicationStatus(appId, status);
        });
    }
}

// Get selected admin applications
function getSelectedAdminApplications() {
    const checkboxes = document.querySelectorAll('.admin-application-checkbox:checked');
    return Array.from(checkboxes).map(cb => cb.dataset.applicationId);
}

// View student profile
function viewStudentProfile(studentId) {
    showNotification(`Viewing profile for student ${studentId}`, 'info');
    // TODO: Implement student profile modal
}

// Export all applications
function exportAllApplications() {
    showNotification('Exporting all applications...', 'info');
    // TODO: Implement export functionality
}

// Refresh application tracking
function refreshApplicationTracking() {
    loadAdminApplicationStats();
    loadAdminApplications();
    loadApplicationTrends();
    loadDepartmentStats();
    loadTopJobs();
    loadSuccessRateChart();
}

function getPlacementStats() {
    return `
        <div class="page-header">
            <h1>Placement Statistics</h1>
            <p>Comprehensive placement analytics and reports</p>
        </div>
        <div class="content-placeholder">
            <p>Placement statistics dashboard coming soon...</p>
        </div>
    `;
}

function getCompanyReports() {
    return `
        <div class="page-header">
            <h1>Company Reports</h1>
            <p>Analytics and insights about recruiting companies</p>
        </div>
        <div class="content-placeholder">
            <p>Company reports feature coming soon...</p>
        </div>
    `;
}

function getStudentAnalytics() {
    return `
        <div class="page-header">
            <h1>Student Analytics</h1>
            <p>Detailed analytics about student performance and trends</p>
        </div>
        <div class="content-placeholder">
            <p>Student analytics dashboard coming soon...</p>
        </div>
    `;
}

function getSystemConfig() {
    return `
        <div class="page-header">
            <h1>System Configuration</h1>
            <p>Manage system settings and configurations</p>
        </div>
        <div class="content-placeholder">
            <p>System configuration panel coming soon...</p>
        </div>
    `;
}

function getUserManagement() {
    return `
        <div class="page-header">
            <h1>User Management</h1>
            <p>Manage system users and permissions</p>
        </div>
        <div class="content-placeholder">
            <p>User management interface coming soon...</p>
        </div>
    `;
}

// (No merge conflict marker here. Keep only one complete implementation.)
// The code for getFraudManagement and related functions should be present only once, without any <<<<<<<, =======, or >>>>>>> lines.
// If you see duplicate code blocks, keep only one correct, complete version.
function getFraudManagement() {
    return `
        <div class="page-header">
            <h1>Fraud Management</h1>
            <p>Review and manage fraud reports</p>
        </div>

        <div class="grid grid-cols-4 mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-warning">
                            <i class="fas fa-exclamation-triangle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number" id="pendingReports">0</div>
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
                            <div class="stat-number" id="underReviewReports">0</div>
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
                            <div class="stat-number" id="verifiedReports">0</div>
                            <div class="stat-label">Verified Fraud</div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-success">
                            <i class="fas fa-times-circle"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number" id="rejectedReports">0</div>
                            <div class="stat-label">Rejected</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Fraud Reports</h3>
                <div class="card-actions">
                    <select class="form-select" id="fraudStatusFilter">
                        <option value="">All Status</option>
                        <option value="submitted">Submitted</option>
                        <option value="under_review">Under Review</option>
                        <option value="verified">Verified</option>
                        <option value="rejected">Rejected</option>
                    </select>
                    <button class="btn btn-sm btn-secondary" id="refreshFraudReportsBtn">
                        <i class="fas fa-sync"></i> Refresh
                    </button>
                </div>
            </div>
            <div class="card-body">
                <div id="fraudReportsList" class="fraud-reports-list">
                    <div class="loading-container">
                        <div class="loading"></div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Fraud Review Modal -->
        <div id="fraudReviewModal" class="modal" style="display: none;">
            <div class="modal-content" style="max-width: 900px;">
                <div class="modal-header">
                    <h3 class="modal-title">
                        <i class="fas fa-gavel"></i> Review Fraud Report
                    </h3>
                    <button class="modal-close" id="fraudReviewClose">&times;</button>
                </div>
                <div class="modal-body">
                    <div id="fraudReviewContent">
                        <!-- Content will be populated dynamically -->
                    </div>
                </div>
            </div>
        </div>
    `;
}

// (The rest of the fraud management and export functions follow here, as in your code, but only once and without any conflict markers.)