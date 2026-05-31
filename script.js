// Initialize data storage
let currentUser = null;
let currentRole = 'student';
let projects = [];
let archiveProjects = [
    {
        id: 'arch-1',
        title: 'Smart Home Automation System',
        category: 'IoT',
        description: 'Complete IoT solution for home automation with voice control and mobile app integration.',
        team: ['Rahul Sharma', 'Priya Patel', 'Amit Kumar'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-04-15',
        batch: '2024-2025',
        github: 'https://github.com/example/smart-home-iot',
        demo: 'https://smart-home-demo.netlify.app',
        resources: ['https://drive.google.com/documentation', 'https://youtube.com/demo-video']
    },
    {
        id: 'arch-2',
        title: 'Disease Prediction using Deep Learning',
        category: 'Machine Learning',
        description: 'AI model for early disease prediction based on patient symptoms and medical history.',
        team: ['Sneha Reddy', 'Vikram Singh'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-03-20',
        batch: '2024-2025',
        github: 'https://github.com/example/disease-prediction-ml',
        resources: ['https://drive.google.com/research-paper', 'https://colab.research.google.com/notebook']
    },
    {
        id: 'arch-3',
        title: 'E-Commerce Platform with Real-time Analytics',
        category: 'Web Development',
        description: 'Full-stack e-commerce solution with advanced analytics dashboard and payment integration.',
        team: ['Arjun Mehta', 'Kavya Nair', 'Rohit Verma'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-05-10',
        batch: '2024-2025',
        github: 'https://github.com/example/ecommerce-platform',
        demo: 'https://ecommerce-demo.vercel.app',
        resources: ['https://drive.google.com/presentation', 'https://figma.com/design-file']
    },
    {
        id: 'arch-4',
        title: 'Agricultural Monitoring IoT System',
        category: 'IoT',
        description: 'Sensor-based system for monitoring soil moisture, temperature, and crop health.',
        team: ['Pooja Gupta', 'Sanjay Kumar'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-04-25',
        batch: '2024-2025',
        github: 'https://github.com/example/agri-monitoring',
        resources: ['https://drive.google.com/hardware-specs', 'https://youtube.com/working-demo']
    },
    {
        id: 'arch-5',
        title: 'Real-time Stock Price Prediction using LSTM',
        category: 'Machine Learning',
        description: 'Deep learning model for predicting stock market trends using historical data and sentiment analysis.',
        team: ['Neha Desai', 'Karan Joshi'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-03-28',
        batch: '2024-2025',
        github: 'https://github.com/example/stock-prediction-lstm',
        resources: ['https://drive.google.com/dataset', 'https://kaggle.com/notebook']
    },
    {
        id: 'arch-6',
        title: 'Social Media Dashboard with Analytics',
        category: 'Web Development',
        description: 'Multi-platform social media management tool with engagement metrics and post scheduling.',
        team: ['Riya Shah', 'Aditya Kapoor', 'Tanvi Rao'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-05-18',
        batch: '2024-2025',
        github: 'https://github.com/example/social-dashboard',
        demo: 'https://social-dashboard-demo.herokuapp.com',
        resources: ['https://drive.google.com/api-docs', 'https://postman.com/api-collection']
    },
    {
        id: 'arch-7',
        title: 'Blockchain-based Voting System',
        category: 'Blockchain',
        description: 'Secure and transparent voting system using blockchain technology with tamper-proof records.',
        team: ['Akash Verma', 'Divya Sharma'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-04-05',
        batch: '2024-2025',
        github: 'https://github.com/example/blockchain-voting',
        demo: 'https://voting-blockchain.netlify.app',
        resources: ['https://drive.google.com/whitepaper']
    },
    {
        id: 'arch-8',
        title: 'Network Intrusion Detection System',
        category: 'Cyber Security',
        description: 'AI-powered system for detecting and preventing network security threats in real-time.',
        team: ['Harsh Patel', 'Anjali Reddy'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-03-15',
        batch: '2024-2025',
        github: 'https://github.com/example/intrusion-detection',
        resources: ['https://drive.google.com/security-analysis', 'https://youtube.com/demo']
    },
    {
        id: 'arch-9',
        title: 'AR Shopping Experience Mobile App',
        category: 'AR/VR',
        description: 'Augmented reality mobile app for virtual try-on and immersive shopping experience.',
        team: ['Manish Kumar', 'Shruti Nair', 'Varun Mehta'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-05-01',
        batch: '2024-2025',
        github: 'https://github.com/example/ar-shopping',
        resources: ['https://drive.google.com/demo-video', 'https://youtube.com/app-showcase']
    },
    {
        id: 'arch-10',
        title: 'Customer Sentiment Analysis Dashboard',
        category: 'Data Science',
        description: 'Real-time sentiment analysis of customer reviews using NLP and visualization dashboard.',
        team: ['Priyanka Singh', 'Rajat Agarwal'],
        status: 'approved',
        submittedBy: 'Previous Batch',
        submittedDate: '2025-04-20',
        batch: '2024-2025',
        github: 'https://github.com/example/sentiment-analysis',
        demo: 'https://sentiment-dashboard.vercel.app',
        resources: ['https://drive.google.com/dataset', 'https://colab.research.google.com/analysis']
    }
];

// Login handling
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const selectedRole = document.querySelector('.role-option.active').dataset.role;
    
    currentUser = {
        name: fullName,
        email: email,
        role: selectedRole,
        avatar: fullName.charAt(0).toUpperCase()
    };
    
    currentRole = selectedRole;
    
    // Hide login page
    document.getElementById('loginPage').style.display = 'none';
    
    // Show appropriate dashboard
    if (selectedRole === 'student') {
        document.getElementById('studentDashboard').classList.add('active');
        document.getElementById('studentName').textContent = fullName;
        document.getElementById('studentAvatar').textContent = currentUser.avatar;
        renderStudentProjects();
        renderArchiveProjects();
        updateStudentStats();
    } else {
        document.getElementById('facultyDashboard').classList.add('active');
        document.getElementById('facultyName').textContent = fullName;
        document.getElementById('facultyAvatar').textContent = currentUser.avatar;
        renderFacultyProjects();
        renderFacultyArchiveProjects();
        updateFacultyStats();
        updateArchiveStats();
    }
});

// Role selection
document.querySelectorAll('.role-option').forEach(option => {
    option.addEventListener('click', function() {
        document.querySelectorAll('.role-option').forEach(opt => opt.classList.remove('active'));
        this.classList.add('active');
    });
});

// Upload project modal
function openUploadModal() {
    document.getElementById('uploadModal').classList.add('active');
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Upload form handling
document.getElementById('uploadForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const filesInput = document.getElementById('projectFiles');
    const fileNames = filesInput.files.length > 0 
        ? Array.from(filesInput.files).map(f => f.name) 
        : [];
    
    const resourceText = document.getElementById('projectResources').value;
    const resourceLinks = resourceText 
        ? resourceText.split('\n').map(link => link.trim()).filter(link => link) 
        : [];
    
    const newProject = {
        id: 'proj-' + Date.now(),
        title: document.getElementById('projectTitle').value,
        category: document.getElementById('projectCategory').value,
        description: document.getElementById('projectDescription').value,
        team: document.getElementById('projectTeam').value.split(',').map(name => name.trim()),
        github: document.getElementById('projectGithub').value || null,
        demo: document.getElementById('projectDemo').value || null,
        files: fileNames,
        resources: resourceLinks,
        status: 'pending',
        submittedBy: currentUser.name,
        submittedDate: new Date().toISOString().split('T')[0]
    };
    
    projects.push(newProject);
    
    // Reset form and close modal
    document.getElementById('uploadForm').reset();
    closeModal('uploadModal');
    
    // Refresh display
    if (currentRole === 'student') {
        renderStudentProjects();
        updateStudentStats();
    }
    
    alert('Project uploaded successfully!');
});

// Render student projects with dynamic categories
function renderStudentProjects() {
    const container = document.getElementById('studentCategoriesContainer');
    const userProjects = projects.filter(p => p.submittedBy === currentUser.name);
    
    if (userProjects.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📁</div>
                <div class="empty-state-text">No projects uploaded yet</div>
            </div>
        `;
        return;
    }
    
    // Group projects by category
    const groupedProjects = {};
    userProjects.forEach(project => {
        const category = project.category;
        if (!groupedProjects[category]) {
            groupedProjects[category] = [];
        }
        groupedProjects[category].push(project);
    });
    
    // Render each category group
    let html = '';
    Object.keys(groupedProjects).sort().forEach(category => {
        const categoryProjects = groupedProjects[category];
        html += `
            <div class="category-group" id="student-cat-${category.replace(/\s+/g, '-')}">
                <div class="category-group-header" onclick="toggleCategoryGroup('student-cat-${category.replace(/\s+/g, '-')}')">
                    <div class="category-group-title">
                        <span class="category-group-name">${category}</span>
                        <span class="category-count">${categoryProjects.length} Project${categoryProjects.length > 1 ? 's' : ''}</span>
                    </div>
                    <span class="category-toggle">▼</span>
                </div>
                <div class="category-group-content">
                    ${categoryProjects.map(project => `
                        <div class="project-card" data-category="${project.category}" data-status="${project.status}">
                            <div class="project-header">
                                <span class="project-category">${project.category}</span>
                                <span class="project-status status-${project.status}">${project.status}</span>
                            </div>
                            <h3 class="project-title">${project.title}</h3>
                            <div class="project-meta">
                                <span>👥 ${project.team.length} members</span>
                                <span>📅 ${project.submittedDate}</span>
                            </div>
                            <p class="project-description">${project.description}</p>
                            <div class="project-actions">
                                <button class="btn-sm btn-view" onclick="viewProject('${project.id}')">View</button>
                                ${project.status === 'pending' ? `
                                    <button class="btn-sm btn-edit" onclick="editProject('${project.id}')">Edit</button>
                                    <button class="btn-sm btn-delete" onclick="deleteProject('${project.id}')">Delete</button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Toggle category group collapse/expand
function toggleCategoryGroup(groupId) {
    const group = document.getElementById(groupId);
    if (group) {
        group.classList.toggle('collapsed');
    }
}

// Render archive projects with dynamic categories
function renderArchiveProjects() {
    const container = document.getElementById('archiveCategoriesContainer');
    
    // Group archive projects by category
    const groupedProjects = {};
    archiveProjects.forEach(project => {
        const category = project.category;
        if (!groupedProjects[category]) {
            groupedProjects[category] = [];
        }
        groupedProjects[category].push(project);
    });
    
    // Render each category group
    let html = '';
    Object.keys(groupedProjects).sort().forEach(category => {
        const categoryProjects = groupedProjects[category];
        html += `
            <div class="category-group" id="archive-cat-${category.replace(/\s+/g, '-')}">
                <div class="category-group-header" onclick="toggleCategoryGroup('archive-cat-${category.replace(/\s+/g, '-')}')">
                    <div class="category-group-title">
                        <span class="category-group-name">${category}</span>
                        <span class="category-count">${categoryProjects.length} Project${categoryProjects.length > 1 ? 's' : ''}</span>
                    </div>
                    <span class="category-toggle">▼</span>
                </div>
                <div class="category-group-content">
                    ${categoryProjects.map(project => `
                        <div class="project-card" data-category="${project.category}">
                            <div class="project-header">
                                <span class="project-category">${project.category}</span>
                                <span class="badge badge-archive">${project.batch}</span>
                            </div>
                            <h3 class="project-title">${project.title}</h3>
                            <div class="project-meta">
                                <span>👥 ${project.team.length} members</span>
                                <span>📅 ${project.submittedDate}</span>
                            </div>
                            <p class="project-description">${project.description}</p>
                            <div class="project-actions">
                                <button class="btn-sm btn-view" onclick="viewArchiveProject('${project.id}')">View Details</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Render faculty archive projects with dynamic categories
function renderFacultyArchiveProjects() {
    const container = document.getElementById('facultyArchiveCategoriesContainer');
    
    // Group archive projects by category
    const groupedProjects = {};
    archiveProjects.forEach(project => {
        const category = project.category;
        if (!groupedProjects[category]) {
            groupedProjects[category] = [];
        }
        groupedProjects[category].push(project);
    });
    
    // Render each category group
    let html = '';
    Object.keys(groupedProjects).sort().forEach(category => {
        const categoryProjects = groupedProjects[category];
        html += `
            <div class="category-group" id="faculty-archive-cat-${category.replace(/\s+/g, '-')}">
                <div class="category-group-header" onclick="toggleCategoryGroup('faculty-archive-cat-${category.replace(/\s+/g, '-')}')">
                    <div class="category-group-title">
                        <span class="category-group-name">${category}</span>
                        <span class="category-count">${categoryProjects.length} Project${categoryProjects.length > 1 ? 's' : ''}</span>
                    </div>
                    <span class="category-toggle">▼</span>
                </div>
                <div class="category-group-content">
                    ${categoryProjects.map(project => `
                        <div class="project-card" data-category="${project.category}">
                            <div class="project-header">
                                <span class="project-category">${project.category}</span>
                                <span class="badge badge-archive">${project.batch}</span>
                            </div>
                            <h3 class="project-title">${project.title}</h3>
                            <div class="project-meta">
                                <span>👥 ${project.team.length} members</span>
                                <span>📅 ${project.submittedDate}</span>
                            </div>
                            <p class="project-description">${project.description}</p>
                            <div class="project-actions">
                                <button class="btn-sm btn-view" onclick="viewArchiveProject('${project.id}')">View Project</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Current faculty filter
let currentFacultyFilter = 'all';

// Render faculty projects with dynamic categories
function renderFacultyProjects() {
    const container = document.getElementById('facultyCategoriesContainer');
    
    if (projects.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📋</div>
                <div class="empty-state-text">No project submissions yet</div>
            </div>
        `;
        return;
    }
    
    // Filter projects based on status
    let filteredProjects = projects;
    if (currentFacultyFilter !== 'all') {
        filteredProjects = projects.filter(p => p.status === currentFacultyFilter);
    }
    
    if (filteredProjects.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <div class="empty-state-text">No ${currentFacultyFilter} projects found</div>
            </div>
        `;
        return;
    }
    
    // Group projects by category
    const groupedProjects = {};
    filteredProjects.forEach(project => {
        const category = project.category;
        if (!groupedProjects[category]) {
            groupedProjects[category] = [];
        }
        groupedProjects[category].push(project);
    });
    
    // Render each category group
    let html = '';
    Object.keys(groupedProjects).sort().forEach(category => {
        const categoryProjects = groupedProjects[category];
        html += `
            <div class="category-group" id="faculty-cat-${category.replace(/\s+/g, '-')}">
                <div class="category-group-header" onclick="toggleCategoryGroup('faculty-cat-${category.replace(/\s+/g, '-')}')">
                    <div class="category-group-title">
                        <span class="category-group-name">${category}</span>
                        <span class="category-count">${categoryProjects.length} Project${categoryProjects.length > 1 ? 's' : ''}</span>
                    </div>
                    <span class="category-toggle">▼</span>
                </div>
                <div class="category-group-content">
                    ${categoryProjects.map(project => `
                        <div class="project-card" data-category="${project.category}" data-status="${project.status}">
                            <div class="project-header">
                                <span class="project-category">${project.category}</span>
                                <span class="project-status status-${project.status}">${project.status}</span>
                            </div>
                            <h3 class="project-title">${project.title}</h3>
                            <div class="project-meta">
                                <span>👤 ${project.submittedBy}</span>
                                <span>📅 ${project.submittedDate}</span>
                            </div>
                            <p class="project-description">${project.description}</p>
                            <div class="project-actions">
                                <button class="btn-sm btn-view" onclick="viewProject('${project.id}')">View</button>
                                ${project.status === 'pending' ? `
                                    <button class="btn-sm btn-approve" onclick="approveProject('${project.id}')">Approve</button>
                                    <button class="btn-sm btn-reject" onclick="rejectProject('${project.id}')">Reject</button>
                                ` : ''}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// Filter faculty projects by status
function filterFacultyProjects(status) {
    // Update active tab
    document.querySelectorAll('.projects-tabs .tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    currentFacultyFilter = status;
    renderFacultyProjects();
}

// Filter projects
function filterProjects(filter, context) {
    // Update active tab
    event.target.parentElement.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    let cards;
    if (context === 'archive') {
        cards = document.getElementById('archiveProjectsGrid').querySelectorAll('.project-card');
    } else if (context === 'student') {
        cards = document.getElementById('studentProjectsGrid').querySelectorAll('.project-card');
    } else {
        cards = document.getElementById('facultyProjectsGrid').querySelectorAll('.project-card');
    }
    
    cards.forEach(card => {
        const category = card.dataset.category;
        const status = card.dataset.status;
        
        if (filter === 'all') {
            card.style.display = 'block';
        } else if (['pending', 'approved', 'rejected'].includes(filter)) {
            card.style.display = status === filter ? 'block' : 'none';
        } else {
            card.style.display = category === filter ? 'block' : 'none';
        }
    });
}

// View project with full details and resources
function viewProject(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    
    const modal = document.getElementById('viewModal');
    document.getElementById('viewModalTitle').textContent = project.title;
    
    // Build resource links HTML
    let resourceLinksHtml = '';
    
    if (project.github) {
        resourceLinksHtml += `
            <a href="${project.github}" target="_blank" class="resource-link">
                <span class="resource-link-icon">🔗</span>
                <span>GitHub Repository</span>
            </a>
        `;
    }
    
    if (project.demo) {
        resourceLinksHtml += `
            <a href="${project.demo}" target="_blank" class="resource-link">
                <span class="resource-link-icon">🌐</span>
                <span>Live Demo</span>
            </a>
        `;
    }
    
    if (project.resources && project.resources.length > 0) {
        project.resources.forEach((link, index) => {
            const icon = link.includes('drive.google') ? '📁' : 
                        link.includes('youtube') || link.includes('youtu.be') ? '🎥' :
                        link.includes('colab') ? '📊' :
                        link.includes('figma') ? '🎨' :
                        link.includes('kaggle') ? '📈' : '🔗';
            
            resourceLinksHtml += `
                <a href="${link}" target="_blank" class="resource-link">
                    <span class="resource-link-icon">${icon}</span>
                    <span>Resource ${index + 1}</span>
                </a>
            `;
        });
    }
    
    // Build files HTML
    let filesHtml = '';
    if (project.files && project.files.length > 0) {
        filesHtml = '<div class="file-preview">';
        project.files.forEach(fileName => {
            const fileIcon = fileName.endsWith('.pdf') ? '📄' :
                           fileName.endsWith('.zip') ? '📦' :
                           fileName.endsWith('.doc') || fileName.endsWith('.docx') ? '📝' :
                           fileName.endsWith('.ppt') || fileName.endsWith('.pptx') ? '📊' : '📎';
            
            filesHtml += `
                <div class="file-item">
                    <div class="file-item-icon">${fileIcon}</div>
                    <div>${fileName}</div>
                </div>
            `;
        });
        filesHtml += '</div>';
    }
    
    document.getElementById('viewModalContent').innerHTML = `
        <div class="view-mode-tabs">
            <button class="view-mode-tab active" onclick="switchViewMode('details')">📋 Details</button>
            <button class="view-mode-tab" onclick="switchViewMode('project')">🚀 View Project</button>
        </div>
        
        <div id="viewDetails" class="view-content active">
            <div class="form-group">
                <label>Category</label>
                <div class="project-category" style="display: inline-block;">${project.category}</div>
            </div>
            <div class="form-group">
                <label>Status</label>
                <div class="project-status status-${project.status}" style="display: inline-block;">${project.status}</div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <p style="color: var(--text-primary);">${project.description}</p>
            </div>
            <div class="form-group">
                <label>Team Members</label>
                <p style="color: var(--text-primary);">${project.team.join(', ')}</p>
            </div>
            <div class="form-group">
                <label>Submitted By</label>
                <p style="color: var(--text-primary);">${project.submittedBy}</p>
            </div>
            <div class="form-group">
                <label>Submitted Date</label>
                <p style="color: var(--text-primary);">${project.submittedDate}</p>
            </div>
            ${project.files && project.files.length > 0 ? `
                <div class="form-group">
                    <label>Attached Files</label>
                    ${filesHtml}
                </div>
            ` : ''}
        </div>
        
        <div id="viewProject" class="view-content">
            <div class="project-viewer">
                ${resourceLinksHtml ? `
                    <div class="viewer-section">
                        <h4>🔗 Project Resources</h4>
                        <div class="resource-links">
                            ${resourceLinksHtml}
                        </div>
                    </div>
                ` : `
                    <div class="no-resources-message">
                        ℹ️ No external resources available for this project
                    </div>
                `}
                
                ${project.github || project.demo ? `
                    <div class="viewer-section" style="margin-top: 24px;">
                        <h4>👁️ Project Preview</h4>
                        <div class="project-iframe-container">
                            <iframe 
                                class="project-iframe" 
                                src="${project.demo || project.github}"
                                title="Project Preview"
                                allowfullscreen>
                            </iframe>
                        </div>
                        <p style="font-size: 12px; color: var(--text-secondary); margin-top: 8px;">
                            💡 Click the links above to open in a new tab for better viewing
                        </p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Switch between view modes in modal
function switchViewMode(mode) {
    // Update tabs
    document.querySelectorAll('.view-mode-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update content
    document.querySelectorAll('.view-content').forEach(content => {
        content.classList.remove('active');
    });
    
    if (mode === 'details') {
        document.getElementById('viewDetails').classList.add('active');
    } else {
        document.getElementById('viewProject').classList.add('active');
    }
}

// View archive project with full resources
function viewArchiveProject(id) {
    const project = archiveProjects.find(p => p.id === id);
    if (!project) return;
    
    const modal = document.getElementById('viewModal');
    document.getElementById('viewModalTitle').textContent = project.title;
    
    // Build resource links HTML
    let resourceLinksHtml = '';
    
    if (project.github) {
        resourceLinksHtml += `
            <a href="${project.github}" target="_blank" class="resource-link">
                <span class="resource-link-icon">🔗</span>
                <span>GitHub Repository</span>
            </a>
        `;
    }
    
    if (project.demo) {
        resourceLinksHtml += `
            <a href="${project.demo}" target="_blank" class="resource-link">
                <span class="resource-link-icon">🌐</span>
                <span>Live Demo</span>
            </a>
        `;
    }
    
    if (project.resources && project.resources.length > 0) {
        project.resources.forEach((link, index) => {
            const icon = link.includes('drive.google') ? '📁' : 
                        link.includes('youtube') || link.includes('youtu.be') ? '🎥' :
                        link.includes('colab') ? '📊' :
                        link.includes('figma') ? '🎨' :
                        link.includes('kaggle') ? '📈' : '🔗';
            
            resourceLinksHtml += `
                <a href="${link}" target="_blank" class="resource-link">
                    <span class="resource-link-icon">${icon}</span>
                    <span>Resource ${index + 1}</span>
                </a>
            `;
        });
    }
    
    document.getElementById('viewModalContent').innerHTML = `
        <div class="view-mode-tabs">
            <button class="view-mode-tab active" onclick="switchViewMode('details')">📋 Details</button>
            <button class="view-mode-tab" onclick="switchViewMode('project')">🚀 View Project</button>
        </div>
        
        <div id="viewDetails" class="view-content active">
            <div class="form-group">
                <label>Category</label>
                <div class="project-category" style="display: inline-block;">${project.category}</div>
            </div>
            <div class="form-group">
                <label>Batch</label>
                <div class="badge badge-archive" style="margin-left: 0;">${project.batch}</div>
            </div>
            <div class="form-group">
                <label>Description</label>
                <p style="color: var(--text-primary);">${project.description}</p>
            </div>
            <div class="form-group">
                <label>Team Members</label>
                <p style="color: var(--text-primary);">${project.team.join(', ')}</p>
            </div>
            <div class="form-group">
                <label>Submitted Date</label>
                <p style="color: var(--text-primary);">${project.submittedDate}</p>
            </div>
            <div style="margin-top: 20px; padding: 16px; background: rgba(99, 102, 241, 0.1); border-radius: 8px; color: var(--text-secondary);">
                📚 This is an archived project from a previous batch. You can view it for reference but cannot edit or delete it.
            </div>
        </div>
        
        <div id="viewProject" class="view-content">
            <div class="project-viewer">
                ${resourceLinksHtml ? `
                    <div class="viewer-section">
                        <h4>🔗 Project Resources</h4>
                        <div class="resource-links">
                            ${resourceLinksHtml}
                        </div>
                    </div>
                ` : `
                    <div class="no-resources-message">
                        ℹ️ No external resources available for this project
                    </div>
                `}
                
                ${project.github || project.demo ? `
                    <div class="viewer-section" style="margin-top: 24px;">
                        <h4>👁️ Project Preview</h4>
                        <div class="project-iframe-container">
                            <iframe 
                                class="project-iframe" 
                                src="${project.demo || project.github}"
                                title="Project Preview"
                                allowfullscreen>
                            </iframe>
                        </div>
                        <p style="font-size: 12px; color: var(--text-secondary); margin-top: 8px;">
                            💡 Click the links above to open in a new tab for better viewing
                        </p>
                    </div>
                ` : ''}
            </div>
        </div>
    `;
    
    modal.classList.add('active');
}

// Edit project
function editProject(id) {
    const project = projects.find(p => p.id === id);
    if (!project) return;
    
    // Populate the upload form with existing data
    document.getElementById('projectTitle').value = project.title;
    document.getElementById('projectCategory').value = project.category;
    document.getElementById('projectDescription').value = project.description;
    document.getElementById('projectTeam').value = project.team.join(', ');
    document.getElementById('projectGithub').value = project.github || '';
    document.getElementById('projectDemo').value = project.demo || '';
    document.getElementById('projectResources').value = project.resources ? project.resources.join('\n') : '';
    
    // Change form behavior to update instead of create
    const form = document.getElementById('uploadForm');
    const oldSubmit = form.onsubmit;
    
    form.onsubmit = function(e) {
        e.preventDefault();
        
        const filesInput = document.getElementById('projectFiles');
        const fileNames = filesInput.files.length > 0 
            ? Array.from(filesInput.files).map(f => f.name) 
            : project.files || [];
        
        const resourceText = document.getElementById('projectResources').value;
        const resourceLinks = resourceText 
            ? resourceText.split('\n').map(link => link.trim()).filter(link => link) 
            : [];
        
        // Update project
        project.title = document.getElementById('projectTitle').value;
        project.category = document.getElementById('projectCategory').value;
        project.description = document.getElementById('projectDescription').value;
        project.team = document.getElementById('projectTeam').value.split(',').map(name => name.trim());
        project.github = document.getElementById('projectGithub').value || null;
        project.demo = document.getElementById('projectDemo').value || null;
        project.files = fileNames;
        project.resources = resourceLinks;
        
        // Reset form and restore original submit handler
        form.reset();
        closeModal('uploadModal');
        form.onsubmit = oldSubmit;
        
        // Refresh display
        renderStudentProjects();
        updateStudentStats();
        
        alert('Project updated successfully!');
    };
    
    // Open modal
    openUploadModal();
}

// Delete project
function deleteProject(id) {
    if (confirm('Are you sure you want to delete this project?')) {
        projects = projects.filter(p => p.id !== id);
        renderStudentProjects();
        updateStudentStats();
        alert('Project deleted successfully!');
    }
}

// Approve project
function approveProject(id) {
    const project = projects.find(p => p.id === id);
    if (project) {
        project.status = 'approved';
        renderFacultyProjects();
        updateFacultyStats();
        updateArchiveStats();
        alert('Project approved successfully!');
    }
}

// Reject project
function rejectProject(id) {
    const reason = prompt('Enter reason for rejection:');
    if (reason) {
        const project = projects.find(p => p.id === id);
        if (project) {
            project.status = 'rejected';
            project.rejectionReason = reason;
            renderFacultyProjects();
            updateFacultyStats();
            updateArchiveStats();
            alert('Project rejected!');
        }
    }
}

// Update student stats
function updateStudentStats() {
    const userProjects = projects.filter(p => p.submittedBy === currentUser.name);
    document.getElementById('studentTotalProjects').textContent = userProjects.length;
    document.getElementById('studentPendingProjects').textContent = userProjects.filter(p => p.status === 'pending').length;
    document.getElementById('studentApprovedProjects').textContent = userProjects.filter(p => p.status === 'approved').length;
}

// Update faculty stats
function updateFacultyStats() {
    document.getElementById('facultyTotalProjects').textContent = projects.length;
    document.getElementById('facultyPendingProjects').textContent = projects.filter(p => p.status === 'pending').length;
    document.getElementById('facultyApprovedProjects').textContent = projects.filter(p => p.status === 'approved').length;
    
    // Count unique students
    const uniqueStudents = new Set(projects.map(p => p.submittedBy));
    document.getElementById('activeStudents').textContent = uniqueStudents.size;
}

// Update archive stats for faculty
function updateArchiveStats() {
    // Total archive projects
    document.getElementById('archiveTotalProjects').textContent = archiveProjects.length;
    
    // Unique categories
    const uniqueCategories = new Set(archiveProjects.map(p => p.category));
    document.getElementById('archiveCategories').textContent = uniqueCategories.size;
    
    // Unique batches
    const uniqueBatches = new Set(archiveProjects.map(p => p.batch));
    document.getElementById('archiveBatches').textContent = uniqueBatches.size;
    
    // Average team size
    const totalTeamMembers = archiveProjects.reduce((sum, p) => sum + p.team.length, 0);
    const avgTeamSize = archiveProjects.length > 0 
        ? Math.round(totalTeamMembers / archiveProjects.length * 10) / 10 
        : 0;
    document.getElementById('archiveAvgTeam').textContent = avgTeamSize;
    
    // Quality benchmarking metrics
    document.getElementById('currentSubmissionCount').textContent = projects.length;
    document.getElementById('archiveReferenceCount').textContent = archiveProjects.length;
    
    // Approval rate
    const approvedCount = projects.filter(p => p.status === 'approved').length;
    const approvalRate = projects.length > 0 
        ? Math.round((approvedCount / projects.length) * 100) 
        : 0;
    document.getElementById('approvalRate').textContent = approvalRate + '%';
    
    // Category coverage - how many categories are being used
    const currentCategories = new Set(projects.map(p => p.category));
    document.getElementById('categoryCoverage').textContent = currentCategories.size;
}

// Export report
function exportReport() {
    // Create CSV content
    let csvContent = "Project Title,Category,Status,Submitted By,Team Size,Submitted Date\n";
    
    projects.forEach(project => {
        csvContent += `"${project.title}","${project.category}","${project.status}","${project.submittedBy}",${project.team.length},"${project.submittedDate}"\n`;
    });
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `CPMS_Report_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    alert('Report exported successfully!');
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        currentUser = null;
        currentRole = 'student';
        
        // Hide dashboards
        document.getElementById('studentDashboard').classList.remove('active');
        document.getElementById('facultyDashboard').classList.remove('active');
        
        // Show login page
        document.getElementById('loginPage').style.display = 'flex';
        
        // Reset form
        document.getElementById('loginForm').reset();
        
        // Reset role selector to student
        document.querySelectorAll('.role-option').forEach(opt => opt.classList.remove('active'));
        document.querySelector('.role-option[data-role="student"]').classList.add('active');
    }
}

// Close modals on outside click
document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // ESC key to close modals
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }
});
