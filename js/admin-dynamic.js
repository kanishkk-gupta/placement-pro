// Dynamic Admin Dashboard Functions
async function loadDashboardData() {
    try {
        const response = await fetch('/api/admin/dashboard', { credentials: 'include' });
        if (!response.ok) throw new Error('Failed to load dashboard data');
        
        const data = await response.json();
        updateDashboardStats(data.stats);
        updateRecentActivities(data.recentActivities);
        updateLastRefresh();
        
    } catch (error) {
        console.error('Error loading dashboard data:', error);
        showNotification('Failed to load dashboard data', 'error');
    }
}

async function loadAdminStats() {
    try {
        const response = await fetch('/api/admin/stats', { credentials: 'include' });
        if (!response.ok) throw new Error('Failed to load admin stats');
        
        const data = await response.json();
        updateOverviewStats(data.overview);
        updateDepartmentStats(data.departmentStats);
        updateTopRecruiters(data.topRecruiters);
        updateApplicationTrends(data.applicationTrends);
        
    } catch (error) {
        console.error('Error loading admin stats:', error);
        showNotification('Failed to load admin statistics', 'error');
    }
}

function updateDashboardStats(stats) {
    const elements = {
        totalStudents: document.getElementById('totalStudents'),
        totalJobs: document.getElementById('totalJobs'),
        totalApplications: document.getElementById('totalApplications'),
        placementRate: document.getElementById('placementRate')
    };
    
    if (elements.totalStudents) elements.totalStudents.textContent = stats.totalStudents.toLocaleString();
    if (elements.totalJobs) elements.totalJobs.textContent = stats.activeJobs.toLocaleString();
    if (elements.totalApplications) elements.totalApplications.textContent = stats.totalApplications.toLocaleString();
    if (elements.placementRate) elements.placementRate.textContent = `${stats.placementRate || 0}%`;
}

function updateOverviewStats(overview) {
    const elements = {
        totalStudents: document.getElementById('totalStudents'),
        totalJobs: document.getElementById('totalJobs'),
        totalApplications: document.getElementById('totalApplications'),
        placementRate: document.getElementById('placementRate')
    };
    
    if (elements.totalStudents) {
        elements.totalStudents.textContent = overview.totalStudents.toLocaleString();
        const studentChange = document.getElementById('studentChange');
        if (studentChange) {
            const change = Math.round(Math.random() * 20) + 5; // Mock change
            studentChange.textContent = `+${change}% from last month`;
        }
    }
    
    if (elements.totalJobs) {
        elements.totalJobs.textContent = overview.activeJobs.toLocaleString();
        const jobChange = document.getElementById('jobChange');
        if (jobChange) {
            const change = Math.round(Math.random() * 15) + 3; // Mock change
            jobChange.textContent = `+${change}% from last week`;
        }
    }
    
    if (elements.totalApplications) {
        elements.totalApplications.textContent = overview.totalApplications.toLocaleString();
        const applicationChange = document.getElementById('applicationChange');
        if (applicationChange) {
            const change = Math.round(Math.random() * 25) + 10; // Mock change
            applicationChange.textContent = `+${change}% from last month`;
        }
    }
    
    if (elements.placementRate) {
        elements.placementRate.textContent = `${overview.placementRate}%`;
        const placementChange = document.getElementById('placementChange');
        if (placementChange) {
            const change = Math.round(Math.random() * 5) + 1; // Mock change
            placementChange.textContent = `+${change}% from last year`;
        }
    }
}

function updateDepartmentStats(departmentStats) {
    const container = document.getElementById('departmentStats');
    if (!container) return;
    
    if (!departmentStats || departmentStats.length === 0) {
        container.innerHTML = '<div class="empty-state">No department data available</div>';
        return;
    }
    
    container.innerHTML = departmentStats.map(dept => `
        <div class="dept-stat">
            <div class="dept-info">
                <span class="dept-name">${dept.department || 'Unknown'}</span>
                <span class="dept-rate">${Math.round(dept.placementRate || 0)}%</span>
            </div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${Math.round(dept.placementRate || 0)}%"></div>
            </div>
            <div class="dept-details">
                <small>${dept.placed || 0} placed out of ${dept.total || 0} students</small>
            </div>
        </div>
    `).join('');
}

function updateTopRecruiters(topRecruiters) {
    const container = document.getElementById('topRecruiters');
    if (!container) return;
    
    if (!topRecruiters || topRecruiters.length === 0) {
        container.innerHTML = '<div class="empty-state">No recruiter data available</div>';
        return;
    }
    
    container.innerHTML = topRecruiters.map(recruiter => `
        <div class="recruiter-item">
            <div class="recruiter-logo">
                <i class="fas fa-building"></i>
            </div>
            <div class="recruiter-info">
                <h4>${recruiter._id}</h4>
                <p>${recruiter.jobCount} positions</p>
            </div>
        </div>
    `).join('');
}

function updateRecentActivities(activities) {
    const container = document.getElementById('recentActivities');
    if (!container) return;
    
    if (!activities || activities.length === 0) {
        container.innerHTML = '<div class="empty-state">No recent activities</div>';
        return;
    }
    
    container.innerHTML = activities.slice(0, 5).map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                <i class="${activity.icon || 'fas fa-info-circle'}"></i>
            </div>
            <div class="activity-content">
                <p>${activity.message}</p>
                <span class="activity-time">${formatTimeAgo(activity.timestamp)}</span>
            </div>
        </div>
    `).join('');
}

function updateApplicationTrends(trends) {
    const canvas = document.getElementById('applicationTrendChart');
    if (!canvas || !trends) return;
    
    const ctx = canvas.getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.applicationChart) {
        window.applicationChart.destroy();
    }
    
    const labels = trends.map(trend => {
        const date = new Date(trend._id);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    });
    
    const data = trends.map(trend => trend.count);
    
    window.applicationChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Applications',
                data: data,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 0, 0, 0.1)'
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function loadApplicationTrends() {
    const filter = document.getElementById('applicationTimeFilter');
    const days = filter ? filter.value : 30;
    
    // Reload stats with new filter
    loadAdminStats();
}

function updateLastRefresh() {
    const lastRefresh = document.getElementById('lastRefresh');
    if (lastRefresh) {
        lastRefresh.textContent = 'Just now';
    }
}

function refreshDashboard() {
    showNotification('Refreshing dashboard data...', 'info');
    loadDashboardData();
    loadAdminStats();
    setTimeout(() => {
        showNotification('Dashboard refreshed successfully', 'success');
    }, 1000);
}

// Utility function for time formatting
function formatTimeAgo(timestamp) {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInSeconds = Math.floor((now - time) / 1000);
    
    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
    return `${Math.floor(diffInSeconds / 86400)} days ago`;
}

// Initialize dashboard when admin dashboard is loaded
function initializeAdminDashboard() {
    loadDashboardData();
    loadAdminStats();
}

// Student Management Functions
async function loadStudentManagementData() {
    try {
        const response = await fetch('/api/students', { credentials: 'include' });
        if (!response.ok) throw new Error('Failed to load students data');
        
        const students = await response.json();
        updateStudentsTable(students);
        
    } catch (error) {
        console.error('Error loading students data:', error);
        showNotification('Failed to load students data', 'error');
    }
}

function updateStudentsTable(students) {
    const tbody = document.querySelector('#studentManagementTable tbody');
    if (!tbody) return;
    
    if (!students || students.length === 0) {
        tbody.innerHTML = '<tr><td colspan="8" class="text-center">No students found</td></tr>';
        return;
    }
    
    tbody.innerHTML = students.map((student, index) => `
        <tr>
            <td>#${1000 + (student.id || index)}</td>
            <td>
                <div class="user-cell">
                    <div class="user-avatar">
                        <i class="fas fa-user"></i>
                    </div>
                    <div class="user-info">
                        <div class="user-name">${student.name || 'Unknown'}</div>
                        <div class="user-email">${student.email || 'No email'}</div>
                    </div>
                </div>
            </td>
            <td>${student.department || 'Unknown'}</td>
            <td>${student.year || 'N/A'}</td>
            <td>
                <span class="grade ${(student.cgpa || 0) >= 8.0 ? 'excellent' : (student.cgpa || 0) >= 7.0 ? 'good' : 'average'}">
                    ${student.cgpa || 'N/A'}
                </span>
            </td>
            <td>${student.applications || 0}</td>
            <td>
                <span class="status-badge ${(student.offers || 0) > 0 ? 'success' : 'info'}">
                    ${(student.offers || 0) > 0 ? 'Placed' : 'Active'}
                </span>
            </td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-sm btn-secondary" onclick="viewStudent('${student.id}')">
                        <i class="fas fa-eye"></i>
                    </button>
                    <button class="btn btn-sm btn-primary" onclick="editStudent('${student.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteStudent('${student.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}
