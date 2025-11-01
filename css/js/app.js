
let isAdmin = false;
let reports = [
    {
        id: 1,
        location: 'Main Street & 5th Avenue',
        description: 'Manhole cover missing, dangerous for traffic',
        severity: 'high',
        status: 'pending',
        date: '2025-10-28',
        latitude: '19.0760',
        longitude: '72.8777',
        reporter: 'John Doe'
    },
    {
        id: 2,
        location: 'Park Road near Bus Stop',
        description: 'Manhole cover damaged and loose',
        severity: 'medium',
        status: 'in-progress',
        date: '2025-10-29',
        latitude: '19.0896',
        longitude: '72.8656',
        reporter: 'Jane Smith'
    },
    {
        id: 3,
        location: 'City Center Plaza',
        description: 'Manhole overflowing during rain',
        severity: 'low',
        status: 'resolved',
        date: '2025-10-25',
        latitude: '19.0825',
        longitude: '72.8811',
        reporter: 'Mike Johnson'
    }
];

// ==========================================
// DOM Elements
// ==========================================
let authBtn, reportBtn, submitBtn, cancelBtn, loginBtn, closeModal;
let statsSection, reportBtnSection, reportForm, loginModal;
let location, description, severity, latitude, longitude, imageUpload, fileUploadArea;
let username, password;
let reportsList, reportsTitle;
let totalReports, pendingReports, progressReports, resolvedReports;

// ==========================================
// Initialize DOM Elements
// ==========================================
function initializeElements() {
    // Buttons
    authBtn = document.getElementById('authBtn');
    reportBtn = document.getElementById('reportBtn');
    submitBtn = document.getElementById('submitBtn');
    cancelBtn = document.getElementById('cancelBtn');
    loginBtn = document.getElementById('loginBtn');
    closeModal = document.getElementById('closeModal');
    
    // Sections
    statsSection = document.getElementById('statsSection');
    reportBtnSection = document.getElementById('reportBtnSection');
    reportForm = document.getElementById('reportForm');
    loginModal = document.getElementById('loginModal');
    
    // Form Inputs
    location = document.getElementById('location');
    description = document.getElementById('description');
    severity = document.getElementById('severity');
    latitude = document.getElementById('latitude');
    longitude = document.getElementById('longitude');
    imageUpload = document.getElementById('imageUpload');
    fileUploadArea = document.getElementById('fileUploadArea');
    
    // Login Inputs
    username = document.getElementById('username');
    password = document.getElementById('password');
    
    // Display Elements
    reportsList = document.getElementById('reportsList');
    reportsTitle = document.getElementById('reportsTitle');
    totalReports = document.getElementById('totalReports');
    pendingReports = document.getElementById('pendingReports');
    progressReports = document.getElementById('progressReports');
    resolvedReports = document.getElementById('resolvedReports');
}

// ==========================================
// Event Listeners Setup
// ==========================================
function setupEventListeners() {
    // Button Events
    authBtn.addEventListener('click', toggleAuth);
    reportBtn.addEventListener('click', toggleReportForm);
    submitBtn.addEventListener('click', submitReport);
    cancelBtn.addEventListener('click', toggleReportForm);
    loginBtn.addEventListener('click', login);
    closeModal.addEventListener('click', closeLogin);
    
    // File Upload
    fileUploadArea.addEventListener('click', () => {
        imageUpload.click();
    });
    
    // Enter key for login
    password.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') login();
    });
    
    username.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') password.focus();
    });
    
    // Close modal on outside click
    window.addEventListener('click', (event) => {
        if (event.target === loginModal) {
            closeLogin();
        }
    });
    
    // ESC key to close modal
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && loginModal.classList.contains('active')) {
            closeLogin();
        }
    });
}

// ==========================================
// Authentication Functions
// ==========================================

function toggleAuth() {
    if (isAdmin) {
        logout();
    } else {
        openLoginModal();
    }
}

function openLoginModal() {
    loginModal.classList.add('active');
    setTimeout(() => username.focus(), 100);
}

function closeLogin() {
    loginModal.classList.remove('active');
    username.value = '';
    password.value = '';
}

function login() {
    const user = username.value.trim();
    const pass = password.value;

    if (!user || !pass) {
        alert('⚠️ Please enter both username and password');
        return;
    }

    // Demo authentication - Replace with actual API call
    if (user === 'admin' && pass === 'admin123') {
        isAdmin = true;
        
        // Update UI for admin mode
        loginModal.classList.remove('active');
        authBtn.textContent = '🚪 Logout';
        statsSection.classList.remove('hidden');
        reportBtnSection.classList.add('hidden');
        reportsTitle.textContent = 'All Reports';
        
        // Clear login fields
        username.value = '';
        password.value = '';
        
        // Update dashboard
        updateStats();
        renderReports();
        
        alert('✅ Login successful! Welcome, Admin.');
    } else {
        alert('❌ Invalid credentials.\nDemo: admin / admin123');
    }

    // API Integration Example:
    /*
    fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: user, password: pass })
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            isAdmin = true;
            localStorage.setItem('token', data.token);
            // Update UI...
        }
    })
    .catch(error => console.error('Login error:', error));
    */
}

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        isAdmin = false;
        
        // Update UI for public mode
        authBtn.textContent = '👤 Admin Login';
        statsSection.classList.add('hidden');
        reportBtnSection.classList.remove('hidden');
        reportForm.classList.add('hidden');
        reportsTitle.textContent = 'Recent Reports';
        
        renderReports();
    }
}

// ==========================================
// Report Form Functions
// ==========================================

function toggleReportForm() {
    reportForm.classList.toggle('hidden');
    
    if (!reportForm.classList.contains('hidden')) {
        setTimeout(() => {
            window.scrollTo({ 
                top: reportForm.offsetTop - 100, 
                behavior: 'smooth' 
            });
        }, 100);
    }
}

function submitReport() {
    const loc = location.value.trim();
    const desc = description.value.trim();
    const sev = severity.value;
    const lat = latitude.value.trim();
    const lng = longitude.value.trim();
    const img = imageUpload.files[0];

    // Validation
    if (!loc || !desc) {
        alert('⚠️ Please fill in Location and Description (required fields)');
        return;
    }

    // Create new report
    const newReport = {
        id: reports.length + 1,
        location: loc,
        description: desc,
        severity: sev,
        status: 'pending',
        date: new Date().toISOString().split('T')[0],
        latitude: lat || '',
        longitude: lng || '',
        reporter: 'Anonymous',
        image: img ? img.name : null
    };

    // Add to reports
    reports.unshift(newReport);
    
    // Clear form
    clearReportForm();
    
    // Hide form
    toggleReportForm();
    
    // Update UI
    renderReports();
    updateStats();
    
    // Success message
    alert('✅ Report submitted successfully!\nThank you for helping make our city safer.');

    // Scroll to reports
    setTimeout(() => {
        const container = document.querySelector('.reports-container');
        window.scrollTo({ 
            top: container.offsetTop - 100, 
            behavior: 'smooth' 
        });
    }, 100);

    // API Integration Example:
    /*
    const formData = new FormData();
    formData.append('location', loc);
    formData.append('description', desc);
    formData.append('severity', sev);
    if (lat) formData.append('latitude', lat);
    if (lng) formData.append('longitude', lng);
    if (img) formData.append('image', img);

    fetch('/api/reports', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        reports.unshift(data);
        renderReports();
        updateStats();
    })
    .catch(error => console.error('Error:', error));
    */
}

function clearReportForm() {
    location.value = '';
    description.value = '';
    latitude.value = '';
    longitude.value = '';
    severity.value = 'medium';
    imageUpload.value = '';
}

// ==========================================
// Admin Functions
// ==========================================

function updateReportStatus(id, newStatus) {
    const report = reports.find(r => r.id === id);
    
    if (report) {
        report.status = newStatus;
        renderReports();
        updateStats();
    }

    // API Integration Example:
    /*
    fetch(`/api/reports/${id}`, {
        method: 'PATCH',
        headers: { 
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ status: newStatus })
    })
    .then(response => response.json())
    .then(data => {
        renderReports();
        updateStats();
    })
    .catch(error => console.error('Error:', error));
    */
}

function deleteReport(id) {
    if (confirm('⚠️ Are you sure you want to delete this report?\nThis action cannot be undone.')) {
        reports = reports.filter(r => r.id !== id);
        renderReports();
        updateStats();
    }

    // API Integration Example:
    /*
    fetch(`/api/reports/${id}`, {
        method: 'DELETE',
        headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
    })
    .then(response => response.json())
    .then(data => {
        reports = reports.filter(r => r.id !== id);
        renderReports();
        updateStats();
    })
    .catch(error => console.error('Error:', error));
    */
}

// ==========================================
// Stats Functions
// ==========================================

function updateStats() {
    const total = reports.length;
    const pending = reports.filter(r => r.status === 'pending').length;
    const inProgress = reports.filter(r => r.status === 'in-progress').length;
    const resolved = reports.filter(r => r.status === 'resolved').length;

    totalReports.textContent = total;
    pendingReports.textContent = pending;
    progressReports.textContent = inProgress;
    resolvedReports.textContent = resolved;
}

// ==========================================
// Render Functions
// ==========================================

function renderReports() {
    if (reports.length === 0) {
        reportsList.innerHTML = `
            <div style="padding: 60px 40px; text-align: center; color: #6b7280;">
                <div style="font-size: 48px; margin-bottom: 16px;">📋</div>
                <h3 style="font-size: 20px; font-weight: 600; margin-bottom: 8px;">No reports available</h3>
                <p style="font-size: 14px;">Be the first to report a manhole issue!</p>
            </div>
        `;
        return;
    }

    reportsList.innerHTML = reports.map(report => `
        <div class="report-item">
            <h3 class="report-title">${escapeHtml(report.location)}</h3>
            <div class="badges">
                <span class="badge badge-${report.severity}">
                    ${getSeverityIcon(report.severity)} ${report.severity.toUpperCase()}
                </span>
                <span class="badge badge-${report.status === 'in-progress' ? 'progress' : report.status}">
                    ${getStatusIcon(report.status)} ${report.status.replace('-', ' ').toUpperCase()}
                </span>
            </div>
            <p class="report-description">${escapeHtml(report.description)}</p>
            <div class="report-meta">
                <span>📍 ${report.latitude && report.longitude ? `${report.latitude}, ${report.longitude}` : 'No coordinates'}</span>
                <span>📅 ${formatDate(report.date)}</span>
                <span>👤 ${escapeHtml(report.reporter)}</span>
            </div>
            ${isAdmin ? `
                <div class="admin-controls">
                    <select onchange="updateReportStatus(${report.id}, this.value)">
                        <option value="pending" ${report.status === 'pending' ? 'selected' : ''}>Pending</option>
                        <option value="in-progress" ${report.status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                        <option value="resolved" ${report.status === 'resolved' ? 'selected' : ''}>Resolved</option>
                    </select>
                    <button class="btn btn-danger" onclick="deleteReport(${report.id})">🗑️ Delete</button>
                </div>
            ` : ''}
        </div>
    `).join('');
}

// ==========================================
// Helper Functions
// ==========================================

function getSeverityIcon(severity) {
    const icons = {
        'high': '🔴',
        'medium': '🟡',
        'low': '🟢'
    };
    return icons[severity] || '⚪';
}

function getStatusIcon(status) {
    const icons = {
        'pending': '⏳',
        'in-progress': '🔄',
        'resolved': '✅'
    };
    return icons[status] || '❓';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==========================================
// Initialize Application
// ==========================================

document.addEventListener('DOMContentLoaded', function() {
    console.log('%c 🗺️ Manhole Reporting System ', 'background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; font-size: 16px; padding: 10px; border-radius: 5px;');
    console.log('📝 Version: 1.0.0');
    console.log('🔐 Demo Login: admin / admin123');
    console.log('💡 Ready for backend integration!');
    
    // Initialize DOM elements
    initializeElements();
    
    // Setup event listeners
    setupEventListeners();
    
    // Initial render
    renderReports();
    updateStats();

    // API Integration Example - Fetch reports:
    /*
    fetch('/api/reports')
        .then(response => response.json())
        .then(data => {
            reports = data;
            renderReports();
            updateStats();
        })
        .catch(error => {
            console.error('Error fetching reports:', error);
            renderReports();
            updateStats();
        });
    */
});

// ==========================================
// Make functions globally accessible
// ==========================================
window.updateReportStatus = updateReportStatus;
window.deleteReport = deleteReport;