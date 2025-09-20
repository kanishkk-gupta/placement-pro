// Main application JavaScript
let currentUser = null;
let currentRole = null;
let sidebarOpen = true;

// Backend data cache (populated from API)
const mockData = {
    students: [],
    jobs: [],
    applications: [],
    notifications: [],
    certificates: [],
    peerPosts: [],
    fraudReports: []
};

// Global state management
const appState = {
    isLoading: false,
    lastUpdate: null,
    error: null
};

async function loadBackendData() {
    appState.isLoading = true;
    appState.error = null;
    
    try {
        const promises = [
            fetch('/api/jobs', { credentials: 'include' }),
            fetch('/api/applications', { credentials: 'include' })
        ];
        
        // Add role-specific data loading
        if (currentRole === 'admin' || currentRole === 'mentor') {
            promises.push(fetch('/api/students', { credentials: 'include' }).catch(() => ({ ok: false, json: async () => [] })));
        }
        
        if (currentRole === 'student') {
            promises.push(
                fetch('/api/certificates', { credentials: 'include' }).catch(() => ({ ok: false, json: async () => [] })),
                fetch('/api/peer-posts', { credentials: 'include' }).catch(() => ({ ok: false, json: async () => [] }))
            );
        }
        
        if (currentRole === 'admin' || currentRole === 'mentor' || currentRole === 'recruiter') {
            promises.push(fetch('/api/fraud-reports', { credentials: 'include' }).catch(() => ({ ok: false, json: async () => [] })));
        }
        
        const responses = await Promise.all(promises);
        const [jobsRes, appsRes, studentsRes, certificatesRes, peerPostsRes, fraudReportsRes] = responses;
        
        // Process jobs
        const jobs = await jobsRes.json();
        mockData.jobs = (Array.isArray(jobs) ? jobs : []).map(j => ({
            id: j._id || j.id,
            title: j.title,
            company: j.company,
            type: j.type,
            location: j.location,
            salary: j.salary,
            deadline: j.deadline,
            requirements: j.requirements || [],
            status: j.status
        }));
        
        // Process applications
        const apps = await appsRes.json();
        mockData.applications = (Array.isArray(apps) ? apps : []).map(a => ({
            id: a._id || a.id,
            studentId: a.studentId,
            jobId: (typeof a.jobId === 'object' && a.jobId?._id) ? a.jobId._id : a.jobId,
            status: a.status,
            appliedDate: a.createdAt || a.appliedDate,
            lastUpdate: a.updatedAt || a.lastUpdate
        }));
        
        // Process students (admin/mentor only)
        if (studentsRes && studentsRes.ok) {
            const students = await studentsRes.json();
            mockData.students = Array.isArray(students) ? students : [];
        }
        
        // Process certificates (student only)
        if (certificatesRes && certificatesRes.ok) {
            const certificates = await certificatesRes.json();
            mockData.certificates = Array.isArray(certificates) ? certificates : [];
        }
        
        // Process peer posts (student only)
        if (peerPostsRes && peerPostsRes.ok) {
            const peerPosts = await peerPostsRes.json();
            mockData.peerPosts = Array.isArray(peerPosts) ? peerPosts : [];
        }
        
        // Process fraud reports (admin/mentor/recruiter)
        if (fraudReportsRes && fraudReportsRes.ok) {
            const fraudReports = await fraudReportsRes.json();
            mockData.fraudReports = Array.isArray(fraudReports) ? fraudReports : [];
        }
        
        appState.lastUpdate = new Date();
        console.log('Backend data loaded successfully', { 
            jobs: mockData.jobs.length, 
            applications: mockData.applications.length,
            students: mockData.students.length,
            certificates: mockData.certificates.length,
            peerPosts: mockData.peerPosts.length,
            fraudReports: mockData.fraudReports.length
        });
        
    } catch (error) {
        console.error('Failed to load backend data', error);
        appState.error = error.message;
        showNotification('Failed to load some data. Please refresh the page.', 'error');
    } finally {
        appState.isLoading = false;
    }
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    const loginPage = document.getElementById('loginPage');
    const mainApp = document.getElementById('mainApp');
    
    // Initialize fraud report modal
    initializeFraudReportModal();
    
    // Check if user is already logged in (from localStorage)
    const savedUser = localStorage.getItem('currentUser');
    const savedRole = localStorage.getItem('currentRole');
    
    if (savedUser && savedRole) {
        currentUser = JSON.parse(savedUser);
        currentRole = savedRole;
        showMainApp();
    } else {
        showLoginPage();
    }
}

function showLoginPage() {
    document.getElementById('loginPage').style.display = 'flex';
    document.getElementById('mainApp').style.display = 'none';
}

function showMainApp() {
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('mainApp').style.display = 'flex';
    
    updateUserInfo();
    loadNavigation();
    loadBackendData().then(() => {
        loadDefaultContent();
    });
}

// Refresh data function
async function refreshData() {
    await loadBackendData();
    // Trigger refresh in current module if it has a refresh function
    if (window.refreshCurrentModule && typeof window.refreshCurrentModule === 'function') {
        window.refreshCurrentModule();
    }
}

// Check authentication status
async function checkAuthStatus() {
    try {
        const response = await fetch('/api/me', { credentials: 'include' });
        if (response.ok) {
            const data = await response.json();
            currentUser = data.user;
            currentRole = data.user.role;
            return true;
        }
        return false;
    } catch (error) {
        console.error('Auth check failed:', error);
        return false;
    }
}

function updateUserInfo() {
    document.getElementById('userName').textContent = currentUser ? currentUser.name : 'Guest User';
    document.getElementById('userRole').textContent = currentRole ? currentRole.charAt(0).toUpperCase() + currentRole.slice(1) : 'Guest';
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('active');
    sidebarOpen = !sidebarOpen;
}

function toggleNotifications() {
    const dropdown = document.getElementById('notificationDropdown');
    dropdown.classList.toggle('active');
}

async function logout() {
    try {
        await fetch('/api/auth/logout', { method: 'POST', credentials: 'include' });
    } catch (error) {
        console.error('Logout error:', error);
    } finally {
        localStorage.removeItem('currentUser');
        localStorage.removeItem('currentRole');
        currentUser = null;
        currentRole = null;
        appState.isLoading = false;
        appState.error = null;
        showLoginPage();
        showNotification('Logged out successfully', 'info');
    }
}

// Global search functionality
document.getElementById('globalSearch').addEventListener('input', function(e) {
    const query = e.target.value.toLowerCase();
    if (query.length > 2) {
        performGlobalSearch(query);
    }
});

function performGlobalSearch(query) {
    // Mock search implementation
    console.log('Searching for:', query);
    // In a real implementation, this would search across all relevant data
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    const notificationBtn = document.querySelector('.notification-btn');
    const notificationDropdown = document.getElementById('notificationDropdown');
    
    if (!notificationBtn.contains(e.target) && !notificationDropdown.contains(e.target)) {
        notificationDropdown.classList.remove('active');
    }
});

// Utility functions
function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0
    }).format(amount);
}

function getStatusBadgeClass(status) {
    const statusClasses = {
        'Open': 'success',
        'Closed': 'danger',
        'Under Review': 'warning',
        'Interview Scheduled': 'info',
        'Offer Received': 'success',
        'Rejected': 'danger',
        'Applied': 'info'
    };
    return statusClasses[status] || 'info';
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to DOM
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Loading state management
function showLoading(element) {
    const loader = document.createElement('div');
    loader.className = 'loading-overlay';
    loader.innerHTML = '<div class="loading"></div>';
    element.appendChild(loader);
}

function hideLoading(element) {
    const loader = element.querySelector('.loading-overlay');
    if (loader) {
        loader.remove();
    }
}

// Fraud Report Modal and Functions
function initializeFraudReportModal() {
    // Create fraud report modal HTML
    const modalHTML = `
        <div id="fraudReportModal" class="modal" style="display: none;">
            <div class="modal-content" style="max-width: 800px;">
                <div class="modal-header">
                    <h3 class="modal-title">
                        <i class="fas fa-exclamation-triangle"></i> Report Fraud
                    </h3>
                    <button class="modal-close" id="fraudReportClose">&times;</button>
                </div>
                <div class="modal-body">
                    <form id="fraudReportForm" enctype="multipart/form-data">
                        <div class="grid grid-cols-2">
                            <div class="form-group">
                                <label class="form-label">Context *</label>
                                <select class="form-select" name="context" required onchange="updateEntityFields()">
                                    <option value="">Select Context</option>
                                    <option value="job_posting">Job Posting</option>
                                    <option value="application">Application</option>
                                    <option value="certificate">Certificate</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Entity ID/Link *</label>
                                <input type="text" class="form-input" name="entityId" required placeholder="Enter ID or link" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Entity Type *</label>
                                <input type="text" class="form-input" name="entityType" required placeholder="e.g., Job Title, Company Name" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Entity Title</label>
                                <input type="text" class="form-input" name="entityTitle" placeholder="e.g., Software Developer" />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Company/Organization</label>
                                <input type="text" class="form-input" name="entityCompany" placeholder="e.g., TechCorp Inc." />
                            </div>
                            <div class="form-group">
                                <label class="form-label">Evidence Files</label>
                                <input type="file" class="form-input" name="evidenceFiles" multiple accept=".jpg,.jpeg,.png,.pdf,.doc,.docx" />
                                <small class="text-gray-500">Upload screenshots, documents, emails (max 5 files, 5MB each)</small>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Description of Fraud *</label>
                            <textarea class="form-textarea" name="description" required rows="4" placeholder="Please provide detailed information about the suspected fraud..."></textarea>
                        </div>
                        <div class="form-actions">
                            <button type="button" class="btn btn-secondary" onclick="closeFraudReportModal()">Cancel</button>
                            <button type="submit" class="btn btn-danger">
                                <i class="fas fa-exclamation-triangle"></i> Submit Report
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    `;
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Initialize modal event listeners
    const modal = document.getElementById('fraudReportModal');
    const closeBtn = document.getElementById('fraudReportClose');
    const form = document.getElementById('fraudReportForm');
    
    if (closeBtn) {
        closeBtn.addEventListener('click', closeFraudReportModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeFraudReportModal();
            }
        });
    }
    
    if (form) {
        form.addEventListener('submit', handleFraudReportSubmit);
    }
}

function openFraudReportModal(context = '', entityId = '', entityType = '', entityTitle = '', entityCompany = '') {
    const modal = document.getElementById('fraudReportModal');
    const form = document.getElementById('fraudReportForm');
    
    if (!modal || !form) return;
    
    // Pre-fill form if context is provided
    if (context) {
        form.elements.context.value = context;
        form.elements.entityId.value = entityId;
        form.elements.entityType.value = entityType;
        form.elements.entityTitle.value = entityTitle;
        form.elements.entityCompany.value = entityCompany;
    }
    
    modal.style.display = 'block';
}

function closeFraudReportModal() {
    const modal = document.getElementById('fraudReportModal');
    const form = document.getElementById('fraudReportForm');
    
    if (modal) {
        modal.style.display = 'none';
    }
    
    if (form) {
        form.reset();
    }
}

function updateEntityFields() {
    const context = document.querySelector('select[name="context"]').value;
    const entityTypeInput = document.querySelector('input[name="entityType"]');
    const entityTitleInput = document.querySelector('input[name="entityTitle"]');
    const entityCompanyInput = document.querySelector('input[name="entityCompany"]');
    
    switch (context) {
        case 'job_posting':
            entityTypeInput.placeholder = 'e.g., Job Title';
            entityTitleInput.placeholder = 'e.g., Software Developer';
            entityCompanyInput.placeholder = 'e.g., TechCorp Inc.';
            break;
        case 'application':
            entityTypeInput.placeholder = 'e.g., Application ID';
            entityTitleInput.placeholder = 'e.g., Application for Software Developer';
            entityCompanyInput.placeholder = 'e.g., TechCorp Inc.';
            break;
        case 'certificate':
            entityTypeInput.placeholder = 'e.g., Certificate Title';
            entityTitleInput.placeholder = 'e.g., AWS Certified Solutions Architect';
            entityCompanyInput.placeholder = 'e.g., Amazon Web Services';
            break;
        default:
            entityTypeInput.placeholder = 'e.g., Entity Type';
            entityTitleInput.placeholder = 'e.g., Entity Title';
            entityCompanyInput.placeholder = 'e.g., Company/Organization';
    }
}

async function handleFraudReportSubmit(e) {
    e.preventDefault();
    
    // Check if user is authenticated
    if (!currentUser || !currentUser.id) {
        showNotification('Please log in to submit fraud reports.', 'error');
        return;
    }
    
    const form = e.target;
    const formData = new FormData(form);
    
    // Show loading state
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
    submitBtn.disabled = true;
    
    try {
        const res = await fetch('/api/fraud-reports', {
            method: 'POST',
            credentials: 'include',
            body: formData
        });
        
        if (res.status === 401) {
            showNotification('Please log in to submit fraud reports.', 'error');
            return;
        }
        
        if (!res.ok) {
            const error = await res.json();
            throw new Error(error.message || 'Failed to submit fraud report');
        }
        
        const result = await res.json();
        console.log('Fraud report submitted:', result);
        
        showNotification('Fraud report submitted successfully! Our team will review it shortly.', 'success');
        closeFraudReportModal();
        
    } catch (error) {
        console.error('Fraud report submission error:', error);
        if (error.message.includes('401')) {
            showNotification('Please log in to submit fraud reports.', 'error');
        } else {
            showNotification(error.message || 'Failed to submit fraud report. Please try again.', 'error');
        }
    } finally {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    }
}

// API error handler
async function handleApiError(response, defaultMessage = 'An error occurred') {
    if (response.status === 401) {
        showNotification('Session expired. Please log in again.', 'error');
        setTimeout(logout, 2000);
        return;
    }
    
    if (response.status === 403) {
        showNotification('Access denied. You do not have permission for this action.', 'error');
        return;
    }
    
    try {
        const errorData = await response.json();
        showNotification(errorData.message || defaultMessage, 'error');
    } catch {
        showNotification(defaultMessage, 'error');
    }
}

// Generic API call function
async function apiCall(url, options = {}) {
    const defaultOptions = {
        credentials: 'include',
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    };
    
    try {
        const response = await fetch(url, { ...defaultOptions, ...options });
        
        if (!response.ok) {
            await handleApiError(response);
            return null;
        }
        
        return await response.json();
    } catch (error) {
        console.error('API call failed:', error);
        showNotification('Network error. Please check your connection.', 'error');
        return null;
    }
}

// Export functions for use in other modules
window.mockData = mockData;
window.currentUser = currentUser;
window.currentRole = currentRole;
window.appState = appState;
window.showNotification = showNotification;
window.formatDate = formatDate;
window.formatCurrency = formatCurrency;
window.getStatusBadgeClass = getStatusBadgeClass;
window.openFraudReportModal = openFraudReportModal;
window.closeFraudReportModal = closeFraudReportModal;
window.updateEntityFields = updateEntityFields;
window.refreshData = refreshData;
window.checkAuthStatus = checkAuthStatus;
window.apiCall = apiCall;
window.handleApiError = handleApiError;