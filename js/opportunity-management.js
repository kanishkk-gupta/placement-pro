// Opportunity Management Dashboard Functions

// Opportunity Management Dashboard
function getOpportunityManagement() {
    return `
        <div class="page-header">
            <h1>Opportunity Management</h1>
            <p>Centralized interface to post, edit, and manage all internship and placement opportunities</p>
            <div class="page-actions">
                <button class="btn btn-secondary" onclick="exportOpportunityData()">
                    <i class="fas fa-download"></i> Export Data
                </button>
                <button class="btn btn-primary" onclick="openPostOpportunityModal()">
                    <i class="fas fa-plus"></i> Post Opportunity
                </button>
            </div>
        </div>

        <!-- Statistics Overview -->
        <div class="grid grid-cols-4 mb-8">
            <div class="card">
                <div class="card-body">
                    <div class="stat-item">
                        <div class="stat-icon bg-primary">
                            <i class="fas fa-briefcase"></i>
                        </div>
                        <div class="stat-content">
                            <div class="stat-number">342</div>
                            <div class="stat-label">Total Opportunities</div>
                            <div class="stat-change positive">+15% from last month</div>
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
                            <div class="stat-number">289</div>
                            <div class="stat-label">Active Opportunities</div>
                            <div class="stat-change positive">+8% from last week</div>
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
                            <div class="stat-number">28</div>
                            <div class="stat-label">Pending Approval</div>
                            <div class="stat-change negative">+3 from yesterday</div>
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
                            <div class="stat-number">67</div>
                            <div class="stat-label">Partner Companies</div>
                            <div class="stat-change positive">+5 this month</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Filters and Search -->
        <div class="filters-section mb-6">
            <div class="card">
                <div class="card-body">
                    <div class="grid grid-cols-5">
                        <div class="form-group">
                            <label class="form-label">Search Opportunities</label>
                            <input type="text" class="form-input" placeholder="Title, company, location..." id="opportunitySearch">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Type</label>
                            <select class="form-select" id="typeFilter">
                                <option value="">All Types</option>
                                <option value="internship">Internship</option>
                                <option value="placement">Placement</option>
                                <option value="part-time">Part-time</option>
                                <option value="contract">Contract</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Status</label>
                            <select class="form-select" id="statusFilter">
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="pending">Pending</option>
                                <option value="closed">Closed</option>
                                <option value="draft">Draft</option>
                            </select>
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
                            <label class="form-label">Actions</label>
                            <div class="btn-group">
                                <button class="btn btn-sm btn-secondary" onclick="clearFilters()">
                                    <i class="fas fa-times"></i> Clear
                                </button>
                                <button class="btn btn-sm btn-primary" onclick="applyFilters()">
                                    <i class="fas fa-filter"></i> Apply
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Bulk Actions -->
        <div class="bulk-actions mb-4" id="bulkActions" style="display: none;">
            <div class="card">
                <div class="card-body">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-4">
                            <span class="text-sm text-gray-600">
                                <span id="selectedCount">0</span> opportunities selected
                            </span>
                            <div class="btn-group">
                                <button class="btn btn-sm btn-success" onclick="bulkApprove()">
                                    <i class="fas fa-check"></i> Approve
                                </button>
                                <button class="btn btn-sm btn-warning" onclick="bulkReject()">
                                    <i class="fas fa-times"></i> Reject
                                </button>
                                <button class="btn btn-sm btn-danger" onclick="bulkDelete()">
                                    <i class="fas fa-trash"></i> Delete
                                </button>
                            </div>
                        </div>
                        <button class="btn btn-sm btn-secondary" onclick="clearSelection()">
                            <i class="fas fa-times"></i> Clear Selection
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Opportunities List -->
        <div class="card">
            <div class="card-header">
                <h3 class="card-title">Opportunities Management</h3>
                <div class="card-actions">
                    <div class="flex items-center gap-2">
                        <select class="form-select-sm" id="sortBy">
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="title">Title A-Z</option>
                            <option value="company">Company A-Z</option>
                            <option value="deadline">Deadline</option>
                        </select>
                        <button class="btn btn-sm btn-secondary" onclick="refreshOpportunities()">
                            <i class="fas fa-sync-alt"></i> Refresh
                        </button>
                    </div>
                </div>
            </div>
            <div class="card-body">
                <div class="opportunities-list" id="opportunitiesList">
                    ${getOpportunitiesListHTML()}
                </div>
                
                <div class="table-pagination">
                    <div class="pagination-info">
                        Showing 1 to 10 of 342 opportunities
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

        <!-- Post Opportunity Modal -->
        <div id="postOpportunityModal" class="modal-overlay" style="display: none;">
            <div class="modal-container opportunity-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-plus"></i>
                        Post New Opportunity
                    </h2>
                    <button class="modal-close" onclick="closePostOpportunityModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form class="opportunity-form" id="opportunityForm">
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Opportunity Title *</label>
                                <input type="text" class="form-input" id="opportunityTitle" placeholder="e.g., Software Developer Intern" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Company Name *</label>
                                <input type="text" class="form-input" id="companyName" placeholder="e.g., TechCorp Solutions" required>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Opportunity Type *</label>
                                <select class="form-select" id="opportunityType" required>
                                    <option value="">Select Type</option>
                                    <option value="internship">Internship</option>
                                    <option value="placement">Placement</option>
                                    <option value="part-time">Part-time</option>
                                    <option value="contract">Contract</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Location *</label>
                                <input type="text" class="form-input" id="location" placeholder="e.g., Bangalore, India" required>
                            </div>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Salary Range</label>
                                <input type="text" class="form-input" id="salaryRange" placeholder="e.g., 3-5 LPA">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Application Deadline *</label>
                                <input type="date" class="form-input" id="deadline" required>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Target Departments</label>
                            <div class="checkbox-group">
                                <label class="checkbox-label">
                                    <input type="checkbox" value="Computer Science">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Computer Science</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" value="Electronics">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Electronics</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" value="Mechanical">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Mechanical</span>
                                </label>
                                <label class="checkbox-label">
                                    <input type="checkbox" value="Civil">
                                    <span class="checkmark"></span>
                                    <span class="checkbox-text">Civil</span>
                                </label>
                            </div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Required Skills</label>
                            <input type="text" class="form-input" id="requiredSkills" placeholder="e.g., JavaScript, React, Node.js (comma separated)">
                            <div class="form-help">Separate skills with commas</div>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Job Description *</label>
                            <textarea class="form-textarea" id="jobDescription" rows="4" placeholder="Describe the role, responsibilities, and requirements..." required></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Requirements</label>
                            <textarea class="form-textarea" id="requirements" rows="3" placeholder="Educational requirements, experience, etc."></textarea>
                        </div>
                        
                        <div class="form-group">
                            <label class="form-label">Benefits & Perks</label>
                            <textarea class="form-textarea" id="benefits" rows="3" placeholder="Health insurance, flexible hours, learning opportunities, etc."></textarea>
                        </div>
                        
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Contact Email</label>
                                <input type="email" class="form-input" id="contactEmail" placeholder="hr@company.com">
                            </div>
                            <div class="form-group">
                                <label class="form-label">Priority Level</label>
                                <select class="form-select" id="priorityLevel">
                                    <option value="normal">Normal</option>
                                    <option value="high">High</option>
                                    <option value="urgent">Urgent</option>
                                </select>
                            </div>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <div class="footer-info">
                        <i class="fas fa-info-circle"></i>
                        Fields marked with * are required
                    </div>
                    <div class="footer-actions">
                        <button class="btn btn-secondary" onclick="closePostOpportunityModal()">Cancel</button>
                        <button class="btn btn-outline" onclick="saveAsDraft()">Save as Draft</button>
                        <button class="btn btn-primary" onclick="submitOpportunity()">Post Opportunity</button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Edit Opportunity Modal -->
        <div id="editOpportunityModal" class="modal-overlay" style="display: none;">
            <div class="modal-container opportunity-modal">
                <div class="modal-header">
                    <h2 class="modal-title">
                        <i class="fas fa-edit"></i>
                        Edit Opportunity
                    </h2>
                    <button class="modal-close" onclick="closeEditOpportunityModal()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                <div class="modal-body">
                    <form class="opportunity-form" id="editOpportunityForm">
                        <!-- Same form fields as post modal, will be populated dynamically -->
                    </form>
                </div>
                <div class="modal-footer">
                    <div class="footer-info">
                        <i class="fas fa-info-circle"></i>
                        Changes will be saved immediately
                    </div>
                    <div class="footer-actions">
                        <button class="btn btn-secondary" onclick="closeEditOpportunityModal()">Cancel</button>
                        <button class="btn btn-primary" onclick="updateOpportunity()">Update Opportunity</button>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Generate opportunities list HTML
function getOpportunitiesListHTML() {
    const opportunities = [
        {
            id: 1,
            title: "Software Developer Intern",
            company: "TechCorp Solutions",
            type: "internship",
            location: "Bangalore, India",
            salary: "3-5 LPA",
            deadline: "2024-02-15",
            status: "active",
            applications: 45,
            departments: ["Computer Science", "Electronics"],
            priority: "high",
            postedDate: "2024-01-15"
        },
        {
            id: 2,
            title: "Data Analyst",
            company: "DataTech Inc",
            type: "placement",
            location: "Mumbai, India",
            salary: "6-10 LPA",
            deadline: "2024-02-20",
            status: "pending",
            applications: 38,
            departments: ["Computer Science", "Electronics"],
            priority: "normal",
            postedDate: "2024-01-18"
        },
        {
            id: 3,
            title: "UX Designer",
            company: "InnovateIT",
            type: "placement",
            location: "Delhi, India",
            salary: "5-8 LPA",
            deadline: "2024-02-25",
            status: "active",
            applications: 32,
            departments: ["Computer Science"],
            priority: "normal",
            postedDate: "2024-01-20"
        },
        {
            id: 4,
            title: "Mechanical Engineer",
            company: "AutoCorp Ltd",
            type: "placement",
            location: "Pune, India",
            salary: "4-7 LPA",
            deadline: "2024-03-01",
            status: "active",
            applications: 28,
            departments: ["Mechanical"],
            priority: "normal",
            postedDate: "2024-01-22"
        },
        {
            id: 5,
            title: "Civil Engineer Intern",
            company: "BuildTech",
            type: "internship",
            location: "Chennai, India",
            salary: "2-4 LPA",
            deadline: "2024-03-05",
            status: "draft",
            applications: 0,
            departments: ["Civil"],
            priority: "normal",
            postedDate: "2024-01-25"
        }
    ];

    return opportunities.map(opp => `
        <div class="opportunity-item" data-id="${opp.id}">
            <div class="opportunity-header">
                <div class="opportunity-title-section">
                    <div class="opportunity-title">
                        <h4>${opp.title}</h4>
                        <span class="company-name">${opp.company}</span>
                    </div>
                    <div class="opportunity-meta">
                        <span class="opportunity-type ${opp.type}">${opp.type.charAt(0).toUpperCase() + opp.type.slice(1)}</span>
                        <span class="opportunity-location">
                            <i class="fas fa-map-marker-alt"></i> ${opp.location}
                        </span>
                        <span class="opportunity-salary">
                            <i class="fas fa-rupee-sign"></i> ${opp.salary}
                        </span>
                    </div>
                </div>
                <div class="opportunity-status-section">
                    <span class="status-badge ${opp.status}">${opp.status.charAt(0).toUpperCase() + opp.status.slice(1)}</span>
                    <span class="priority-badge ${opp.priority}">${opp.priority.charAt(0).toUpperCase() + opp.priority.slice(1)}</span>
                </div>
            </div>
            
            <div class="opportunity-body">
                <div class="opportunity-details">
                    <div class="detail-item">
                        <span class="detail-label">Deadline:</span>
                        <span class="detail-value">${formatDate(opp.deadline)}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Applications:</span>
                        <span class="detail-value">${opp.applications}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Departments:</span>
                        <span class="detail-value">${opp.departments.join(', ')}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Posted:</span>
                        <span class="detail-value">${formatDate(opp.postedDate)}</span>
                    </div>
                </div>
                
                <div class="opportunity-actions">
                    <div class="action-checkbox">
                        <input type="checkbox" class="opportunity-checkbox" data-id="${opp.id}" onchange="toggleSelection(${opp.id})">
                    </div>
                    <div class="action-buttons">
                        <button class="btn btn-sm btn-secondary" onclick="viewOpportunity(${opp.id})">
                            <i class="fas fa-eye"></i> View
                        </button>
                        <button class="btn btn-sm btn-primary" onclick="editOpportunity(${opp.id})">
                            <i class="fas fa-edit"></i> Edit
                        </button>
                        <button class="btn btn-sm btn-success" onclick="approveOpportunity(${opp.id})" ${opp.status === 'active' ? 'disabled' : ''}>
                            <i class="fas fa-check"></i> Approve
                        </button>
                        <button class="btn btn-sm btn-warning" onclick="rejectOpportunity(${opp.id})" ${opp.status === 'closed' ? 'disabled' : ''}>
                            <i class="fas fa-times"></i> Reject
                        </button>
                        <button class="btn btn-sm btn-danger" onclick="deleteOpportunity(${opp.id})">
                            <i class="fas fa-trash"></i> Delete
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Modal Functions
function openPostOpportunityModal() {
    const modal = document.getElementById('postOpportunityModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closePostOpportunityModal() {
    const modal = document.getElementById('postOpportunityModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        // Reset form
        const form = document.getElementById('opportunityForm');
        if (form) form.reset();
    }
}

function closeEditOpportunityModal() {
    const modal = document.getElementById('editOpportunityModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

// Form Submission Functions
function submitOpportunity() {
    const form = document.getElementById('opportunityForm');
    if (!form) return;

    const formData = new FormData(form);
    const opportunityData = {
        title: document.getElementById('opportunityTitle')?.value,
        company: document.getElementById('companyName')?.value,
        type: document.getElementById('opportunityType')?.value,
        location: document.getElementById('location')?.value,
        salary: document.getElementById('salaryRange')?.value,
        deadline: document.getElementById('deadline')?.value,
        departments: Array.from(document.querySelectorAll('#opportunityForm input[type="checkbox"]:checked')).map(cb => cb.value),
        skills: document.getElementById('requiredSkills')?.value,
        description: document.getElementById('jobDescription')?.value,
        requirements: document.getElementById('requirements')?.value,
        benefits: document.getElementById('benefits')?.value,
        contactEmail: document.getElementById('contactEmail')?.value,
        priority: document.getElementById('priorityLevel')?.value,
        status: 'pending'
    };

    // Validate required fields
    if (!opportunityData.title || !opportunityData.company || !opportunityData.type || !opportunityData.location || !opportunityData.deadline || !opportunityData.description) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    const submitBtn = document.querySelector('#postOpportunityModal .btn-primary');
    if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Posting...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            try {
                // In real implementation, this would make an API call
                console.log('Posting opportunity:', opportunityData);
                showNotification('Opportunity posted successfully!', 'success');
                closePostOpportunityModal();
                refreshOpportunities();
            } catch (error) {
                console.error('Error posting opportunity:', error);
                showNotification('Failed to post opportunity. Please try again.', 'error');
            } finally {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }
        }, 2000);
    }
}

function saveAsDraft() {
    const form = document.getElementById('opportunityForm');
    if (!form) return;

    const opportunityData = {
        title: document.getElementById('opportunityTitle')?.value,
        company: document.getElementById('companyName')?.value,
        type: document.getElementById('opportunityType')?.value,
        location: document.getElementById('location')?.value,
        salary: document.getElementById('salaryRange')?.value,
        deadline: document.getElementById('deadline')?.value,
        departments: Array.from(document.querySelectorAll('#opportunityForm input[type="checkbox"]:checked')).map(cb => cb.value),
        skills: document.getElementById('requiredSkills')?.value,
        description: document.getElementById('jobDescription')?.value,
        requirements: document.getElementById('requirements')?.value,
        benefits: document.getElementById('benefits')?.value,
        contactEmail: document.getElementById('contactEmail')?.value,
        priority: document.getElementById('priorityLevel')?.value,
        status: 'draft'
    };

    // Show loading state
    const draftBtn = document.querySelector('#postOpportunityModal .btn-outline');
    if (draftBtn) {
        const originalText = draftBtn.innerHTML;
        draftBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
        draftBtn.disabled = true;

        setTimeout(() => {
            try {
                console.log('Saving draft:', opportunityData);
                showNotification('Opportunity saved as draft!', 'success');
                closePostOpportunityModal();
                refreshOpportunities();
            } catch (error) {
                console.error('Error saving draft:', error);
                showNotification('Failed to save draft. Please try again.', 'error');
            } finally {
                draftBtn.innerHTML = originalText;
                draftBtn.disabled = false;
            }
        }, 1500);
    }
}

// Filter and Search Functions
function applyFilters() {
    const searchTerm = document.getElementById('opportunitySearch')?.value.toLowerCase();
    const typeFilter = document.getElementById('typeFilter')?.value;
    const statusFilter = document.getElementById('statusFilter')?.value;
    const deptFilter = document.getElementById('deptFilter')?.value;

    const opportunities = document.querySelectorAll('.opportunity-item');
    let visibleCount = 0;

    opportunities.forEach(opp => {
        const title = opp.querySelector('.opportunity-title h4')?.textContent.toLowerCase() || '';
        const company = opp.querySelector('.company-name')?.textContent.toLowerCase() || '';
        const location = opp.querySelector('.opportunity-location')?.textContent.toLowerCase() || '';
        const type = opp.querySelector('.opportunity-type')?.textContent.toLowerCase() || '';
        const status = opp.querySelector('.status-badge')?.textContent.toLowerCase() || '';
        const departments = opp.querySelector('.detail-value')?.textContent.toLowerCase() || '';

        const matchesSearch = !searchTerm || title.includes(searchTerm) || company.includes(searchTerm) || location.includes(searchTerm);
        const matchesType = !typeFilter || type.includes(typeFilter);
        const matchesStatus = !statusFilter || status.includes(statusFilter);
        const matchesDept = !deptFilter || departments.includes(deptFilter.toLowerCase());

        if (matchesSearch && matchesType && matchesStatus && matchesDept) {
            opp.style.display = 'block';
            visibleCount++;
        } else {
            opp.style.display = 'none';
        }
    });

    showNotification(`Found ${visibleCount} opportunities matching your criteria`, 'info');
}

function clearFilters() {
    document.getElementById('opportunitySearch').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('deptFilter').value = '';

    const opportunities = document.querySelectorAll('.opportunity-item');
    opportunities.forEach(opp => {
        opp.style.display = 'block';
    });

    showNotification('Filters cleared', 'info');
}

// Bulk Operations
let selectedOpportunities = new Set();

function toggleSelection(opportunityId) {
    const checkbox = document.querySelector(`input[data-id="${opportunityId}"]`);
    if (checkbox.checked) {
        selectedOpportunities.add(opportunityId);
    } else {
        selectedOpportunities.delete(opportunityId);
    }

    updateBulkActions();
}

function updateBulkActions() {
    const bulkActions = document.getElementById('bulkActions');
    const selectedCount = document.getElementById('selectedCount');
    
    if (selectedOpportunities.size > 0) {
        bulkActions.style.display = 'block';
        selectedCount.textContent = selectedOpportunities.size;
    } else {
        bulkActions.style.display = 'none';
    }
}

function clearSelection() {
    selectedOpportunities.clear();
    document.querySelectorAll('.opportunity-checkbox').forEach(cb => {
        cb.checked = false;
    });
    updateBulkActions();
}

function bulkApprove() {
    if (selectedOpportunities.size === 0) return;
    
    if (confirm(`Are you sure you want to approve ${selectedOpportunities.size} opportunities?`)) {
        showNotification(`Approved ${selectedOpportunities.size} opportunities`, 'success');
        clearSelection();
        refreshOpportunities();
    }
}

function bulkReject() {
    if (selectedOpportunities.size === 0) return;
    
    if (confirm(`Are you sure you want to reject ${selectedOpportunities.size} opportunities?`)) {
        showNotification(`Rejected ${selectedOpportunities.size} opportunities`, 'success');
        clearSelection();
        refreshOpportunities();
    }
}

function bulkDelete() {
    if (selectedOpportunities.size === 0) return;
    
    if (confirm(`Are you sure you want to delete ${selectedOpportunities.size} opportunities? This action cannot be undone.`)) {
        showNotification(`Deleted ${selectedOpportunities.size} opportunities`, 'success');
        clearSelection();
        refreshOpportunities();
    }
}

// Individual Actions
function viewOpportunity(id) {
    showNotification(`Viewing opportunity ${id}`, 'info');
    // In real implementation, this would open a detailed view modal
}

function editOpportunity(id) {
    showNotification(`Editing opportunity ${id}`, 'info');
    // In real implementation, this would populate the edit modal with existing data
    const modal = document.getElementById('editOpportunityModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function approveOpportunity(id) {
    if (confirm('Are you sure you want to approve this opportunity?')) {
        showNotification(`Opportunity ${id} approved`, 'success');
        refreshOpportunities();
    }
}

function rejectOpportunity(id) {
    if (confirm('Are you sure you want to reject this opportunity?')) {
        showNotification(`Opportunity ${id} rejected`, 'success');
        refreshOpportunities();
    }
}

function deleteOpportunity(id) {
    if (confirm('Are you sure you want to delete this opportunity? This action cannot be undone.')) {
        showNotification(`Opportunity ${id} deleted`, 'success');
        refreshOpportunities();
    }
}

function updateOpportunity() {
    showNotification('Opportunity updated successfully!', 'success');
    closeEditOpportunityModal();
    refreshOpportunities();
}

// Utility Functions
function refreshOpportunities() {
    const refreshBtn = document.querySelector('.card-actions .btn-secondary');
    if (refreshBtn) {
        const originalText = refreshBtn.innerHTML;
        refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;

        setTimeout(() => {
            // In real implementation, this would reload data from API
            const opportunitiesList = document.getElementById('opportunitiesList');
            if (opportunitiesList) {
                opportunitiesList.innerHTML = getOpportunitiesListHTML();
            }
            showNotification('Opportunities refreshed', 'success');
            refreshBtn.innerHTML = originalText;
            refreshBtn.disabled = false;
        }, 1500);
    }
}

function exportOpportunityData() {
    const exportBtn = document.querySelector('.page-actions .btn-secondary');
    if (exportBtn) {
        const originalText = exportBtn.innerHTML;
        exportBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Exporting...';
        exportBtn.disabled = true;

        setTimeout(() => {
            try {
                const opportunityData = generateOpportunityData();
                downloadOpportunityReport(opportunityData, 'opportunity-data');
                showNotification('Opportunity data exported successfully!', 'success');
            } catch (error) {
                console.error('Export error:', error);
                showNotification('Failed to export data. Please try again.', 'error');
            } finally {
                exportBtn.innerHTML = originalText;
                exportBtn.disabled = false;
            }
        }, 2000);
    }
}

function generateOpportunityData() {
    return {
        reportTitle: 'Opportunity Management Data',
        generatedOn: new Date().toLocaleString(),
        opportunities: [
            {
                id: 1,
                title: 'Software Developer Intern',
                company: 'TechCorp Solutions',
                type: 'Internship',
                location: 'Bangalore, India',
                salary: '3-5 LPA',
                deadline: '2024-02-15',
                status: 'Active',
                applications: 45,
                departments: 'Computer Science, Electronics',
                priority: 'High'
            },
            {
                id: 2,
                title: 'Data Analyst',
                company: 'DataTech Inc',
                type: 'Placement',
                location: 'Mumbai, India',
                salary: '6-10 LPA',
                deadline: '2024-02-20',
                status: 'Pending',
                applications: 38,
                departments: 'Computer Science, Electronics',
                priority: 'Normal'
            }
        ],
        summary: {
            totalOpportunities: 342,
            activeOpportunities: 289,
            pendingOpportunities: 28,
            closedOpportunities: 25,
            totalApplications: 15420,
            partnerCompanies: 67
        }
    };
}

function downloadOpportunityReport(data, filename) {
    let csv = `"${data.reportTitle}"\n`;
    csv += `"Generated: ${data.generatedOn}"\n\n`;
    
    // Summary Section
    csv += '"SUMMARY STATISTICS"\n';
    csv += `"Total Opportunities","${data.summary.totalOpportunities}"\n`;
    csv += `"Active Opportunities","${data.summary.activeOpportunities}"\n`;
    csv += `"Pending Opportunities","${data.summary.pendingOpportunities}"\n`;
    csv += `"Closed Opportunities","${data.summary.closedOpportunities}"\n`;
    csv += `"Total Applications","${data.summary.totalApplications}"\n`;
    csv += `"Partner Companies","${data.summary.partnerCompanies}"\n\n`;
    
    // Opportunity Details
    csv += '"OPPORTUNITY DETAILS"\n';
    csv += '"ID","Title","Company","Type","Location","Salary","Deadline","Status","Applications","Departments","Priority"\n';
    data.opportunities.forEach(opp => {
        csv += `"${opp.id}","${opp.title}","${opp.company}","${opp.type}","${opp.location}","${opp.salary}","${opp.deadline}","${opp.status}","${opp.applications}","${opp.departments}","${opp.priority}"\n`;
    });
    
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `${filename}-${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Utility function for date formatting
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Event listeners for modal interactions
document.addEventListener('DOMContentLoaded', function() {
    // Close modals on outside click
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-overlay')) {
            e.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    // Close modals on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            const modals = document.querySelectorAll('.modal-overlay');
            modals.forEach(modal => {
                if (modal.style.display === 'flex') {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        }
    });
});
