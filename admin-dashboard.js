// Admin Dashboard Logic
let currentTab = 'newsletter';
let currentData = [];
let allData = {
    newsletter: [],
    contacts: [],
    applications: []
};

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    // Initialize Firebase
    if (!initFirebase()) {
        alert('Failed to initialize database. Please check your configuration.');
        return;
    }
    
    // Check auth state
    // const isLoggedIn = await checkAdminAuth();
    // if (isLoggedIn) {
    //     showDashboard();
    //     loadAllData();
    // } else {
    //     showLogin();
    // }
    
    // Temporarily skip auth for testing
    showDashboard();
    loadAllData();
});

function showLogin() {
    document.getElementById('loginSection').classList.remove('hidden');
    document.getElementById('dashboardSection').classList.add('hidden');
}

function showDashboard() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('dashboardSection').classList.remove('hidden');
}

async function handleLogin() {
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    if (!email || !password) {
        alert('Please enter both email and password');
        return;
    }
    
    const success = await adminLogin(email, password);
    if (success) {
        showDashboard();
        loadAllData();
    }
}

async function handleLogout() {
    await adminLogout();
    showLogin();
}

async function loadAllData() {
    showLoading();
    
    // Load all data in parallel
    const [newsletter, contacts, applications] = await Promise.all([
        getNewsletterSubscribers(),
        getContactSubmissions(),
        getJoinApplications()
    ]);
    
    allData.newsletter = newsletter;
    allData.contacts = contacts;
    allData.applications = applications;
    
    // Update stats
    document.getElementById('statNewsletter').textContent = newsletter.length;
    document.getElementById('statContacts').textContent = contacts.length;
    document.getElementById('statApplications').textContent = applications.length;
    
    // Render current tab
    renderTable();
}

function showLoading() {
    document.getElementById('tableContainer').innerHTML = `
        <div class="loading">
            <div class="spinner"></div>
            <p>Loading data...</p>
        </div>
    `;
}

function switchTab(tab) {
    currentTab = tab;
    
    // Update tab styles
    document.querySelectorAll('.admin-tab').forEach(t => t.classList.remove('active'));
    event.target.classList.add('active');
    
    // Clear search
    document.getElementById('searchInput').value = '';
    
    // Render table
    renderTable();
}

function renderTable(data = null) {
    const tableData = data || allData[currentTab];
    currentData = tableData;
    
    const container = document.getElementById('tableContainer');
    
    if (tableData.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <h3>No ${currentTab} found</h3>
                <p>Data will appear here once people submit forms on your website.</p>
            </div>
        `;
        return;
    }
    
    let tableHTML = '<table class="admin-table"><thead><tr>';
    
    // Define columns based on tab
    if (currentTab === 'newsletter') {
        tableHTML += `
            <th>Name</th>
            <th>Email</th>
            <th>Preorder</th>
            <th>Date</th>
            <th>Actions</th>
        </thead><tbody>`;
        
        tableData.forEach(item => {
            const date = item.date ? new Date(item.date).toLocaleDateString() : 'Unknown';
            tableHTML += `
                <tr>
                    <td>${escapeHtml(item.name || 'N/A')}</td>
                    <td>${escapeHtml(item.email)}</td>
                    <td>${item.preorder ? '✅ Yes' : '❌ No'}</td>
                    <td>${date}</td>
                    <td class="admin-actions">
                        <button onclick="viewDetails('${item.id}')" title="View">👁️</button>
                        <button onclick="deleteItem('${item.id}')" title="Delete">🗑️</button>
                    </td>
                </tr>
            `;
        });
    } else if (currentTab === 'contacts') {
        tableHTML += `
            <th>Name</th>
            <th>Email</th>
            <th>Subject</th>
            <th>Message</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
        </thead><tbody>`;
        
        tableData.forEach(item => {
            const date = item.date ? new Date(item.date).toLocaleDateString() : 'Unknown';
            const statusClass = item.status || 'new';
            tableHTML += `
                <tr>
                    <td>${escapeHtml(item.name)}</td>
                    <td>${escapeHtml(item.email)}</td>
                    <td>${escapeHtml(item.subject)}</td>
                    <td class="message-content" title="${escapeHtml(item.message)}">${escapeHtml(item.message.substring(0, 50))}...</td>
                    <td><span class="status-badge status-${statusClass}">${item.status || 'new'}</span></td>
                    <td>${date}</td>
                    <td class="admin-actions">
                        <button onclick="viewDetails('${item.id}')" title="View">👁️</button>
                        <button onclick="updateStatus('${item.id}', 'read')" title="Mark as Read">✓</button>
                        <button onclick="updateStatus('${item.id}', 'replied')" title="Mark as Replied">↩️</button>
                        <button onclick="deleteItem('${item.id}')" title="Delete">🗑️</button>
                    </td>
                </tr>
            `;
        });
    } else if (currentTab === 'applications') {
        tableHTML += `
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Discord</th>
            <th>Status</th>
            <th>Date</th>
            <th>Actions</th>
        </thead><tbody>`;
        
        tableData.forEach(item => {
            const date = item.date ? new Date(item.date).toLocaleDateString() : 'Unknown';
            const statusClass = item.status || 'pending';
            tableHTML += `
                <tr>
                    <td>${escapeHtml(item.name)}</td>
                    <td>${escapeHtml(item.email)}</td>
                    <td>${escapeHtml(item.role)}</td>
                    <td>${escapeHtml(item.discord || 'N/A')}</td>
                    <td><span class="status-badge status-${statusClass}">${item.status || 'pending'}</span></td>
                    <td>${date}</td>
                    <td class="admin-actions">
                        <button onclick="viewDetails('${item.id}')" title="View">👁️</button>
                        <button onclick="updateAppStatus('${item.id}', 'accepted')" title="Accept">✅</button>
                        <button onclick="updateAppStatus('${item.id}', 'rejected')" title="Reject">❌</button>
                        <button onclick="deleteItem('${item.id}')" title="Delete">🗑️</button>
                    </td>
                </tr>
            `;
        });
    }
    
    tableHTML += '</tbody></table>';
    container.innerHTML = tableHTML;
}

function handleSearch() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    
    if (!query) {
        renderTable();
        return;
    }
    
    const filtered = allData[currentTab].filter(item => {
        return Object.values(item).some(value => 
            value && value.toString().toLowerCase().includes(query)
        );
    });
    
    renderTable(filtered);
}

async function refreshData() {
    showLoading();
    await loadAllData();
}

function exportCurrentData() {
    const filename = `${currentTab}_${new Date().toISOString().split('T')[0]}.csv`;
    exportToCSV(currentData, filename);
}

function viewDetails(id) {
    const item = allData[currentTab].find(i => i.id === id);
    if (!item) return;
    
    let content = '';
    for (const [key, value] of Object.entries(item)) {
        if (key !== 'id' && key !== 'timestamp') {
            content += `<strong>${key}:</strong> ${escapeHtml(value)}<br><br>`;
        }
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
        <div class="modal-content">
            <h3>Details</h3>
            <p>${content}</p>
            <button class="admin-btn" onclick="this.closest('.modal-overlay').remove()">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.remove();
    });
}

async function updateStatus(id, status) {
    const success = await updateContactStatus(id, status);
    if (success) {
        await refreshData();
    }
}

async function updateAppStatus(id, status) {
    const success = await updateApplicationStatus(id, status);
    if (success) {
        await refreshData();
    }
}

async function deleteItem(id) {
    if (!confirm('Are you sure you want to delete this item?')) return;
    
    let success = false;
    
    if (currentTab === 'newsletter') {
        success = await deleteSubscriber(id);
    } else if (currentTab === 'contacts') {
        success = await deleteContact(id);
    } else if (currentTab === 'applications') {
        success = await deleteApplication(id);
    }
    
    if (success) {
        await refreshData();
    }
}

function escapeHtml(text) {
    if (!text) return '';
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
