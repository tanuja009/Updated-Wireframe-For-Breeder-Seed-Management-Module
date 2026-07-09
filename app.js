// ============================================================
// BEEJ SANGH PROCUREMENT PORTAL — Main App Controller
// ============================================================
const App = {
  state: {
    currentUser: null,
    currentPage: 'login',
    currentRole: 'society',  // 'society' | 'admin'
    sidebarOpen: false,
    // Mock data
    members: [
      { id: 'MBR-001', name: 'Ramesh Kumar', father: 'Suresh Kumar', mobile: '9876543210', aadhaar: '1234-5678-9012', gender: 'Male', category: 'General', village: 'Rampur', gp: 'Rampur GP', block: 'Patan', district: 'Chhindwara', state: 'MP', totalLand: 4.5, irrigated: 2.5, nonIrrigated: 2.0, status: 'Active' },
      { id: 'MBR-002', name: 'Sunita Devi', father: 'Mohan Lal', mobile: '9876543211', aadhaar: '2345-6789-0123', gender: 'Female', category: 'OBC', village: 'Sehora', gp: 'Sehora GP', block: 'Patan', district: 'Chhindwara', state: 'MP', totalLand: 3.2, irrigated: 1.5, nonIrrigated: 1.7, status: 'Active' },
      { id: 'MBR-003', name: 'Dinesh Patel', father: 'Kailash Patel', mobile: '9876543212', aadhaar: '3456-7890-1234', gender: 'Male', category: 'SC', village: 'Bargaon', gp: 'Bargaon GP', block: 'Harrai', district: 'Chhindwara', state: 'MP', totalLand: 6.0, irrigated: 3.0, nonIrrigated: 3.0, status: 'Active' },
    ],
    demands: [
      { id: 'DEM-2024-001', date: '2024-06-15', season: 'Kharif', crop: 'Soybean', variety: 'JS-335', qty: 120, payStatus: 'Paid', approvalStatus: 'Approved' },
      { id: 'DEM-2024-002', date: '2024-10-10', season: 'Rabi', crop: 'Wheat', variety: 'GW-322', qty: 200, payStatus: 'Pending', approvalStatus: 'Under Review' },
      { id: 'DEM-2024-003', date: '2024-11-05', season: 'Rabi', crop: 'Gram', variety: 'JG-315', qty: 80, payStatus: 'Paid', approvalStatus: 'Approved' },
    ],
    societies: [
      { code: 'SOC-001', name: 'Rampur Krishi Samiti', district: 'Chhindwara', members: 65, status: 'Active' },
      { code: 'SOC-002', name: 'Sehora Kisan Sabha', district: 'Seoni', members: 72, status: 'Active' },
      { code: 'SOC-003', name: 'Bargaon Beej Samiti', district: 'Narsinghpur', members: 48, status: 'Inactive' },
      { code: 'SOC-004', name: 'Patan Krishi Vikas Samiti', district: 'Chhindwara', members: 91, status: 'Active' },
    ],
    adminDemands: [
      { id: 'DEM-2024-001', society: 'Rampur Krishi Samiti', socCode: 'SOC-001', district: 'Chhindwara', date: '2024-06-15', season: 'Kharif', crop: 'Soybean', variety: 'JS-335', requestedQty: 120, approvedQty: 120, pendingQty: 0, members: 65, payStatus: 'Paid', approvalStatus: 'Approved', remarks: '' },
      { id: 'DEM-2024-004', society: 'Sehora Kisan Sabha', socCode: 'SOC-002', district: 'Seoni', date: '2024-11-20', season: 'Rabi', crop: 'Wheat', variety: 'GW-322', requestedQty: 180, approvedQty: 0, pendingQty: 180, members: 72, payStatus: 'Paid', approvalStatus: 'Pending', remarks: '' },
      { id: 'DEM-2024-005', society: 'Patan Krishi Vikas Samiti', socCode: 'SOC-004', district: 'Chhindwara', date: '2024-11-22', season: 'Rabi', crop: 'Mustard', variety: 'Pusa Bold', requestedQty: 60, approvedQty: 0, pendingQty: 60, members: 91, payStatus: 'Paid', approvalStatus: 'Hold', remarks: 'Awaiting field verification' },
      { id: 'DEM-2024-006', society: 'Bargaon Beej Samiti', socCode: 'SOC-003', district: 'Narsinghpur', date: '2024-11-25', season: 'Rabi', crop: 'Gram', variety: 'JG-315', requestedQty: 100, approvedQty: 60, pendingQty: 40, members: 58, payStatus: 'Paid', approvalStatus: 'Partially Approved', remarks: 'Only 60 Qt available in stock' },
      { id: 'DEM-2024-007', society: 'Rampur Krishi Samiti', socCode: 'SOC-001', district: 'Chhindwara', date: '2024-11-28', season: 'Rabi', crop: 'Wheat', variety: 'HD-2967', requestedQty: 90, approvedQty: 0, pendingQty: 90, members: 65, payStatus: 'Paid', approvalStatus: 'Rejected', remarks: 'Duplicate demand for same season' },
    ],
    // UI: which demand is currently under review
    reviewDemandId: null,
    // UI: which popup is open — null | 'partial' | 'reject' | 'hold'
    demandActionPopup: null,
    stock: [
      { crop: 'Wheat', variety: 'GW-322', available: 850, allocated: 320, distributed: 180 },
      { crop: 'Soybean', variety: 'JS-335', available: 600, allocated: 240, distributed: 120 },
      { crop: 'Gram', variety: 'JG-315', available: 400, allocated: 150, distributed: 80 },
      { crop: 'Mustard', variety: 'Pusa Bold', available: 300, allocated: 80, distributed: 40 },
    ],
    distributions: [
      { society: 'Rampur Krishi Samiti', approvedQty: 120, dispatchQty: 120, dispatchDate: '2024-07-01', status: 'Delivered' },
      { society: 'Sehora Kisan Sabha', approvedQty: 180, dispatchQty: 0, dispatchDate: '-', status: 'Pending' },
    ],
    memberDistributions: [
      { member: 'Ramesh Kumar', crop: 'Soybean', variety: 'JS-335', approved: 2.5, distributed: 2.5, status: 'Done' },
      { member: 'Sunita Devi', crop: 'Soybean', variety: 'JS-335', approved: 2.0, distributed: 0, status: 'Pending' },
      { member: 'Dinesh Patel', crop: 'Soybean', variety: 'JS-335', approved: 3.0, distributed: 0, status: 'Pending' },
    ],
    currentDemand: null,
    paymentMode: null,

    // ── NEW: Allocation & Distribution Workflow ──
    // Admin: society-level allocations
    societyAllocations: [
      { id: 'ALLOC-001', society: 'Rampur Krishi Samiti', socCode: 'SOC-001', demandId: 'DEM-2024-001', crop: 'Soybean', variety: 'JS-335', requestedQty: 120, approvedQty: 120, availableStock: 600, allocatedQty: 120, status: 'Dispatched', season: 'Kharif' },
      { id: 'ALLOC-002', society: 'Sehora Kisan Sabha', socCode: 'SOC-002', demandId: 'DEM-2024-004', crop: 'Wheat', variety: 'GW-322', requestedQty: 180, approvedQty: 180, availableStock: 850, allocatedQty: 0, status: 'Pending', season: 'Rabi' },
      { id: 'ALLOC-003', society: 'Patan Krishi Vikas Samiti', socCode: 'SOC-004', demandId: 'DEM-2024-005', crop: 'Mustard', variety: 'Pusa Bold', requestedQty: 60, approvedQty: 60, availableStock: 300, allocatedQty: 0, status: 'Approved', season: 'Rabi' },
    ],

    // Admin: dispatch orders
    dispatchOrders: [
      { id: 'DO-2024-001', society: 'Rampur Krishi Samiti', crop: 'Soybean', variety: 'JS-335', qty: 120, dispatchDate: '2024-07-01', vehicleNo: 'MP-09-AB-1234', status: 'Received', allocId: 'ALLOC-001' },
    ],

    // Society: received stock
    receivedStock: [
      { id: 'RS-001', crop: 'Soybean', variety: 'JS-335', allocatedQty: 120, distributedQty: 2.5, season: 'Kharif', receivedDate: '2024-07-03', dispatchOrderId: 'DO-2024-001' },
    ],

    // Society: member distribution records
    distributionRecords: [
      { receiptNo: 'RCP-001', memberId: 'MBR-001', memberName: 'Ramesh Kumar', village: 'Rampur', crop: 'Soybean', variety: 'JS-335', qty: 2.5, date: '2024-07-05', status: 'Completed', stockId: 'RS-001' },
    ],

    // UI helpers
    selectedMemberIds: [],
    selectedMemberForDist: null,  // member object chosen for seed allotment
    activeDispatchTab: 'allocation',
    activeSocDistTab: 'stock',
    distributionPopup: null,
    receiptPopup: null,
  },

  init() {
    this.render();
  },

  navigate(page) {
    this.state.currentPage = page;
    this.render();
    window.scrollTo(0, 0);
  },

  render() {
    const app = document.getElementById('app');
    if (this.state.currentPage === 'login') {
      app.innerHTML = this.renderLogin();
    } else if (this.state.currentPage === 'soc-register') {
      app.innerHTML = this.renderPublicSocRegForm();
    } else {
      app.innerHTML = this.renderAppLayout();
    }
    this.bindEvents();
  },

  // ---- LOGIN ----
  renderLogin() {
    return `
    <div class="login-page">
      <div class="login-header">
        <div class="emblem">🌾</div>
        <h1>Beej Sangh Procurement Portal</h1>
        <p>Madhya Pradesh State Agriculture Department</p>
      </div>
      <div class="login-card">
        <h2>🔐 Sign In to Portal</h2>
        <div class="role-tabs">
          <button class="role-tab ${this.state.currentRole === 'society' ? 'active' : ''}" onclick="App.setRole('society')">
            🧑‍🌾 Society Head
          </button>
          <button class="role-tab ${this.state.currentRole === 'admin' ? 'active' : ''}" onclick="App.setRole('admin')">
            🏛️ Beej Sangh Admin
          </button>
        </div>
        ${this.state.currentRole === 'society' ? `
        <div class="form-group">
          <label>Society Code</label>
          <div class="input-icon-wrap">
            <span class="material-icons">business</span>
            <input type="text" class="form-control" placeholder="e.g. SOC-001" value="SOC-001"/>
          </div>
        </div>` : ''}
        <div class="form-group">
          <label>Username</label>
          <div class="input-icon-wrap">
            <span class="material-icons">person</span>
            <input type="text" class="form-control" placeholder="Enter username" value="admin"/>
          </div>
        </div>
        <div class="form-group">
          <label>Password</label>
          <div class="input-icon-wrap">
            <span class="material-icons">lock</span>
            <input type="password" class="form-control" placeholder="Enter password" value="••••••••"/>
          </div>
        </div>
        ${BeejCaptcha.getHtml()}
        <button class="btn btn-primary btn-full btn-lg" id="login-submit-btn" onclick="App.login()">
          <span class="material-icons">login</span> Login to Portal
        </button>
        <div class="forgot-link">
          <a href="#" onclick="return false">Forgot Password?</a> &nbsp;|&nbsp;
          <a href="#" onclick="return false">Help & Support</a>
        </div>
        <div style="margin-top:16px;padding:12px;background:#f5f5f5;border-radius:8px;font-size:0.78rem;color:#666;text-align:center;">
          Demo: Click <b>Login</b> for ${this.state.currentRole === 'admin' ? 'Admin' : 'Society Head'} Dashboard
        </div>
        <div style="margin-top:14px;text-align:center;padding-top:14px;border-top:1px solid #e8f5e9;">
          <span style="font-size:0.85rem;color:#757575;">New Society? &nbsp;</span>
          <a href="#" onclick="App.navigate('soc-register');return false;"
            style="font-size:0.88rem;font-weight:600;color:#2E7D32;text-decoration:none;
                   display:inline-flex;align-items:center;gap:4px;">
            <span class="material-icons" style="font-size:16px;vertical-align:middle;">app_registration</span>
            Register Here
          </a>
        </div>
      </div>
    </div>`;
  },

  setRole(role) {
    this.state.currentRole = role;
    this.render();
  },

  login() {
    /* ── Step 1: CAPTCHA validation (added; auth logic unchanged) ── */
    const captchaResult = BeejCaptcha.validate();
    if (!captchaResult.valid) {
      BeejCaptcha.showError(captchaResult.message);
      return;   /* Block login — existing auth logic never reached */
    }

    /* ── Step 2: Existing authentication logic — NOT modified ───── */
    this.state.currentUser = this.state.currentRole === 'admin'
      ? { name: 'Admin User', role: 'Beej Sangh Admin', initials: 'AU' }
      : { name: 'Ramesh Verma', role: 'Society Head - SOC-001', initials: 'RV' };
    this.navigate(this.state.currentRole === 'admin' ? 'admin-dashboard' : 'dashboard');
  },

  // ---- APP LAYOUT ----
  renderAppLayout() {
    const isAdmin = this.state.currentRole === 'admin';
    return `
    <div class="app-layout">
      ${isAdmin ? this.renderAdminSidebar() : this.renderSocietySidebar()}
      <div class="main-content">
        ${this.renderHeader()}
        <div class="page-content">
          ${this.renderPage()}
        </div>
      </div>
    </div>`;
  },

  renderHeader() {
    const titles = {
      'dashboard': 'Society Head Dashboard', 'admin-dashboard': 'Admin Dashboard',
      'add-member': 'Add New Member', 'member-list': 'Member List',
      'raise-demand': 'Raise Demand', 'demand-preview': 'Demand Preview',
      'payment': 'Payment', 'demand-history': 'Demand History',
      'seed-allocation': 'Seed Allocation', 'distribution-register': 'Distribution Register',
      'payment-history': 'Payment History', 'society-reports': 'Society Reports',
      'admin-societies': 'Society Management', 'admin-demands': 'Demand Management',
      'admin-stock': 'Stock Management', 'admin-distribution': 'Distribution Management',
      'admin-reports': 'Reports', 'demand-review': 'Demand Review',
      'profile': 'My Profile',
      // New pages
      'admin-society-allocation': 'Society Allocation',
      'admin-dispatch-orders': 'Dispatch Orders',
      'admin-dist-tracking': 'Distribution Tracking',
      'soc-available-stock': 'Available Stock',
      'soc-member-distribution': 'Member Distribution',
      'soc-dist-register': 'Distribution Register',
    };
    const u = this.state.currentUser;
    return `
    <header class="app-header">
      <div class="header-left">
        <span class="header-title">${titles[this.state.currentPage] || 'Portal'}</span>
      </div>
      <div class="header-right">
        <div class="header-badge"><span class="material-icons">notifications</span><span class="badge-dot"></span></div>
        <div class="user-chip">
          <div class="user-avatar">${u.initials}</div>
          <div class="user-info">
            <div class="name">${u.name}</div>
            <div class="role">${u.role}</div>
          </div>
        </div>
      </div>
    </header>`;
  },

  // ---- SOCIETY SIDEBAR ----
  renderSocietySidebar() {
    const p = this.state.currentPage;
    const ni = (icon, label, page, sub = false) => `
      <div class="nav-item ${sub ? 'nav-sub' : ''} ${p === page ? 'active' : ''}" onclick="App.navigate('${page}')">
        <span class="material-icons">${icon}</span><span>${label}</span>
      </div>`;
    return `
    <nav class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">🌾</div>
        <div class="logo-text"><h3>Beej Sangh Portal</h3><p>Society Module</p></div>
      </div>
      <div class="sidebar-nav">
        <div class="nav-section">
          ${ni('dashboard', 'Dashboard', 'dashboard')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Member Management</div>
          ${ni('person_add', 'Add Member', 'add-member')}
          ${ni('group', 'Member List', 'member-list')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Demand Management</div>
          ${ni('add_shopping_cart', 'Raise Demand', 'raise-demand')}
          ${ni('history', 'Demand History', 'demand-history')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Seed Distribution</div>
          ${ni('inventory_2', 'Available Stock', 'soc-available-stock')}
          ${ni('how_to_reg', 'Member Distribution', 'soc-member-distribution')}
          ${ni('receipt_long', 'Distribution Register', 'soc-dist-register')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Distribution (Legacy)</div>
          ${ni('agriculture', 'Seed Allocation', 'seed-allocation')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Payments</div>
          ${ni('payment', 'Payment History', 'payment-history')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Reports</div>
          ${ni('bar_chart', 'Society Reports', 'society-reports')}
        </div>
        <div class="nav-section">
          ${ni('account_circle', 'My Profile', 'profile')}
        </div>
      </div>
      <div class="sidebar-footer" onclick="App.logout()">
        <span class="material-icons">logout</span><span>Logout</span>
      </div>
    </nav>`;
  },

  // ---- ADMIN SIDEBAR ----
  renderAdminSidebar() {
    const p = this.state.currentPage;
    const ni = (icon, label, page) => `
      <div class="nav-item ${p === page ? 'active' : ''}" onclick="App.navigate('${page}')">
        <span class="material-icons">${icon}</span><span>${label}</span>
      </div>`;
    return `
    <nav class="sidebar">
      <div class="sidebar-logo">
        <div class="logo-icon">🏛️</div>
        <div class="logo-text"><h3>Beej Sangh Admin</h3><p>Admin Module</p></div>
      </div>
      <div class="sidebar-nav">
        <div class="nav-section">
          ${ni('dashboard', 'Dashboard', 'admin-dashboard')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Management</div>
          ${ni('business', 'Society Management', 'admin-societies')}
          ${ni('receipt_long', 'Demand Management', 'admin-demands')}
          ${ni('inventory', 'Stock Management', 'admin-stock')}
          ${ni('local_shipping', 'Distribution (Old)', 'admin-distribution')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Distribution Management</div>
          ${ni('assignment_turned_in', 'Society Allocation', 'admin-society-allocation')}
          ${ni('local_shipping', 'Dispatch Orders', 'admin-dispatch-orders')}
          ${ni('track_changes', 'Distribution Tracking', 'admin-dist-tracking')}
        </div>
        <div class="nav-section">
          <div class="nav-section-title">Reports</div>
          ${ni('bar_chart', 'Reports', 'admin-reports')}
        </div>
        <div class="nav-section">
          ${ni('manage_accounts', 'Users', 'profile')}
        </div>
      </div>
      <div class="sidebar-footer" onclick="App.logout()">
        <span class="material-icons">logout</span><span>Logout</span>
      </div>
    </nav>`;
  },

  logout() {
    this.state.currentUser = null;
    this.state.currentPage = 'login';
    this.render();
  },

  // ---- PAGE ROUTER (replaced by full version at bottom) ----

  // ============================
  // SCREEN 2: SOCIETY DASHBOARD
  // ============================
  renderDashboard() {
    const members = this.state.members.length;
    return `
    <div class="page-header">
      <h1>Welcome back, Ramesh Verma 👋</h1>
      <p>Rampur Krishi Samiti (SOC-001) | Kharif Season 2024-25</p>
    </div>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">group</span></div>
        <div class="stat-info"><div class="value">${members}</div><div class="label">Total Members</div><div class="change">↑ 3 this month</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">how_to_reg</span></div>
        <div class="stat-info"><div class="value">65</div><div class="label">Active Members</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">shopping_cart</span></div>
        <div class="stat-info"><div class="value">3</div><div class="label">Demands Raised</div></div>
      </div>
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info"><div class="value">200 Qt</div><div class="label">Approved Quantity</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">agriculture</span></div>
        <div class="stat-info"><div class="value">120 Qt</div><div class="label">Distributed Qty</div></div>
      </div>
      <div class="stat-card red">
        <div class="stat-icon"><span class="material-icons">pending_actions</span></div>
        <div class="stat-info"><div class="value">₹24,000</div><div class="label">Pending Payments</div></div>
      </div>
    </div>
    <!-- NEW: Stock cards for Society Dashboard -->
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));margin-bottom:20px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">inventory_2</span></div>
        <div class="stat-info"><div class="value">120 Qt</div><div class="label">Allocated Stock</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">storefront</span></div>
        <div class="stat-info"><div class="value">117.5 Qt</div><div class="label">Available Stock</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info"><div class="value">2.5 Qt</div><div class="label">Distributed Stock</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">account_balance_wallet</span></div>
        <div class="stat-info"><div class="value">117.5 Qt</div><div class="label">Balance Stock</div></div>
      </div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
      <div class="card">
        <div class="card-header"><h3>Recent Demands</h3><button class="btn btn-outline btn-sm" onclick="App.navigate('demand-history')">View All</button></div>
        <div class="card-body" style="padding:0;">
          <table>
            <thead><tr><th>Demand ID</th><th>Crop</th><th>Qty</th><th>Status</th></tr></thead>
            <tbody>
              ${this.state.demands.map(d => `<tr>
                <td>${d.id}</td><td>${d.crop}</td><td>${d.qty} Qt</td>
                <td><span class="badge ${d.approvalStatus === 'Approved' ? 'badge-success' : d.approvalStatus === 'Under Review' ? 'badge-warning' : 'badge-info'}">${d.approvalStatus}</span></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Quick Actions</h3></div>
        <div class="card-body" style="display:grid;gap:12px;">
          <button class="btn btn-primary" onclick="App.navigate('add-member')"><span class="material-icons">person_add</span> Add New Member</button>
          <button class="btn btn-outline" onclick="App.navigate('raise-demand')"><span class="material-icons">add_shopping_cart</span> Raise Demand</button>
          <button class="btn btn-info" onclick="App.navigate('distribution-register')"><span class="material-icons">agriculture</span> Distribute Seeds</button>
          <button class="btn btn-gray" onclick="App.navigate('society-reports')"><span class="material-icons">bar_chart</span> View Reports</button>
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:20px;">
      <div class="card-header"><h3>Member Distribution Progress</h3></div>
      <div class="card-body">
        <div style="margin-bottom:12px;">
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="font-size:0.85rem;color:#666;">Active Members (65 / min. 50)</span>
            <span style="font-size:0.85rem;font-weight:600;color:#2E7D32;">✓ Eligible for Demand</span>
          </div>
          <div style="background:#E8F5E9;border-radius:4px;height:10px;overflow:hidden;">
            <div style="width:100%;height:100%;background:#4CAF50;border-radius:4px;"></div>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
            <span style="font-size:0.85rem;color:#666;">Distribution Complete (120 / 200 Qt)</span>
            <span style="font-size:0.85rem;font-weight:600;">60%</span>
          </div>
          <div style="background:#E8F5E9;border-radius:4px;height:10px;overflow:hidden;">
            <div style="width:60%;height:100%;background:#4CAF50;border-radius:4px;"></div>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 3: ADD MEMBER FORM
  // ============================
  renderAddMember() {
    const nextId = `MBR-00${this.state.members.length + 1}`;
    return `
    <div class="page-header">
      <h1>Add New Member</h1>
      <p>Register a new farmer member for your society</p>
    </div>
    <div class="card">
      <div class="card-body">
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">person</span> Basic Information</div>
          <div class="form-grid">
            <div class="form-group">
              <label>Member ID (Auto Generated)</label>
              <input type="text" class="form-control" value="${nextId}" readonly style="background:#f5f5f5;"/>
            </div>
            <div class="form-group">
              <label>Member Name *</label>
              <input type="text" class="form-control" id="m-name" placeholder="Full Name"/>
            </div>
            <div class="form-group">
              <label>Father's Name *</label>
              <input type="text" class="form-control" id="m-father" placeholder="Father's Full Name"/>
            </div>
            <div class="form-group">
              <label>Mobile Number *</label>
              <input type="tel" class="form-control" id="m-mobile" placeholder="10-digit mobile"/>
            </div>
            <div class="form-group">
              <label>Aadhaar Number *</label>
              <input type="text" class="form-control" id="m-aadhaar" placeholder="XXXX-XXXX-XXXX"/>
            </div>
            <div class="form-group">
              <label>Gender *</label>
              <select class="form-control" id="m-gender">
                <option value="">Select Gender</option>
                <option>Male</option><option>Female</option><option>Other</option>
              </select>
            </div>
            <div class="form-group">
              <label>Category *</label>
              <select class="form-control" id="m-category">
                <option value="">Select Category</option>
                <option>General</option><option>OBC</option><option>SC</option><option>ST</option>
              </select>
            </div>
          </div>
        </div>
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">location_on</span> Address Details</div>
          <div class="form-grid">
            <div class="form-group">
              <label>Village *</label>
              <input type="text" class="form-control" id="m-village" placeholder="Village Name"/>
            </div>
            <div class="form-group">
              <label>Gram Panchayat *</label>
              <input type="text" class="form-control" id="m-gp" placeholder="GP Name"/>
            </div>
            <div class="form-group">
              <label>Block *</label>
              <input type="text" class="form-control" id="m-block" placeholder="Block Name"/>
            </div>
            <div class="form-group">
              <label>District *</label>
              <select class="form-control" id="m-district">
                <option>Chhindwara</option><option>Seoni</option><option>Narsinghpur</option><option>Betul</option>
              </select>
            </div>
            <div class="form-group">
              <label>State</label>
              <input type="text" class="form-control" value="Madhya Pradesh" readonly style="background:#f5f5f5;"/>
            </div>
          </div>
        </div>
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">grass</span> Farming Details</div>
          <div class="form-grid">
            <div class="form-group">
              <label>Total Land Holding (Hectare) *</label>
              <input type="number" class="form-control" id="m-total-land" placeholder="e.g. 4.5" step="0.1"/>
            </div>
            <div class="form-group">
              <label>Irrigated Land (Hectare)</label>
              <input type="number" class="form-control" id="m-irr-land" placeholder="e.g. 2.0" step="0.1"/>
            </div>
            <div class="form-group">
              <label>Non-Irrigated Land (Hectare)</label>
              <input type="number" class="form-control" id="m-non-irr-land" placeholder="e.g. 2.5" step="0.1"/>
            </div>
          </div>
        </div>
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">upload_file</span> Document Upload</div>
          <div class="form-grid">
            <div>
              <label style="font-size:0.82rem;font-weight:500;color:#616161;display:block;margin-bottom:8px;">Aadhaar Copy</label>
              <div class="upload-zone"><span class="material-icons">badge</span><p>Upload Aadhaar</p><span>PDF, JPG up to 2MB</span></div>
            </div>
            <div>
              <label style="font-size:0.82rem;font-weight:500;color:#616161;display:block;margin-bottom:8px;">Land Record (Khasra)</label>
              <div class="upload-zone"><span class="material-icons">description</span><p>Upload Land Record</p><span>PDF, JPG up to 5MB</span></div>
            </div>
            <div>
              <label style="font-size:0.82rem;font-weight:500;color:#616161;display:block;margin-bottom:8px;">Member Photograph</label>
              <div class="upload-zone"><span class="material-icons">photo_camera</span><p>Upload Photo</p><span>JPG, PNG up to 1MB</span></div>
            </div>
          </div>
        </div>
        <div class="form-actions">
          <button class="btn btn-gray" onclick="App.navigate('member-list')"><span class="material-icons">arrow_back</span> Cancel</button>
          <button class="btn btn-outline"><span class="material-icons">save</span> Save Draft</button>
          <button class="btn btn-gray" onclick="document.querySelectorAll('.card .form-control').forEach(i=>{if(i.type!=='text'||i.readOnly)return;i.value=''})"><span class="material-icons">refresh</span> Reset</button>
          <button class="btn btn-primary" onclick="App.saveMember('${nextId}')"><span class="material-icons">check</span> Save & Submit</button>
        </div>
      </div>
    </div>`;
  },

  saveMember(id) {
    const name = document.getElementById('m-name')?.value || 'New Member';
    const father = document.getElementById('m-father')?.value || '-';
    const mobile = document.getElementById('m-mobile')?.value || '0000000000';
    const village = document.getElementById('m-village')?.value || 'Village';
    const totalLand = parseFloat(document.getElementById('m-total-land')?.value) || 1.0;
    if (!name.trim()) { alert('Please enter Member Name'); return; }
    this.state.members.push({
      id, name, father, mobile, aadhaar: 'XXXX-XXXX-XXXX',
      gender: 'Male', category: 'General', village, gp: 'GP', block: 'Block',
      district: 'Chhindwara', state: 'MP',
      totalLand, irrigated: totalLand * 0.6, nonIrrigated: totalLand * 0.4, status: 'Active'
    });
    this.showToast('Member registered successfully!');
    this.navigate('member-list');
  },

  showToast(msg) {
    const t = document.createElement('div');
    t.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#2E7D32;color:#fff;padding:12px 20px;border-radius:8px;font-size:0.9rem;z-index:9999;box-shadow:0 4px 12px rgba(0,0,0,0.2);';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3000);
  },

  // ============================
  // SCREEN 4: MEMBER LIST
  // ============================
  renderMemberList() {
    return `
    <div class="page-header">
      <h1>Member List</h1>
      <p>Total ${this.state.members.length} registered members</p>
    </div>
    <div class="search-bar">
      <div class="search-field">
        <label>Village</label>
        <input type="text" class="form-control" placeholder="Search by village..."/>
      </div>
      <div class="search-field">
        <label>Member Name</label>
        <input type="text" class="form-control" placeholder="Search by name..."/>
      </div>
      <div class="search-field">
        <label>Mobile Number</label>
        <input type="text" class="form-control" placeholder="Search by mobile..."/>
      </div>
      <div class="search-field" style="align-self:flex-end;">
        <button class="btn btn-primary"><span class="material-icons">search</span> Search</button>
      </div>
      <div style="margin-left:auto;align-self:flex-end;">
        <button class="btn btn-primary" onclick="App.navigate('add-member')"><span class="material-icons">person_add</span> Add Member</button>
      </div>
    </div>
    <div class="card">
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Member ID</th><th>Member Name</th><th>Father's Name</th><th>Mobile</th><th>Village</th><th>Land (Ha)</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${this.state.members.map(m => `
              <tr>
                <td><b>${m.id}</b></td>
                <td>${m.name}</td>
                <td>${m.father}</td>
                <td>${m.mobile}</td>
                <td>${m.village}</td>
                <td>${m.totalLand} Ha</td>
                <td><span class="badge ${m.status === 'Active' ? 'badge-success' : 'badge-danger'}">${m.status}</span></td>
                <td>
                  <div class="action-btns">
                    <button class="btn btn-info btn-sm"><span class="material-icons" style="font-size:16px;">visibility</span></button>
                    <button class="btn btn-warning btn-sm"><span class="material-icons" style="font-size:16px;">edit</span></button>
                    <button class="btn btn-danger btn-sm"><span class="material-icons" style="font-size:16px;">delete</span></button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
      <div style="padding:12px 20px;border-top:1px solid #eee;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:0.82rem;color:#666;">Showing ${this.state.members.length} of ${this.state.members.length} records</span>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-gray btn-sm">← Prev</button>
          <button class="btn btn-primary btn-sm">1</button>
          <button class="btn btn-gray btn-sm">Next →</button>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 5: RAISE DEMAND
  // ============================
  renderRaiseDemand() {
    return `
    <div class="page-header">
      <h1>Raise Demand</h1>
      <p>Submit seed demand for the current season</p>
    </div>
    <div class="card">
      <div class="card-body">
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">business</span> Society Details</div>
          <div class="form-grid">
            <div class="form-group">
              <label>Society Name</label>
              <input type="text" class="form-control" value="Rampur Krishi Samiti" readonly style="background:#f5f5f5;"/>
            </div>
            <div class="form-group">
              <label>Society Code</label>
              <input type="text" class="form-control" value="SOC-001" readonly style="background:#f5f5f5;"/>
            </div>
            <div class="form-group">
              <label>Active Members</label>
              <input type="text" class="form-control" value="65 Members" readonly style="background:#f5f5f5;"/>
            </div>
          </div>
        </div>
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">event</span> Season & Crop Details</div>
          <div class="form-grid">
            <div class="form-group">
              <label>Season *</label>
              <select class="form-control" id="d-season">
                <option value="">Select Season</option>
                <option>Kharif</option><option selected>Rabi</option><option>Summer</option>
              </select>
            </div>
            <div class="form-group">
              <label>Year *</label>
              <select class="form-control">
                <option>2024-25</option><option>2025-26</option>
              </select>
            </div>
            <div class="form-group">
              <label>Crop *</label>
              <select class="form-control" id="d-crop" onchange="App.updateVarieties(this.value)">
                <option value="">Select Crop</option>
                <option>Wheat</option><option>Gram</option><option>Soybean</option>
                <option>Paddy</option><option>Mustard</option><option>Moong</option>
              </select>
            </div>
            <div class="form-group">
              <label>Variety *</label>
              <select class="form-control" id="d-variety">
                <option value="">Select Crop First</option>
              </select>
            </div>
          </div>
        </div>
        <div class="form-section">
          <div class="form-section-title"><span class="material-icons">calculate</span> Quantity Details</div>
          <div class="form-grid">
            <div class="form-group">
              <label>Quantity Required (Quintal) *</label>
              <input type="number" class="form-control" id="d-qty" placeholder="Enter quantity" min="1" oninput="App.validateStock(this.value)"/>
            </div>
            <div class="form-group">
              <label>Available Member Count (Auto)</label>
              <input type="text" class="form-control" value="65 Members" readonly style="background:#f5f5f5;"/>
            </div>
            <div class="form-group">
              <label>Total Cultivable Area (Auto)</label>
              <input type="text" class="form-control" id="d-area" value="185.4 Ha" readonly style="background:#f5f5f5;"/>
            </div>
            <div class="form-group">
              <label>Expected Requirement (Auto)</label>
              <input type="text" class="form-control" id="d-expected" value="220 Qt (approx)" readonly style="background:#f5f5f5;"/>
            </div>
          </div>
          <div id="stock-alert" class="hidden"></div>
        </div>
        <div class="form-actions">
          <button class="btn btn-gray" onclick="App.navigate('demand-history')"><span class="material-icons">arrow_back</span> Cancel</button>
          <button class="btn btn-outline"><span class="material-icons">save</span> Save Draft</button>
          <button class="btn btn-primary" onclick="App.previewDemand()"><span class="material-icons">preview</span> Preview Demand</button>
        </div>
      </div>
    </div>`;
  },

  updateVarieties(crop) {
    const varieties = {
      'Wheat': ['GW-322', 'GW-496', 'HD-2967', 'K-307'],
      'Gram': ['JG-315', 'JG-14', 'JAKI-9218'],
      'Soybean': ['JS-335', 'NRC-37', 'JS-9560'],
      'Paddy': ['IR-36', 'MTU-7029', 'Pusa Basmati'],
      'Mustard': ['Pusa Bold', 'RH-30', 'Varuna'],
      'Moong': ['K-851', 'IPM-2-3', 'HUM-1'],
    };
    const sel = document.getElementById('d-variety');
    if (!sel) return;
    const list = varieties[crop] || [];
    sel.innerHTML = list.length
      ? list.map((v, i) => `<option ${i === 0 ? 'selected' : ''}>${v}</option>`).join('')
      : '<option>Select Crop First</option>';
  },

  validateStock(qty) {
    const alertEl = document.getElementById('stock-alert');
    if (!alertEl) return;
    const available = 850;
    if (qty > available) {
      alertEl.className = 'alert alert-danger';
      alertEl.innerHTML = `<span class="material-icons">error</span> <div>Requested quantity <b>${qty} Qt</b> exceeds available stock of <b>${available} Qt</b>. Please enter minimum allowed quantity.</div>`;
    } else if (qty > 0) {
      alertEl.className = 'alert alert-success';
      alertEl.innerHTML = `<span class="material-icons">check_circle</span> <div>Quantity available! You can proceed to preview.</div>`;
    } else {
      alertEl.className = 'hidden';
    }
  },

  previewDemand() {
    const qty = parseInt(document.getElementById('d-qty')?.value) || 200;
    const crop = document.getElementById('d-crop')?.value || 'Wheat';
    const variety = document.getElementById('d-variety')?.value || 'GW-322';
    const season = document.getElementById('d-season')?.value || 'Rabi';
    this.state.currentDemand = { season, crop, variety, qty, cost: qty * 2400, advance: qty * 2400 * 0.25 };
    this.navigate('demand-preview');
  },

  // ============================
  // SCREEN 6: DEMAND PREVIEW
  // ============================
  renderDemandPreview() {
    const d = this.state.currentDemand || { season: 'Rabi', crop: 'Wheat', variety: 'GW-322', qty: 200, cost: 480000, advance: 120000 };
    return `
    <div class="page-header">
      <h1>Demand Preview</h1>
      <p>Review your demand before generating invoice</p>
    </div>
    <div style="max-width:700px;margin:0 auto;">
      <div class="preview-card">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:20px;">
          <div style="width:48px;height:48px;background:#4CAF50;border-radius:10px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:24px;">🌾</div>
          <div><h3 style="font-size:1.1rem;font-weight:700;color:#2E7D32;">Demand Application Summary</h3><p style="font-size:0.82rem;color:#666;">Rampur Krishi Samiti (SOC-001)</p></div>
          <div style="margin-left:auto;"><span class="badge badge-warning">Draft</span></div>
        </div>
        <div class="preview-grid">
          <div class="preview-item"><label>Season</label><span>${d.season} 2024-25</span></div>
          <div class="preview-item"><label>Crop</label><span>${d.crop}</span></div>
          <div class="preview-item"><label>Variety</label><span>${d.variety}</span></div>
          <div class="preview-item"><label>Requested Quantity</label><span>${d.qty} Quintal</span></div>
          <div class="preview-item"><label>Available Stock</label><span style="color:#2E7D32;">850 Qt ✓</span></div>
          <div class="preview-item"><label>Rate per Quintal</label><span>₹2,400/-</span></div>
          <div class="preview-item"><label>Total Members</label><span>65</span></div>
          <div class="preview-item"><label>Total Land Area</label><span>185.4 Ha</span></div>
        </div>
        <div class="preview-total">
          <div><div class="label">Estimated Total Cost</div><div class="value">₹${d.cost.toLocaleString()}</div></div>
          <div><div class="label">Advance Payment Required (25%)</div><div class="value" style="color:#FFD54F;">₹${d.advance.toLocaleString()}</div></div>
        </div>
      </div>
      <div class="alert alert-info">
        <span class="material-icons">info</span>
        <div>By submitting this demand, you agree to pay the advance amount of <b>₹${d.advance.toLocaleString()}</b> within 7 working days. Remaining payment to be made on delivery.</div>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
        <button class="btn btn-gray" onclick="App.navigate('raise-demand')"><span class="material-icons">arrow_back</span> Back</button>
        <button class="btn btn-primary btn-lg" onclick="App.navigate('payment')"><span class="material-icons">receipt</span> Generate Invoice & Pay</button>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 7: PAYMENT
  // ============================
  renderPayment() {
    const d = this.state.currentDemand || { season: 'Rabi', crop: 'Wheat', variety: 'GW-322', qty: 200, cost: 480000, advance: 120000 };
    const pm = this.state.paymentMode;
    return `
    <div class="page-header">
      <h1>Payment</h1>
      <p>Pay advance amount to confirm your demand</p>
    </div>
    <div class="payment-wrap">
      <div class="invoice-box">
        <div class="invoice-header">
          <div>
            <div class="invoice-title">🌾 INVOICE</div>
            <div class="invoice-no">Invoice #INV-2024-0089</div>
            <div class="invoice-no">Demand #DEM-2024-006</div>
          </div>
          <div style="text-align:right;">
            <div style="font-size:0.78rem;color:#666;">Date: ${new Date().toLocaleDateString('en-IN')}</div>
            <div style="font-size:0.78rem;color:#666;">Season: ${d.season} 2024-25</div>
          </div>
        </div>
        <div class="invoice-row"><span class="label">Society</span><span class="value">Rampur Krishi Samiti</span></div>
        <div class="invoice-row"><span class="label">Crop / Variety</span><span class="value">${d.crop} / ${d.variety}</span></div>
        <div class="invoice-row"><span class="label">Quantity</span><span class="value">${d.qty} Quintal</span></div>
        <div class="invoice-row"><span class="label">Rate</span><span class="value">₹2,400 per Qt</span></div>
        <div class="invoice-row"><span class="label">Total Amount</span><span class="value">₹${d.cost.toLocaleString()}</span></div>
        <div class="invoice-row"><span class="label">Balance (75% on delivery)</span><span class="value">₹${(d.cost - d.advance).toLocaleString()}</span></div>
        <div class="invoice-total-row">
          <span class="label">Advance Payment (25%) Due Now</span>
          <span class="value">₹${d.advance.toLocaleString()}</span>
        </div>
      </div>
      <div class="card" style="margin-top:16px;">
        <div class="card-header"><h3>Select Payment Mode</h3></div>
        <div class="card-body">
          <div class="payment-modes">
            <div class="payment-mode-btn ${pm === 'upi' ? 'selected' : ''}" onclick="App.selectPayMode('upi')">
              <span class="material-icons">qr_code_2</span><p>UPI Payment</p>
            </div>
            <div class="payment-mode-btn ${pm === 'netbanking' ? 'selected' : ''}" onclick="App.selectPayMode('netbanking')">
              <span class="material-icons">account_balance</span><p>Net Banking</p>
            </div>
            <div class="payment-mode-btn ${pm === 'card' ? 'selected' : ''}" onclick="App.selectPayMode('card')">
              <span class="material-icons">credit_card</span><p>Debit Card</p>
            </div>
            <div class="payment-mode-btn ${pm === 'challan' ? 'selected' : ''}" onclick="App.selectPayMode('challan')">
              <span class="material-icons">receipt</span><p>Bank Challan</p>
            </div>
          </div>
          ${pm === 'upi' ? `
          <div class="form-group">
            <label>Enter UPI ID</label>
            <input type="text" class="form-control" placeholder="yourname@upi" value="ramesh@okaxis"/>
          </div>` : pm === 'netbanking' ? `
          <div class="form-group">
            <label>Select Bank</label>
            <select class="form-control"><option>State Bank of India</option><option>Punjab National Bank</option><option>Bank of Baroda</option></select>
          </div>` : ''}
          <div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:16px;">
            <button class="btn btn-gray" onclick="App.navigate('demand-preview')"><span class="material-icons">arrow_back</span> Back</button>
            <button class="btn btn-primary btn-lg" onclick="App.processPayment()" style="flex:1;">
              <span class="material-icons">payment</span> Pay ₹${d.advance.toLocaleString()} Now
            </button>
          </div>
        </div>
      </div>
    </div>`;
  },

  selectPayMode(mode) {
    this.state.paymentMode = mode;
    this.render();
  },

  processPayment() {
    if (!this.state.paymentMode) { this.showToast('Please select a payment mode'); return; }
    const d = this.state.currentDemand || { season: 'Rabi', crop: 'Wheat', variety: 'GW-322', qty: 200 };
    this.state.demands.unshift({
      id: `DEM-2024-00${this.state.demands.length + 1}`,
      date: new Date().toISOString().split('T')[0],
      season: d.season, crop: d.crop, variety: d.variety, qty: d.qty,
      payStatus: 'Paid', approvalStatus: 'Under Review'
    });
    this.showPaymentSuccess();
  },

  showPaymentSuccess() {
    const app = document.getElementById('app');
    app.innerHTML = `
    <div style="min-height:100vh;background:#f1f8e9;display:flex;align-items:center;justify-content:center;padding:20px;">
      <div style="background:#fff;border-radius:16px;padding:48px;text-align:center;max-width:480px;box-shadow:0 4px 20px rgba(0,0,0,0.1);">
        <div style="width:80px;height:80px;background:#E8F5E9;border-radius:50%;display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-size:40px;">✅</div>
        <h2 style="color:#2E7D32;font-size:1.5rem;margin-bottom:8px;">Payment Successful!</h2>
        <p style="color:#666;margin-bottom:20px;">Your demand has been submitted successfully. Admin will review and approve shortly.</p>
        <div style="background:#F1F8E9;border-radius:8px;padding:16px;margin-bottom:24px;text-align:left;">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;"><span style="color:#666;font-size:0.85rem;">Transaction ID</span><span style="font-weight:600;font-size:0.85rem;">TXN-${Math.random().toString(36).substr(2, 9).toUpperCase()}</span></div>
          <div style="display:flex;justify-content:space-between;"><span style="color:#666;font-size:0.85rem;">Payment Status</span><span class="badge badge-success">✓ Paid</span></div>
        </div>
        <div style="display:flex;gap:12px;justify-content:center;">
          <button class="btn btn-outline" onclick="App.showToast('Receipt downloaded!')"><span class="material-icons">download</span> Download Receipt</button>
          <button class="btn btn-primary" onclick="App.navigate('demand-history')"><span class="material-icons">history</span> View Demands</button>
        </div>
      </div>
    </div>`;
    this.bindEvents();
  },

  // ============================
  // SCREEN 8: DEMAND HISTORY
  // ============================
  renderDemandHistory() {
    return `
    <div class="page-header">
      <h1>Demand History</h1>
      <p>All demands raised by your society</p>
    </div>
    <div class="search-bar">
      <div class="search-field">
        <label>Season</label>
        <select class="form-control"><option>All Seasons</option><option>Kharif</option><option>Rabi</option><option>Summer</option></select>
      </div>
      <div class="search-field">
        <label>Crop</label>
        <select class="form-control"><option>All Crops</option><option>Wheat</option><option>Soybean</option><option>Gram</option></select>
      </div>
      <div class="search-field">
        <label>From Date</label>
        <input type="date" class="form-control" value="2024-01-01"/>
      </div>
      <div class="search-field">
        <label>To Date</label>
        <input type="date" class="form-control" value="2024-12-31"/>
      </div>
      <div class="search-field" style="align-self:flex-end;">
        <button class="btn btn-primary"><span class="material-icons">filter_alt</span> Filter</button>
      </div>
    </div>
    <div class="card">
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Demand ID</th><th>Date</th><th>Season</th><th>Crop</th><th>Variety</th><th>Requested</th><th>Approved</th><th>Pending</th><th>Payment</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${this.state.demands.map(d => {
      const adm = this.state.adminDemands.find(x => x.id === d.id);
      const approved = adm ? adm.approvedQty : (d.approvalStatus === 'Approved' ? d.qty : 0);
      const pending = adm ? adm.pendingQty : (d.approvalStatus === 'Approved' ? 0 : d.qty);
      const status = adm ? adm.approvalStatus : d.approvalStatus;
      const badgeCls = s => s === 'Approved' ? 'badge-success' : s === 'Partially Approved' ? 'badge-info' : s === 'Pending' ? 'badge-warning' : s === 'Rejected' ? 'badge-danger' : 'badge-purple';
      return `<tr>
                <td><b>${d.id}</b></td>
                <td>${d.date}</td>
                <td>${d.season}</td>
                <td>${d.crop}</td>
                <td>${d.variety}</td>
                <td style="font-weight:600;">${d.qty} Qt</td>
                <td style="color:#2E7D32;font-weight:600;">${approved > 0 ? approved + ' Qt' : '—'}</td>
                <td style="color:${pending > 0 ? '#E65100' : '#9E9E9E'};font-weight:600;">${pending > 0 ? pending + ' Qt' : '—'}</td>
                <td><span class="badge ${d.payStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">${d.payStatus}</span></td>
                <td><span class="badge ${badgeCls(status)}">${status}</span></td>
                <td>
                  <div class="action-btns">
                    <button class="btn btn-info btn-sm"><span class="material-icons" style="font-size:16px;">visibility</span></button>
                    <button class="btn btn-gray btn-sm"><span class="material-icons" style="font-size:16px;">download</span></button>
                  </div>
                </td>
              </tr>`;
    }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN: SEED ALLOCATION (Society)
  // ============================
  renderSeedAllocation() {
    return `
    <div class="page-header"><h1>Seed Allocation</h1><p>Distribute approved seeds to members</p></div>
    <div class="alert alert-success">
      <span class="material-icons">check_circle</span>
      <div>Your society has received <b>120 Quintal</b> of Soybean (JS-335) from Beej Sangh. Please distribute to members.</div>
    </div>
    ${this.renderDistributionRegister()}`;
  },

  // ============================
  // SCREEN 14: DISTRIBUTION REGISTER
  // ============================
  renderDistributionRegister() {
    return `
    <div class="page-header"><h1>Distribution Register</h1><p>Member-wise seed distribution record</p></div>
    <div class="card">
      <div class="card-header">
        <h3>Soybean JS-335 Distribution — Kharif 2024</h3>
        <div style="display:flex;gap:8px;">
          <span class="badge badge-info">Approved: 120 Qt</span>
          <span class="badge badge-warning">Distributed: 2.5 Qt</span>
          <span class="badge badge-danger">Pending: 117.5 Qt</span>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr><th>Member Name</th><th>Crop</th><th>Variety</th><th>Approved Qty</th><th>Distributed Qty</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              ${this.state.memberDistributions.map(m => `
              <tr>
                <td>${m.member}</td>
                <td>${m.crop}</td>
                <td>${m.variety}</td>
                <td>${m.approved} Qt</td>
                <td>${m.distributed} Qt</td>
                <td><span class="badge ${m.status === 'Done' ? 'badge-success' : 'badge-warning'}">${m.status}</span></td>
                <td>
                  <div class="action-btns">
                    ${m.status !== 'Done' ? `<button class="btn btn-primary btn-sm" onclick="App.distribute('${m.member}')"><span class="material-icons" style="font-size:14px;">agriculture</span> Distribute</button>` : ''}
                    <button class="btn btn-gray btn-sm"><span class="material-icons" style="font-size:14px;">print</span> Receipt</button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  distribute(memberName) {
    const m = this.state.memberDistributions.find(x => x.member === memberName);
    if (m) { m.distributed = m.approved; m.status = 'Done'; }
    this.showToast(`Seeds distributed to ${memberName}`);
    this.render();
  },

  // ============================
  // SCREEN: PAYMENT HISTORY
  // ============================
  renderPaymentHistory() {
    const payments = [
      { txn: 'TXN-2024-001', date: '2024-06-15', demandId: 'DEM-2024-001', amount: '₹28,800', type: 'Advance (25%)', status: 'Success' },
      { txn: 'TXN-2024-002', date: '2024-10-10', demandId: 'DEM-2024-002', amount: '₹48,000', type: 'Advance (25%)', status: 'Pending' },
      { txn: 'TXN-2024-003', date: '2024-11-05', demandId: 'DEM-2024-003', amount: '₹19,200', type: 'Advance (25%)', status: 'Success' },
    ];
    return `
    <div class="page-header"><h1>Payment History</h1><p>All payment transactions</p></div>
    <div class="card">
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Transaction ID</th><th>Date</th><th>Demand ID</th><th>Amount</th><th>Type</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${payments.map(p => `<tr>
                <td><b>${p.txn}</b></td><td>${p.date}</td><td>${p.demandId}</td>
                <td style="font-weight:600;">${p.amount}</td><td>${p.type}</td>
                <td><span class="badge ${p.status === 'Success' ? 'badge-success' : 'badge-warning'}">${p.status}</span></td>
                <td><button class="btn btn-gray btn-sm"><span class="material-icons" style="font-size:14px;">download</span></button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 15: SOCIETY REPORTS
  // ============================
  renderSocietyReports() {
    return `
    <div class="page-header"><h1>Society Reports</h1><p>Analytics and downloadable reports</p></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;">
      ${[
        { icon: 'group', title: 'Member Report', desc: 'Complete member list with land details', color: '#4CAF50' },
        { icon: 'shopping_cart', title: 'Demand Report', desc: 'All demands with status and quantity', color: '#2196F3' },
        { icon: 'agriculture', title: 'Distribution Report', desc: 'Member-wise distribution summary', color: '#FF9800' },
        { icon: 'payment', title: 'Payment Report', desc: 'Transaction history and receipts', color: '#9C27B0' },
      ].map(r => `
      <div class="card" style="border-left:4px solid ${r.color};cursor:pointer;transition:transform 0.2s;" onmouseenter="this.style.transform='translateY(-2px)'" onmouseleave="this.style.transform=''">
        <div class="card-body" style="display:flex;align-items:center;gap:16px;">
          <div style="width:52px;height:52px;border-radius:12px;background:${r.color}22;display:flex;align-items:center;justify-content:center;">
            <span class="material-icons" style="color:${r.color};font-size:28px;">${r.icon}</span>
          </div>
          <div style="flex:1;">
            <h4 style="font-size:0.95rem;font-weight:600;">${r.title}</h4>
            <p style="font-size:0.8rem;color:#757575;">${r.desc}</p>
          </div>
          <div style="display:flex;gap:6px;">
            <button class="btn btn-danger btn-sm" onclick="App.showToast('PDF downloaded!')"><span class="material-icons" style="font-size:14px;">picture_as_pdf</span> PDF</button>
            <button class="btn btn-success btn-sm" onclick="App.showToast('Excel downloaded!')"><span class="material-icons" style="font-size:14px;">grid_on</span> Excel</button>
          </div>
        </div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-header"><h3>Demand by Crop — Current Season</h3></div>
      <div class="card-body">
        ${[{ label: 'Wheat', pct: 65, val: '200 Qt' }, { label: 'Soybean', pct: 45, val: '120 Qt' }, { label: 'Gram', pct: 30, val: '80 Qt' }, { label: 'Mustard', pct: 20, val: '60 Qt' }].map(c => `
        <div class="chart-bar-group" style="margin-bottom:12px;">
          <span class="chart-label">${c.label}</span>
          <div class="chart-bar-bg"><div class="chart-bar" style="width:${c.pct}%"></div></div>
          <span class="chart-val">${c.val}</span>
        </div>`).join('')}
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 9: ADMIN DASHBOARD
  // ============================
  renderAdminDashboard() {
    return `
    <div class="page-header">
      <h1>Admin Dashboard</h1>
      <p>Beej Sangh Procurement Management — Rabi Season 2024-25</p>
    </div>
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">business</span></div>
        <div class="stat-info"><div class="value">24</div><div class="label">Total Societies</div><div class="change">↑ 2 this season</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">group</span></div>
        <div class="stat-info"><div class="value">1,842</div><div class="label">Total Members</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">receipt_long</span></div>
        <div class="stat-info"><div class="value">38</div><div class="label">Total Demands</div></div>
      </div>
      <div class="stat-card red">
        <div class="stat-icon"><span class="material-icons">pending_actions</span></div>
        <div class="stat-info"><div class="value">12</div><div class="label">Pending Demands</div></div>
      </div>
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">inventory_2</span></div>
        <div class="stat-info"><div class="value">2,150 Qt</div><div class="label">Available Stock</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">local_shipping</span></div>
        <div class="stat-info"><div class="value">420 Qt</div><div class="label">Distributed Stock</div></div>
      </div>
    </div>
    <!-- NEW: Admin stock allocation cards -->
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));margin-bottom:20px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">inventory_2</span></div>
        <div class="stat-info"><div class="value">2,150 Qt</div><div class="label">Total Stock</div></div>
      </div>
      <div class="stat-card purple">
        <div class="stat-icon"><span class="material-icons">assignment_turned_in</span></div>
        <div class="stat-info"><div class="value">540 Qt</div><div class="label">Allocated Stock</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">local_shipping</span></div>
        <div class="stat-info"><div class="value">120 Qt</div><div class="label">Dispatched Stock</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">account_balance_wallet</span></div>
        <div class="stat-info"><div class="value">1,490 Qt</div><div class="label">Balance Stock</div></div>
      </div>
    </div>
      <div class="card">
        <div class="card-header"><h3>Demand by Crop</h3></div>
        <div class="card-body">
          ${[{ label: 'Wheat', pct: 78, val: '850 Qt' }, { label: 'Soybean', pct: 55, val: '600 Qt' }, { label: 'Gram', pct: 37, val: '400 Qt' }, { label: 'Mustard', pct: 27, val: '300 Qt' }, { label: 'Moong', pct: 15, val: '160 Qt' }].map(c => `
          <div class="chart-bar-group" style="margin-bottom:10px;">
            <span class="chart-label">${c.label}</span>
            <div class="chart-bar-bg"><div class="chart-bar" style="width:${c.pct}%"></div></div>
            <span class="chart-val">${c.val}</span>
          </div>`).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Distribution Status</h3></div>
        <div class="card-body" style="display:flex;flex-direction:column;gap:16px;">
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.85rem;">
              <span>Stock Allocated</span><span style="font-weight:600;">790/2150 Qt (37%)</span>
            </div>
            <div style="background:#E8F5E9;border-radius:4px;height:12px;overflow:hidden;"><div style="width:37%;height:100%;background:#4CAF50;border-radius:4px;"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.85rem;">
              <span>Dispatched to Societies</span><span style="font-weight:600;">420/790 Qt (53%)</span>
            </div>
            <div style="background:#E3F2FD;border-radius:4px;height:12px;overflow:hidden;"><div style="width:53%;height:100%;background:#2196F3;border-radius:4px;"></div></div>
          </div>
          <div>
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;font-size:0.85rem;">
              <span>Demands Approved</span><span style="font-weight:600;">26/38 (68%)</span>
            </div>
            <div style="background:#FFF3E0;border-radius:4px;height:12px;overflow:hidden;"><div style="width:68%;height:100%;background:#FF9800;border-radius:4px;"></div></div>
          </div>
        </div>
      </div>
    </div>
    <div class="card" style="margin-top:20px;">
      <div class="card-header"><h3>Recent Demands Pending Review</h3>
        <button class="btn btn-primary btn-sm" onclick="App.navigate('admin-demands')">View All</button>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Demand ID</th><th>Society</th><th>Crop</th><th>Qty</th><th>Payment</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              ${this.state.adminDemands.map(d => `<tr>
                <td><b>${d.id}</b></td><td>${d.society}</td><td>${d.crop}</td>
                <td>${d.qty} Qt</td>
                <td><span class="badge ${d.payStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">${d.payStatus}</span></td>
                <td><span class="badge ${d.approvalStatus === 'Approved' ? 'badge-success' : d.approvalStatus === 'Pending' ? 'badge-warning' : 'badge-purple'}">${d.approvalStatus}</span></td>
                <td><button class="btn btn-info btn-sm" onclick="App.navigate('demand-review')">Review</button></td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 10: ADMIN SOCIETIES
  // ============================
  renderAdminSocieties() {
    return `
    <div class="page-header"><h1>Society Management</h1><p>Manage all registered societies</p></div>
    <div class="search-bar">
      <div class="search-field">
        <label>Society Name / Code</label>
        <input type="text" class="form-control" placeholder="Search societies..."/>
      </div>
      <div class="search-field">
        <label>District</label>
        <select class="form-control"><option>All Districts</option><option>Chhindwara</option><option>Seoni</option><option>Narsinghpur</option></select>
      </div>
      <div class="search-field">
        <label>Status</label>
        <select class="form-control"><option>All</option><option>Active</option><option>Inactive</option></select>
      </div>
      <div class="search-field" style="align-self:flex-end;">
        <button class="btn btn-primary"><span class="material-icons">search</span> Search</button>
      </div>
      <div style="margin-left:auto;align-self:flex-end;">
        <button class="btn btn-primary"><span class="material-icons">add</span> Add Society</button>
      </div>
    </div>
    <div class="card">
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Society Code</th><th>Society Name</th><th>District</th><th>Members</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${this.state.societies.map(s => `<tr>
                <td><b>${s.code}</b></td>
                <td>${s.name}</td>
                <td>${s.district}</td>
                <td>${s.members} <span style="font-size:0.75rem;color:#666;">${s.members >= 50 ? '✓' : '⚠ <50'}</span></td>
                <td><span class="badge ${s.status === 'Active' ? 'badge-success' : 'badge-danger'}">${s.status}</span></td>
                <td>
                  <div class="action-btns">
                    <button class="btn btn-info btn-sm"><span class="material-icons" style="font-size:14px;">visibility</span></button>
                    <button class="btn btn-warning btn-sm"><span class="material-icons" style="font-size:14px;">edit</span></button>
                    <button class="btn ${s.status === 'Active' ? 'btn-danger' : 'btn-success'} btn-sm" onclick="App.toggleSociety('${s.code}')">
                      ${s.status === 'Active' ? 'Deactivate' : 'Activate'}
                    </button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  toggleSociety(code) {
    const s = this.state.societies.find(x => x.code === code);
    if (s) s.status = s.status === 'Active' ? 'Inactive' : 'Active';
    this.showToast(`Society ${code} status updated`);
    this.render();
  },

  // ============================
  // SCREEN: ADMIN DEMANDS LIST
  // ============================
  // SCREEN: ADMIN DEMANDS LIST — with full approval workflow
  // ============================
  renderAdminDemands() {
    const d = this.state.adminDemands;
    const counts = {
      all: d.length,
      pending: d.filter(x => x.approvalStatus === 'Pending').length,
      approved: d.filter(x => x.approvalStatus === 'Approved').length,
      partial: d.filter(x => x.approvalStatus === 'Partially Approved').length,
      rejected: d.filter(x => x.approvalStatus === 'Rejected').length,
      hold: d.filter(x => x.approvalStatus === 'Hold').length,
    };
    const badgeCls = s => s === 'Approved' ? 'badge-success' : s === 'Partially Approved' ? 'badge-info' : s === 'Pending' ? 'badge-warning' : s === 'Rejected' ? 'badge-danger' : 'badge-purple';
    return `
    <div class="page-header">
      <h1>Demand Management</h1>
      <p>Review, approve, partially approve, reject or hold society demands</p>
    </div>
    <!-- Status Summary Cards -->
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px;margin-bottom:20px;">
      ${[
        { label: 'Total', count: counts.all, color: '#757575', icon: 'receipt_long' },
        { label: 'Pending', count: counts.pending, color: '#FF9800', icon: 'pending_actions' },
        { label: 'Approved', count: counts.approved, color: '#4CAF50', icon: 'check_circle' },
        { label: 'Partial', count: counts.partial, color: '#2196F3', icon: 'rule' },
        { label: 'Rejected', count: counts.rejected, color: '#F44336', icon: 'cancel' },
        { label: 'On Hold', count: counts.hold, color: '#9C27B0', icon: 'pause_circle' },
      ].map(f => `
      <div style="background:#fff;border-radius:10px;padding:14px 16px;box-shadow:0 2px 8px rgba(0,0,0,0.08);
                  border-left:4px solid ${f.color};cursor:pointer;transition:transform 0.15s;"
           onmouseenter="this.style.transform='translateY(-2px)'" onmouseleave="this.style.transform=''">
        <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
          <span class="material-icons" style="color:${f.color};font-size:18px;">${f.icon}</span>
        </div>
        <div style="font-size:1.6rem;font-weight:700;color:${f.color};">${f.count}</div>
        <div style="font-size:0.72rem;color:#666;">${f.label}</div>
      </div>`).join('')}
    </div>
    <!-- Demand Table -->
    <div class="card">
      <div class="card-header">
        <h3>All Society Demands</h3>
        <div style="display:flex;gap:8px;">
          <select class="form-control" style="padding:6px 10px;font-size:0.82rem;width:160px;" onchange="App.filterAdminDemands(this.value)">
            <option value="">All Status</option>
            <option>Pending</option><option>Approved</option>
            <option>Partially Approved</option><option>Rejected</option><option>Hold</option>
          </select>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table id="admin-demand-table">
            <thead>
              <tr>
                <th>Demand ID</th><th>Society</th><th>Crop / Variety</th>
                <th>Requested</th><th>Approved</th><th>Pending</th>
                <th>Avail. Stock</th><th>Payment</th><th>Approval</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${d.map(dem => {
        const stk = this.state.stock.find(s => s.crop === dem.crop && s.variety === dem.variety);
        const avail = stk ? (stk.available - stk.allocated) : 0;
        return `<tr>
                  <td><b>${dem.id}</b><div style="font-size:0.7rem;color:#9E9E9E;">${dem.date}</div></td>
                  <td><div style="font-weight:500;font-size:0.85rem;">${dem.society}</div>
                      <div style="font-size:0.72rem;color:#9E9E9E;">${dem.socCode} | ${dem.season}</div></td>
                  <td>${dem.crop}<div style="font-size:0.72rem;color:#9E9E9E;">${dem.variety}</div></td>
                  <td style="font-weight:600;">${dem.requestedQty} Qt</td>
                  <td style="color:#2E7D32;font-weight:600;">${dem.approvedQty > 0 ? dem.approvedQty + ' Qt' : '—'}</td>
                  <td style="color:${dem.pendingQty > 0 ? '#E65100' : '#9E9E9E'};font-weight:600;">${dem.pendingQty > 0 ? dem.pendingQty + ' Qt' : '—'}</td>
                  <td style="color:${avail >= dem.requestedQty ? '#2E7D32' : avail > 0 ? '#E65100' : '#C62828'};font-weight:600;">${avail} Qt</td>
                  <td><span class="badge ${dem.payStatus === 'Paid' ? 'badge-success' : 'badge-warning'}">${dem.payStatus}</span></td>
                  <td><span class="badge ${badgeCls(dem.approvalStatus)}">${dem.approvalStatus}</span></td>
                  <td>
                    <div class="action-btns">
                      <button class="btn btn-info btn-sm" onclick="App.openDemandReview('${dem.id}')" title="View Detail">
                        <span class="material-icons" style="font-size:13px;">visibility</span>
                      </button>
                      ${dem.approvalStatus === 'Pending' || dem.approvalStatus === 'Hold' ? `
                      <button class="btn btn-success btn-sm" onclick="App.quickApproveDemand('${dem.id}')" title="Full Approve">
                        <span class="material-icons" style="font-size:13px;">check</span>
                      </button>
                      <button class="btn btn-primary btn-sm" onclick="App.openPartialPopup('${dem.id}')" title="Partial Approve">
                        <span class="material-icons" style="font-size:13px;">rule</span>
                      </button>
                      <button class="btn btn-warning btn-sm" onclick="App.openHoldPopup('${dem.id}')" title="Hold">
                        <span class="material-icons" style="font-size:13px;">pause</span>
                      </button>
                      <button class="btn btn-danger btn-sm" onclick="App.openRejectPopup('${dem.id}')" title="Reject">
                        <span class="material-icons" style="font-size:13px;">close</span>
                      </button>` : ''}
                    </div>
                  </td>
                </tr>`;
      }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    ${this.state.demandActionPopup ? this.renderDemandActionPopup() : ''}`;
  },

  filterAdminDemands(status) {
    document.querySelectorAll('#admin-demand-table tbody tr').forEach(row => {
      row.style.display = (!status || row.innerText.includes(status)) ? '' : 'none';
    });
  },

  // open detail review screen
  openDemandReview(id) {
    this.state.reviewDemandId = id;
    this.navigate('demand-review');
  },

  // Full Approve directly from table
  quickApproveDemand(id) {
    const dem = this.state.adminDemands.find(d => d.id === id);
    if (!dem) return;
    const stk = this.state.stock.find(s => s.crop === dem.crop && s.variety === dem.variety);
    const avail = stk ? (stk.available - stk.allocated) : 0;
    if (dem.requestedQty > avail) {
      this.showToast(`Only ${avail} Qt available — use Partial Approve`); return;
    }
    dem.approvedQty = dem.requestedQty;
    dem.pendingQty = 0;
    dem.approvalStatus = 'Approved';
    dem.remarks = '';
    this.showToast(`✓ DEM ${id} fully approved (${dem.approvedQty} Qt)`);
    this.render();
  },

  // ─── Popup helpers ───────────────────────────────────────────
  openPartialPopup(id) {
    this.state.reviewDemandId = id;
    this.state.demandActionPopup = 'partial';
    this.render();
  },
  openHoldPopup(id) {
    this.state.reviewDemandId = id;
    this.state.demandActionPopup = 'hold';
    this.render();
  },
  openRejectPopup(id) {
    this.state.reviewDemandId = id;
    this.state.demandActionPopup = 'reject';
    this.render();
  },
  closeDemandPopup() {
    this.state.demandActionPopup = null;
    this.state.reviewDemandId = null;
    this.render();
  },

  renderDemandActionPopup() {
    const type = this.state.demandActionPopup;
    const dem = this.state.adminDemands.find(d => d.id === this.state.reviewDemandId);
    if (!dem) return '';
    const stk = this.state.stock.find(s => s.crop === dem.crop && s.variety === dem.variety);
    const avail = stk ? (stk.available - stk.allocated) : 0;

    if (type === 'partial') return `
    <div class="modal-overlay" onclick="if(event.target===this)App.closeDemandPopup()">
      <div class="modal-box" style="max-width:500px;">
        <div class="modal-header" style="background:linear-gradient(135deg,#1565C0,#0D47A1);">
          <h3>⚖️ Partial Approval — ${dem.id}</h3>
          <button class="modal-close" onclick="App.closeDemandPopup()">✕</button>
        </div>
        <div class="modal-body">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#E3F2FD;border-radius:8px;padding:14px;margin-bottom:18px;">
            <div><div style="font-size:0.72rem;color:#555;">Requested Qty</div><div style="font-size:1.3rem;font-weight:700;color:#1565C0;">${dem.requestedQty} Qt</div></div>
            <div><div style="font-size:0.72rem;color:#555;">Available Stock</div><div style="font-size:1.3rem;font-weight:700;color:${avail > 0 ? '#2E7D32' : '#C62828'};">${avail} Qt</div></div>
            <div><div style="font-size:0.72rem;color:#555;">Society</div><div style="font-size:0.85rem;font-weight:600;">${dem.society}</div></div>
            <div><div style="font-size:0.72rem;color:#555;">Crop / Variety</div><div style="font-size:0.85rem;font-weight:600;">${dem.crop} / ${dem.variety}</div></div>
          </div>
          <div class="form-group">
            <label>Approved Quantity (Quintal) *</label>
            <input type="number" class="form-control" id="partial-qty"
              placeholder="Max: ${Math.min(dem.requestedQty, avail)} Qt"
              min="1" max="${Math.min(dem.requestedQty, avail)}"
              oninput="App.updatePartialCalc(this.value,${dem.requestedQty},${avail})"/>
            <div id="partial-calc" style="font-size:0.78rem;color:#555;margin-top:6px;">
              Enter quantity to see pending calculation
            </div>
          </div>
          <div class="form-group">
            <label>Remarks *</label>
            <textarea class="form-control" rows="2" id="partial-remarks"
              placeholder="Reason for partial approval (e.g. only 60 Qt available in stock)..."></textarea>
          </div>
          <div style="background:#FFF8E1;border:1px solid #FFD54F;border-radius:8px;padding:10px;font-size:0.78rem;color:#5D4037;">
            <b>Rules:</b> Approved ≤ Requested Qty &nbsp;|&nbsp; Approved ≤ Available Stock &nbsp;|&nbsp;
            Pending = Requested − Approved
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-gray" onclick="App.closeDemandPopup()">Cancel</button>
          <button class="btn btn-primary" onclick="App.confirmPartialApproval()">
            <span class="material-icons" style="font-size:16px;">rule</span> Confirm Partial Approval
          </button>
        </div>
      </div>
    </div>`;

    if (type === 'reject') return `
    <div class="modal-overlay" onclick="if(event.target===this)App.closeDemandPopup()">
      <div class="modal-box" style="max-width:460px;">
        <div class="modal-header" style="background:linear-gradient(135deg,#C62828,#B71C1C);">
          <h3>❌ Reject Demand — ${dem.id}</h3>
          <button class="modal-close" onclick="App.closeDemandPopup()">✕</button>
        </div>
        <div class="modal-body">
          <div style="background:#FFEBEE;border-radius:8px;padding:12px;margin-bottom:16px;font-size:0.85rem;">
            <b>${dem.society}</b> | ${dem.crop} ${dem.variety} | Requested: <b>${dem.requestedQty} Qt</b>
          </div>
          <div class="form-group">
            <label>Rejection Reason *</label>
            <select class="form-control" id="reject-reason">
              <option value="">Select reason</option>
              <option>Duplicate demand for same season</option>
              <option>Society members below minimum threshold</option>
              <option>Payment not received</option>
              <option>Invalid crop/variety combination</option>
              <option>Society not eligible</option>
              <option>Other (see remarks)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Remarks *</label>
            <textarea class="form-control" rows="3" id="reject-remarks"
              placeholder="Provide detailed reason for rejection..."></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-gray" onclick="App.closeDemandPopup()">Cancel</button>
          <button class="btn btn-danger" onclick="App.confirmRejectDemand()">
            <span class="material-icons" style="font-size:16px;">cancel</span> Confirm Rejection
          </button>
        </div>
      </div>
    </div>`;

    if (type === 'hold') return `
    <div class="modal-overlay" onclick="if(event.target===this)App.closeDemandPopup()">
      <div class="modal-box" style="max-width:460px;">
        <div class="modal-header" style="background:linear-gradient(135deg,#6A1B9A,#4A148C);">
          <h3>⏸️ Put On Hold — ${dem.id}</h3>
          <button class="modal-close" onclick="App.closeDemandPopup()">✕</button>
        </div>
        <div class="modal-body">
          <div style="background:#F3E5F5;border-radius:8px;padding:12px;margin-bottom:16px;font-size:0.85rem;">
            <b>${dem.society}</b> | ${dem.crop} ${dem.variety} | Requested: <b>${dem.requestedQty} Qt</b>
          </div>
          <div class="form-group">
            <label>Hold Reason *</label>
            <select class="form-control" id="hold-reason">
              <option value="">Select reason</option>
              <option>Awaiting field verification</option>
              <option>Stock under inspection</option>
              <option>Payment verification pending</option>
              <option>Additional documents required</option>
              <option>Other (see remarks)</option>
            </select>
          </div>
          <div class="form-group">
            <label>Remarks *</label>
            <textarea class="form-control" rows="3" id="hold-remarks"
              placeholder="Reason for putting on hold..."></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-gray" onclick="App.closeDemandPopup()">Cancel</button>
          <button class="btn btn-warning" onclick="App.confirmHoldDemand()" style="background:#9C27B0;color:#fff;">
            <span class="material-icons" style="font-size:16px;">pause_circle</span> Confirm Hold
          </button>
        </div>
      </div>
    </div>`;

    return '';
  },

  updatePartialCalc(val, requested, avail) {
    const el = document.getElementById('partial-calc');
    if (!el) return;
    const v = parseFloat(val);
    if (!v || v <= 0) { el.style.color = '#9E9E9E'; el.textContent = 'Enter quantity to see pending calculation'; return; }
    if (v > avail) { el.style.color = '#C62828'; el.textContent = `⚠ Exceeds available stock of ${avail} Qt`; return; }
    if (v > requested) { el.style.color = '#C62828'; el.textContent = `⚠ Cannot exceed requested qty of ${requested} Qt`; return; }
    const pending = requested - v;
    el.style.color = '#2E7D32';
    el.innerHTML = `✓ Approved: <b>${v} Qt</b> &nbsp;|&nbsp; Pending: <b>${pending} Qt</b> &nbsp;|&nbsp; Status → <b>Partially Approved</b>`;
  },

  confirmPartialApproval() {
    const dem = this.state.adminDemands.find(d => d.id === this.state.reviewDemandId);
    const qty = parseFloat(document.getElementById('partial-qty')?.value);
    const rmk = document.getElementById('partial-remarks')?.value?.trim();
    if (!dem) return;
    const stk = this.state.stock.find(s => s.crop === dem.crop && s.variety === dem.variety);
    const avail = stk ? (stk.available - stk.allocated) : 0;
    if (!qty || qty <= 0) { this.showToast('Enter approved quantity'); return; }
    if (qty > dem.requestedQty) { this.showToast('Cannot exceed requested quantity'); return; }
    if (qty > avail) { this.showToast(`Only ${avail} Qt available`); return; }
    if (!rmk) { this.showToast('Remarks are required'); return; }
    dem.approvedQty = qty;
    dem.pendingQty = +(dem.requestedQty - qty).toFixed(2);
    dem.approvalStatus = qty === dem.requestedQty ? 'Approved' : 'Partially Approved';
    dem.remarks = rmk;
    this.state.demandActionPopup = null;
    this.state.reviewDemandId = null;
    this.showToast(`✓ Partial approval: ${qty} Qt approved, ${dem.pendingQty} Qt pending`);
    this.render();
  },

  confirmRejectDemand() {
    const dem = this.state.adminDemands.find(d => d.id === this.state.reviewDemandId);
    const rsn = document.getElementById('reject-reason')?.value;
    const rmk = document.getElementById('reject-remarks')?.value?.trim();
    if (!dem) return;
    if (!rsn) { this.showToast('Select rejection reason'); return; }
    if (!rmk) { this.showToast('Remarks are required'); return; }
    dem.approvalStatus = 'Rejected';
    dem.approvedQty = 0;
    dem.pendingQty = dem.requestedQty;
    dem.remarks = rsn + ': ' + rmk;
    this.state.demandActionPopup = null;
    this.state.reviewDemandId = null;
    this.showToast(`Demand ${dem.id} rejected`);
    this.render();
  },

  confirmHoldDemand() {
    const dem = this.state.adminDemands.find(d => d.id === this.state.reviewDemandId);
    const rsn = document.getElementById('hold-reason')?.value;
    const rmk = document.getElementById('hold-remarks')?.value?.trim();
    if (!dem) return;
    if (!rsn) { this.showToast('Select hold reason'); return; }
    if (!rmk) { this.showToast('Remarks are required'); return; }
    dem.approvalStatus = 'Hold';
    dem.remarks = rsn + ': ' + rmk;
    this.state.demandActionPopup = null;
    this.state.reviewDemandId = null;
    this.showToast(`Demand ${dem.id} put on hold`);
    this.render();
  },

  // ============================
  // SCREEN 11: DEMAND REVIEW — Full Detail
  // ============================
  renderDemandReview() {
    const id = this.state.reviewDemandId;
    const dem = this.state.adminDemands.find(d => d.id === id) || this.state.adminDemands[1];
    const stk = this.state.stock.find(s => s.crop === dem.crop && s.variety === dem.variety);
    const avail = stk ? (stk.available - stk.allocated) : 0;
    const badgeCls = s => s === 'Approved' ? 'badge-success' : s === 'Partially Approved' ? 'badge-info' : s === 'Pending' ? 'badge-warning' : s === 'Rejected' ? 'badge-danger' : 'badge-purple';
    const checks = [
      { label: 'Minimum Members Rule', ok: dem.members >= 50, ok_txt: `${dem.members} members ≥ 50 ✓`, fail_txt: `Only ${dem.members} members — below minimum 50` },
      { label: 'Available Stock Rule', ok: avail >= dem.requestedQty, ok_txt: `${avail} Qt available ≥ ${dem.requestedQty} Qt ✓`, fail_txt: `Only ${avail} Qt available — insufficient` },
      { label: 'Advance Payment', ok: dem.payStatus === 'Paid', ok_txt: 'Advance payment received ✓', fail_txt: 'Advance payment not yet received' },
      { label: 'Duplicate Demand', ok: dem.approvalStatus !== 'Rejected', ok_txt: 'No duplicate demand found ✓', fail_txt: 'Duplicate demand detected' },
    ];
    return `
    <div class="page-header">
      <h1>Demand Review</h1>
      <p>Demand ID: <b>${dem.id}</b> — ${dem.society}</p>
    </div>
    <button class="btn btn-gray btn-sm" style="margin-bottom:16px;" onclick="App.navigate('admin-demands')">
      <span class="material-icons">arrow_back</span> Back to Demand List
    </button>

    <!-- Quantity Summary Banner -->
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:12px;
                background:linear-gradient(135deg,#1B5E20,#2E7D32);border-radius:12px;
                padding:20px;margin-bottom:20px;">
      <div style="text-align:center;">
        <div style="font-size:1.5rem;font-weight:700;color:#fff;">${dem.requestedQty} Qt</div>
        <div style="font-size:0.72rem;color:rgba(255,255,255,0.7);">Requested</div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:1.5rem;font-weight:700;color:#A5D6A7;">${dem.approvedQty || 0} Qt</div>
        <div style="font-size:0.72rem;color:rgba(255,255,255,0.7);">Approved</div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:1.5rem;font-weight:700;color:#FFD54F;">${dem.pendingQty} Qt</div>
        <div style="font-size:0.72rem;color:rgba(255,255,255,0.7);">Pending</div>
      </div>
      <div style="text-align:center;">
        <div style="font-size:1.5rem;font-weight:700;color:${avail >= dem.requestedQty ? '#fff' : '#FF8A65'};">${avail} Qt</div>
        <div style="font-size:0.72rem;color:rgba(255,255,255,0.7);">Available Stock</div>
      </div>
      <div style="text-align:center;">
        <span class="badge ${badgeCls(dem.approvalStatus)}" style="font-size:0.82rem;padding:6px 12px;">${dem.approvalStatus}</span>
        <div style="font-size:0.72rem;color:rgba(255,255,255,0.7);margin-top:4px;">Current Status</div>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;">
      <!-- LEFT -->
      <div>
        <div class="card">
          <div class="card-header"><h3><span class="material-icons" style="font-size:18px;vertical-align:middle;color:#4CAF50;">business</span> Society Details</h3></div>
          <div class="card-body" style="display:grid;gap:10px;">
            ${[['Society Name', dem.society], ['Society Code', dem.socCode], ['District', dem.district], ['Total Members', dem.members], ['Season', dem.season], ['Date', dem.date]].map(([l, v]) => `
            <div style="display:flex;gap:8px;border-bottom:1px solid #f5f5f5;padding-bottom:8px;">
              <span style="font-size:0.8rem;color:#757575;width:130px;flex-shrink:0;">${l}</span>
              <span style="font-size:0.85rem;font-weight:500;">${v}</span>
            </div>`).join('')}
          </div>
        </div>
        <div class="card">
          <div class="card-header"><h3><span class="material-icons" style="font-size:18px;vertical-align:middle;color:#4CAF50;">grass</span> Demand Details</h3></div>
          <div class="card-body" style="display:grid;gap:10px;">
            ${[['Demand ID', dem.id], ['Crop', dem.crop], ['Variety', dem.variety],
      ['Requested Qty', dem.requestedQty + ' Quintal'],
      ['Approved Qty', dem.approvedQty ? dem.approvedQty + ' Quintal' : '— Not yet approved'],
      ['Pending Qty', dem.pendingQty + ' Quintal'],
      ['Payment', dem.payStatus]].map(([l, v]) => `
            <div style="display:flex;gap:8px;border-bottom:1px solid #f5f5f5;padding-bottom:8px;">
              <span style="font-size:0.8rem;color:#757575;width:130px;flex-shrink:0;">${l}</span>
              <span style="font-size:0.85rem;font-weight:500;">${v}</span>
            </div>`).join('')}
            ${dem.remarks ? `<div style="background:#FFF8E1;border-radius:8px;padding:10px;font-size:0.8rem;color:#5D4037;margin-top:4px;">
              <b>Remarks:</b> ${dem.remarks}</div>` : ''}
          </div>
        </div>
      </div>
      <!-- RIGHT -->
      <div>
        <div class="card">
          <div class="card-header"><h3><span class="material-icons" style="font-size:18px;vertical-align:middle;color:#4CAF50;">fact_check</span> System Validation Checks</h3></div>
          <div class="card-body" style="display:grid;gap:10px;">
            ${checks.map(c => `
            <div style="display:flex;align-items:center;gap:10px;padding:10px;
                        background:${c.ok ? '#E8F5E9' : '#FFEBEE'};border-radius:8px;
                        border:1px solid ${c.ok ? '#A5D6A7' : '#EF9A9A'};">
              <span class="material-icons" style="color:${c.ok ? '#2E7D32' : '#C62828'};flex-shrink:0;">${c.ok ? 'check_circle' : 'error'}</span>
              <div>
                <div style="font-size:0.83rem;font-weight:600;color:${c.ok ? '#2E7D32' : '#C62828'};">${c.label}</div>
                <div style="font-size:0.75rem;color:#555;">${c.ok ? c.ok_txt : c.fail_txt}</div>
              </div>
            </div>`).join('')}
          </div>
        </div>
        ${dem.approvalStatus === 'Pending' || dem.approvalStatus === 'Hold' ? `
        <div class="card">
          <div class="card-header"><h3><span class="material-icons" style="font-size:18px;vertical-align:middle;color:#4CAF50;">gavel</span> Admin Decision</h3></div>
          <div class="card-body">
            <div style="display:grid;gap:12px;">
              <button class="btn btn-success" style="justify-content:flex-start;padding:12px 16px;"
                onclick="App.quickApproveDemand('${dem.id}');App.navigate('admin-demands')">
                <span class="material-icons">check_circle</span>
                <div style="text-align:left;margin-left:4px;">
                  <div style="font-weight:600;">Full Approve</div>
                  <div style="font-size:0.72rem;opacity:0.85;">Approve entire ${dem.requestedQty} Qt</div>
                </div>
              </button>
              <button class="btn btn-primary" style="justify-content:flex-start;padding:12px 16px;"
                onclick="App.openPartialPopup('${dem.id}')">
                <span class="material-icons">rule</span>
                <div style="text-align:left;margin-left:4px;">
                  <div style="font-weight:600;">Partial Approve</div>
                  <div style="font-size:0.72rem;opacity:0.85;">Approve less than ${dem.requestedQty} Qt</div>
                </div>
              </button>
              <button class="btn btn-warning" style="justify-content:flex-start;padding:12px 16px;background:#9C27B0;"
                onclick="App.openHoldPopup('${dem.id}')">
                <span class="material-icons">pause_circle</span>
                <div style="text-align:left;margin-left:4px;">
                  <div style="font-weight:600;">Put On Hold</div>
                  <div style="font-size:0.72rem;opacity:0.85;">Temporarily pause review</div>
                </div>
              </button>
              <button class="btn btn-danger" style="justify-content:flex-start;padding:12px 16px;"
                onclick="App.openRejectPopup('${dem.id}')">
                <span class="material-icons">cancel</span>
                <div style="text-align:left;margin-left:4px;">
                  <div style="font-weight:600;">Reject Demand</div>
                  <div style="font-size:0.72rem;opacity:0.85;">Decline with reason</div>
                </div>
              </button>
            </div>
          </div>
        </div>` : `
        <div class="card">
          <div class="card-body" style="text-align:center;padding:32px;">
            <span class="material-icons" style="font-size:48px;color:${dem.approvalStatus === 'Approved' ? '#4CAF50' : dem.approvalStatus === 'Rejected' ? '#F44336' : '#9C27B0'};">
              ${dem.approvalStatus === 'Approved' ? 'check_circle' : dem.approvalStatus === 'Rejected' ? 'cancel' : 'rule'}
            </span>
            <h3 style="margin-top:12px;color:#424242;">Status: ${dem.approvalStatus}</h3>
            ${dem.remarks ? `<p style="color:#757575;font-size:0.85rem;margin-top:8px;">${dem.remarks}</p>` : ''}
          </div>
        </div>`}
      </div>
    </div>
    ${this.state.demandActionPopup ? this.renderDemandActionPopup() : ''}`;
  },

  // ============================
  // SCREEN 12: STOCK MANAGEMENT / MIN QTY ALLOCATION
  // ============================
  renderAdminStock() {
    return `
    <div class="page-header"><h1>Stock Management & Quantity Allocation</h1><p>Manage seed inventory and allocate to societies</p></div>
    <div class="stats-grid">
      <div class="stat-card"><div class="stat-icon"><span class="material-icons">inventory_2</span></div><div class="stat-info"><div class="value">2,150 Qt</div><div class="label">Total Available Stock</div></div></div>
      <div class="stat-card blue"><div class="stat-icon"><span class="material-icons">assignment_turned_in</span></div><div class="stat-info"><div class="value">790 Qt</div><div class="label">Total Allocated</div></div></div>
      <div class="stat-card teal"><div class="stat-icon"><span class="material-icons">local_shipping</span></div><div class="stat-info"><div class="value">420 Qt</div><div class="label">Distributed</div></div></div>
      <div class="stat-card orange"><div class="stat-icon"><span class="material-icons">pending</span></div><div class="stat-info"><div class="value">1,360 Qt</div><div class="label">Remaining Stock</div></div></div>
    </div>
    <div class="card">
      <div class="card-header"><h3>Current Stock Inventory</h3>
        <button class="btn btn-primary btn-sm"><span class="material-icons">add</span> Add Stock</button>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Crop</th><th>Variety</th><th>Available (Qt)</th><th>Allocated (Qt)</th><th>Distributed (Qt)</th><th>Balance (Qt)</th></tr></thead>
            <tbody>
              ${this.state.stock.map(s => `<tr>
                <td><b>${s.crop}</b></td><td>${s.variety}</td>
                <td style="color:#2E7D32;font-weight:600;">${s.available}</td>
                <td style="color:#1565C0;font-weight:600;">${s.allocated}</td>
                <td style="color:#E65100;font-weight:600;">${s.distributed}</td>
                <td style="font-weight:600;">${s.available - s.allocated}</td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>Proportional Allocation Calculator</h3></div>
      <div class="card-body">
        <div class="form-grid" style="margin-bottom:20px;">
          <div class="form-group">
            <label>Select Crop</label>
            <select class="form-control"><option>Wheat</option><option>Soybean</option><option>Gram</option><option>Mustard</option></select>
          </div>
          <div class="form-group">
            <label>Select Variety</label>
            <select class="form-control"><option>GW-322</option><option>GW-496</option></select>
          </div>
          <div class="form-group">
            <label>Available Stock (Qt)</label>
            <input type="number" class="form-control" value="850"/>
          </div>
        </div>
        <div class="table-wrap">
          <table>
            <thead><tr><th>Society Name</th><th>Requested Qty (Qt)</th><th>Approved Qty (Qt)</th><th>Allocation %</th><th>Status</th></tr></thead>
            <tbody>
              ${[
        { society: 'Rampur Krishi Samiti', req: 200, approved: 180, pct: '21.2', status: 'Calculated' },
        { society: 'Sehora Kisan Sabha', req: 180, approved: 162, pct: '19.1', status: 'Calculated' },
        { society: 'Patan Krishi Vikas Samiti', req: 220, approved: 198, pct: '23.3', status: 'Calculated' },
        { society: 'Bargaon Beej Samiti', req: 150, approved: 0, pct: '-', status: 'Ineligible (<50 members)' },
      ].map(r => `<tr>
                <td>${r.society}</td>
                <td>${r.req}</td>
                <td style="font-weight:600;color:#2E7D32;">${r.approved || '-'}</td>
                <td>${r.pct}%</td>
                <td><span class="badge ${r.status === 'Calculated' ? 'badge-info' : 'badge-danger'}">${r.status}</span></td>
              </tr>`).join('')}
              <tr style="background:#E8F5E9;font-weight:600;">
                <td>Total</td><td>750 Qt</td><td>540 Qt</td><td>63.5%</td><td>—</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="form-actions" style="margin-top:16px;">
          <button class="btn btn-outline"><span class="material-icons">calculate</span> Calculate Allocation</button>
          <button class="btn btn-warning"><span class="material-icons">save</span> Save Allocation</button>
          <button class="btn btn-primary" onclick="App.showToast('Allocation submitted for dispatch!')"><span class="material-icons">send</span> Submit Allocation</button>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 13: ADMIN DISTRIBUTION
  // ============================
  renderAdminDistribution() {
    return `
    <div class="page-header"><h1>Distribution Management</h1><p>Manage dispatch of seeds to societies</p></div>
    <div class="card">
      <div class="card-header">
        <h3>Dispatch Orders — Rabi 2024-25</h3>
        <button class="btn btn-primary btn-sm" onclick="App.showToast('Dispatch orders generated!')"><span class="material-icons">receipt_long</span> Generate All Orders</button>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead><tr><th>Society Name</th><th>Crop/Variety</th><th>Approved Qty (Qt)</th><th>Dispatch Qty (Qt)</th><th>Dispatch Date</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              ${[
        { society: 'Rampur Krishi Samiti', crop: 'Soybean/JS-335', approved: 120, dispatch: 120, date: '2024-07-01', status: 'Delivered' },
        { society: 'Sehora Kisan Sabha', crop: 'Wheat/GW-322', approved: 162, dispatch: 0, date: '-', status: 'Pending' },
        { society: 'Patan Krishi Vikas Samiti', crop: 'Mustard/Pusa Bold', approved: 198, dispatch: 0, date: '-', status: 'Pending' },
      ].map(d => `<tr>
                <td>${d.society}</td>
                <td>${d.crop}</td>
                <td style="font-weight:600;">${d.approved}</td>
                <td>
                  ${d.status === 'Pending' ? `<input type="number" class="form-control" value="${d.approved}" style="width:90px;padding:6px;"/>` : d.dispatch}
                </td>
                <td>
                  ${d.status === 'Pending' ? `<input type="date" class="form-control" value="${new Date().toISOString().split('T')[0]}" style="width:140px;padding:6px;"/>` : d.date}
                </td>
                <td><span class="badge ${d.status === 'Delivered' ? 'badge-success' : d.status === 'Dispatched' ? 'badge-info' : 'badge-warning'}">${d.status}</span></td>
                <td>
                  <div class="action-btns">
                    ${d.status === 'Pending' ? `<button class="btn btn-primary btn-sm" onclick="App.showToast('Stock dispatched!')"><span class="material-icons" style="font-size:14px;">local_shipping</span> Dispatch</button>` : ''}
                    <button class="btn btn-gray btn-sm" onclick="App.showToast('Order downloaded!')"><span class="material-icons" style="font-size:14px;">download</span></button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  // ============================
  // SCREEN 15: ADMIN REPORTS
  // ============================
  renderAdminReports() {
    return `
    <div class="page-header"><h1>Reports & Analytics</h1><p>Comprehensive reports for demand, stock and distribution</p></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;margin-bottom:20px;">
      ${[
        { icon: 'location_city', title: 'District Wise Demand Report', desc: 'Crop demand aggregated by district', color: '#4CAF50' },
        { icon: 'grass', title: 'Crop Wise Demand Report', desc: 'Total demand per crop and variety', color: '#2196F3' },
        { icon: 'inventory_2', title: 'Stock Report', desc: 'Current stock, allocations and balance', color: '#FF9800' },
        { icon: 'assignment_turned_in', title: 'Allocation Report', desc: 'Proportional allocation summary', color: '#9C27B0' },
        { icon: 'local_shipping', title: 'Distribution Report', desc: 'Society-wise dispatch and delivery', color: '#00BCD4' },
        { icon: 'group', title: 'Society Member Report', desc: 'Member count and eligibility status', color: '#F44336' },
      ].map(r => `
      <div class="card" style="border-top:4px solid ${r.color};">
        <div class="card-body">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">
            <div style="width:44px;height:44px;border-radius:10px;background:${r.color}22;display:flex;align-items:center;justify-content:center;">
              <span class="material-icons" style="color:${r.color};font-size:24px;">${r.icon}</span>
            </div>
            <div><h4 style="font-size:0.9rem;font-weight:600;">${r.title}</h4><p style="font-size:0.78rem;color:#757575;">${r.desc}</p></div>
          </div>
          <div style="display:flex;gap:8px;">
            <button class="btn btn-danger btn-sm" style="flex:1;" onclick="App.showToast('PDF report generated!')"><span class="material-icons" style="font-size:14px;">picture_as_pdf</span> PDF</button>
            <button class="btn btn-success btn-sm" style="flex:1;" onclick="App.showToast('Excel report generated!')"><span class="material-icons" style="font-size:14px;">grid_on</span> Excel</button>
          </div>
        </div>
      </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-header"><h3>District Wise Demand Summary</h3></div>
      <div class="card-body">
        ${[{ label: 'Chhindwara', pct: 82, val: '680 Qt' }, { label: 'Seoni', pct: 65, val: '540 Qt' }, { label: 'Narsinghpur', pct: 48, val: '400 Qt' }, { label: 'Betul', pct: 35, val: '290 Qt' }, { label: 'Balaghat', pct: 22, val: '180 Qt' }].map(c => `
        <div class="chart-bar-group" style="margin-bottom:12px;">
          <span class="chart-label">${c.label}</span>
          <div class="chart-bar-bg"><div class="chart-bar" style="width:${c.pct}%"></div></div>
          <span class="chart-val">${c.val}</span>
        </div>`).join('')}
      </div>
    </div>`;
  },

  // ============================
  // PROFILE PAGE
  // ============================
  renderProfile() {
    const u = this.state.currentUser;
    const isAdmin = this.state.currentRole === 'admin';
    return `
    <div class="page-header"><h1>My Profile</h1><p>Manage your account settings</p></div>
    <div style="display:grid;grid-template-columns:300px 1fr;gap:20px;align-items:start;">
      <div class="card" style="text-align:center;">
        <div class="card-body">
          <div style="width:80px;height:80px;border-radius:50%;background:#4CAF50;display:flex;align-items:center;justify-content:center;color:#fff;font-size:2rem;font-weight:600;margin:0 auto 16px;">${u.initials}</div>
          <h3 style="font-size:1rem;font-weight:600;">${u.name}</h3>
          <p style="font-size:0.82rem;color:#666;margin-top:4px;">${u.role}</p>
          <span class="badge badge-success" style="margin-top:8px;">Active</span>
          <div style="margin-top:16px;"><button class="btn btn-outline btn-sm"><span class="material-icons" style="font-size:14px;">photo_camera</span> Change Photo</button></div>
        </div>
      </div>
      <div class="card">
        <div class="card-header"><h3>Account Details</h3></div>
        <div class="card-body">
          <div class="form-grid">
            <div class="form-group"><label>Full Name</label><input type="text" class="form-control" value="${u.name}"/></div>
            <div class="form-group"><label>Username</label><input type="text" class="form-control" value="${isAdmin ? 'beejsangh_admin' : 'ramesh.verma'}" readonly style="background:#f5f5f5;"/></div>
            <div class="form-group"><label>Mobile Number</label><input type="text" class="form-control" value="9876543200"/></div>
            <div class="form-group"><label>Email</label><input type="email" class="form-control" value="${isAdmin ? 'admin@beejsangh.mp.gov.in' : 'ramesh@rampur.mp.gov.in'}"/></div>
            ${!isAdmin ? `<div class="form-group"><label>Society Code</label><input type="text" class="form-control" value="SOC-001" readonly style="background:#f5f5f5;"/></div>` : ''}
            <div class="form-group"><label>Role</label><input type="text" class="form-control" value="${u.role}" readonly style="background:#f5f5f5;"/></div>
          </div>
          <div class="form-actions" style="margin-top:8px;">
            <button class="btn btn-primary" onclick="App.showToast('Profile updated!')"><span class="material-icons">save</span> Update Profile</button>
            <button class="btn btn-outline"><span class="material-icons">lock</span> Change Password</button>
          </div>
        </div>
      </div>
    </div>`;
  },

  // ============================================================
  // AVAILABLE STOCK PAGE
  // ============================================================
  renderSocAvailableStock() {
    const rs = this.state.receivedStock;
    const totalAlloc = rs.reduce((s, r) => s + r.allocatedQty, 0);
    const totalDist = rs.reduce((s, r) => s + r.distributedQty, 0);
    const totalBal = totalAlloc - totalDist;
    return `
    <div class="page-header">
      <h1>Available Stock</h1>
      <p>Seed stock received from Beej Sangh — Rampur Krishi Samiti (SOC-001)</p>
    </div>
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr));margin-bottom:24px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">inventory_2</span></div>
        <div class="stat-info">
          <div class="value">${totalAlloc} Qt</div>
          <div class="label">Total Allocated Stock</div>
        </div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info">
          <div class="value">${totalDist} Qt</div>
          <div class="label">Distributed Stock</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">storefront</span></div>
        <div class="stat-info">
          <div class="value">${totalBal} Qt</div>
          <div class="label">Available Balance</div>
        </div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">pie_chart</span></div>
        <div class="stat-info">
          <div class="value">${totalAlloc > 0 ? Math.round(totalDist / totalAlloc * 100) : 0}%</div>
          <div class="label">Distribution Progress</div>
        </div>
      </div>
    </div>
    ${totalBal > 0 ? `
    <div class="alert alert-success">
      <span class="material-icons">check_circle</span>
      <div>You have <b>${totalBal} Quintal</b> of seed available for distribution to members.
        <a href="#" onclick="App.navigate('soc-member-distribution');return false;" style="color:#1B5E20;font-weight:600;margin-left:8px;">
          → Distribute Now
        </a>
      </div>
    </div>` : `
    <div class="alert alert-warning">
      <span class="material-icons">warning</span>
      <div>No stock available. Please wait for Beej Sangh to dispatch allocated seed.</div>
    </div>`}
    <div class="card">
      <div class="card-header">
        <h3>Stock Details — Crop & Variety Wise</h3>
        <button class="btn btn-primary btn-sm" onclick="App.navigate('soc-member-distribution')">
          <span class="material-icons">agriculture</span> Distribute to Members
        </button>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Crop</th><th>Variety</th><th>Season</th>
                <th>Allocated (Qt)</th><th>Distributed (Qt)</th>
                <th>Remaining (Qt)</th><th>Progress</th><th>Received On</th>
              </tr>
            </thead>
            <tbody>
              ${rs.map(r => {
      const bal = r.allocatedQty - r.distributedQty;
      const pct = r.allocatedQty > 0 ? Math.round(r.distributedQty / r.allocatedQty * 100) : 0;
      return `<tr>
                  <td><b>${r.crop}</b></td>
                  <td>${r.variety}</td>
                  <td>${r.season}</td>
                  <td style="color:#1565C0;font-weight:600;">${r.allocatedQty}</td>
                  <td style="color:#2E7D32;font-weight:600;">${r.distributedQty}</td>
                  <td style="color:${bal > 0 ? '#E65100' : '#757575'};font-weight:600;">${bal}</td>
                  <td style="min-width:120px;">
                    <div style="display:flex;align-items:center;gap:6px;">
                      <div style="flex:1;height:8px;background:#E0E0E0;border-radius:4px;overflow:hidden;">
                        <div style="width:${pct}%;height:100%;background:#4CAF50;border-radius:4px;"></div>
                      </div>
                      <span style="font-size:0.75rem;font-weight:600;">${pct}%</span>
                    </div>
                  </td>
                  <td>${r.receivedDate}</td>
                </tr>`;
    }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>Stock Balance Timeline</h3></div>
      <div class="card-body">
        ${rs.map(r => {
      const bal = r.allocatedQty - r.distributedQty;
      const pct = r.allocatedQty > 0 ? Math.round(r.distributedQty / r.allocatedQty * 100) : 0;
      return `
          <div style="margin-bottom:16px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <span style="font-weight:600;font-size:0.88rem;">${r.crop} — ${r.variety}</span>
              <span style="font-size:0.8rem;color:#666;">${r.distributedQty} / ${r.allocatedQty} Qt distributed</span>
            </div>
            <div style="background:#E8F5E9;border-radius:6px;height:14px;overflow:hidden;position:relative;">
              <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#4CAF50,#2E7D32);border-radius:6px;transition:width 0.6s;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:4px;">
              <span style="font-size:0.72rem;color:#4CAF50;">Distributed: ${r.distributedQty} Qt</span>
              <span style="font-size:0.72rem;color:#E65100;">Remaining: ${bal} Qt</span>
            </div>
          </div>`;
    }).join('')}
      </div>
    </div>`;
  },

  // ============================================================
  // MEMBER DISTRIBUTION PAGE
  // ============================================================
  // MEMBER DISTRIBUTION PAGE — 2-step: Select Member → Allot Seed
  // ============================================================
  renderSocMemberDistribution() {
    const rs = this.state.receivedStock;
    const totalAvail = rs.reduce((s, r) => s + (r.allocatedQty - r.distributedQty), 0);
    const popup = this.state.distributionPopup;
    // Step 2: If a member is selected and we're in allot mode, show allotment form
    if (this.state.selectedMemberForDist) {
      return this.renderAllotSeedForm(totalAvail, rs);
    }
    return `
    <div class="page-header">
      <h1>Member Distribution</h1>
      <p>Allocate seed from available stock to registered society members</p>
    </div>
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));margin-bottom:20px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">inventory_2</span></div>
        <div class="stat-info"><div class="value">${rs.reduce((s, r) => s + r.allocatedQty, 0)} Qt</div><div class="label">Total Allocated</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">storefront</span></div>
        <div class="stat-info"><div class="value">${totalAvail} Qt</div><div class="label">Available to Distribute</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info"><div class="value">${rs.reduce((s, r) => s + r.distributedQty, 0)} Qt</div><div class="label">Already Distributed</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">group</span></div>
        <div class="stat-info"><div class="value">${this.state.members.filter(m => m.status === 'Active').length}</div><div class="label">Active Members</div></div>
      </div>
    </div>
    ${totalAvail <= 0 ? `
    <div class="alert alert-danger">
      <span class="material-icons">error</span>
      <div><b>No stock available.</b> All allocated seed has been distributed or no stock has been received yet.</div>
    </div>` : `
    <div class="alert alert-info">
      <span class="material-icons">info</span>
      <div><b>${totalAvail} Quintal</b> available. Select a member below and enter the quantity to distribute.</div>
    </div>`}
    <div class="search-bar">
      <div class="search-field">
        <label>Member Name</label>
        <input type="text" class="form-control" id="filter-name" placeholder="Search by name..." oninput="App.filterDistMembers()"/>
      </div>
      <div class="search-field">
        <label>Village</label>
        <input type="text" class="form-control" id="filter-village" placeholder="Search by village..." oninput="App.filterDistMembers()"/>
      </div>
      <div class="search-field">
        <label>Status</label>
        <select class="form-control" id="filter-status" onchange="App.filterDistMembers()">
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Distributed">Distributed</option>
        </select>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <h3>Select Member to Distribute Seed</h3>
        <span class="badge badge-info">${this.state.members.filter(m => m.status === 'Active').length} Active Members</span>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table id="dist-member-table">
            <thead>
              <tr>
                <th>Member ID</th>
                <th>Member Name</th>
                <th>Village</th>
                <th>Land (Ha)</th>
                <th>Category</th>
                <th>Already Received</th>
                <th>Eligibility</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${this.state.members.filter(m => m.status === 'Active').map(m => {
      const alreadyDist = this.state.distributionRecords
        .filter(r => r.memberId === m.id)
        .reduce((s, r) => s + r.qty, 0);
      const eligible = totalAvail > 0;
      return `<tr id="mrow-${m.id}" style="${alreadyDist > 0 ? 'background:#F1F8E9;' : ''}">
                  <td><b>${m.id}</b></td>
                  <td>
                    <div style="font-weight:500;">${m.name}</div>
                    <div style="font-size:0.75rem;color:#757575;">${m.father}</div>
                  </td>
                  <td>${m.village}</td>
                  <td>${m.totalLand} Ha</td>
                  <td><span class="badge badge-gray">${m.category}</span></td>
                  <td>${alreadyDist > 0
          ? `<span style="color:#2E7D32;font-weight:600;">${alreadyDist} Qt</span>`
          : '<span style="color:#bbb;">—</span>'}</td>
                  <td>${eligible
          ? '<span style="color:#2E7D32;font-weight:600;font-size:0.8rem;">✓ Eligible</span>'
          : '<span style="color:#C62828;font-weight:600;font-size:0.8rem;">✗ No Stock</span>'}</td>
                  <td>
                    <button class="btn btn-primary btn-sm" ${!eligible ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}
                      onclick="App.openDistPopup('${m.id}','${m.name}','${m.village}')">
                      <span class="material-icons" style="font-size:14px;">agriculture</span> Distribute
                    </button>
                  </td>
                </tr>`;
    }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    ${popup ? this.renderDistPopup(popup) : ''}`;
  },

  filterDistMembers() {
    const name = (document.getElementById('filter-name')?.value || '').toLowerCase();
    const village = (document.getElementById('filter-village')?.value || '').toLowerCase();
    document.querySelectorAll('#dist-member-table tbody tr').forEach(row => {
      const text = row.innerText.toLowerCase();
      const show = (!name || text.includes(name)) && (!village || text.includes(village));
      row.style.display = show ? '' : 'none';
    });
  },

  openDistPopup(memberId, memberName, village) {
    const rs = this.state.receivedStock;
    if (!rs.length) { this.showToast('No stock available!'); return; }
    this.state.distributionPopup = {
      memberId, memberName, village,
      crop: rs[0].crop,
      variety: rs[0].variety,
      stockId: rs[0].id,
      maxQty: rs[0].allocatedQty - rs[0].distributedQty,
      qty: ''
    };
    this.render();
  },

  renderDistPopup(p) {
    const rs = this.state.receivedStock;
    return `
    <div class="modal-overlay" onclick="if(event.target===this)App.closeDistPopup()">
      <div class="modal-box">
        <div class="modal-header">
          <h3>🌾 Distribute Seed to Member</h3>
          <button class="modal-close" onclick="App.closeDistPopup()">✕</button>
        </div>
        <div class="modal-body">
          <div style="background:#E8F5E9;border-radius:8px;padding:14px;margin-bottom:18px;display:flex;align-items:center;gap:12px;">
            <div style="width:44px;height:44px;background:#4CAF50;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#fff;font-size:1.2rem;font-weight:700;flex-shrink:0;">
              ${p.memberName.charAt(0)}
            </div>
            <div>
              <div style="font-weight:600;font-size:0.95rem;">${p.memberName}</div>
              <div style="font-size:0.8rem;color:#555;">Member ID: ${p.memberId} &nbsp;|&nbsp; Village: ${p.village}</div>
            </div>
          </div>
          <div class="form-group">
            <label>Select Crop *</label>
            <select class="form-control" id="pop-crop" onchange="App.updatePopupStock()">
              ${rs.map(r => `<option value="${r.id}" ${r.id === p.stockId ? 'selected' : ''}>${r.crop} — ${r.variety} (Available: ${r.allocatedQty - r.distributedQty} Qt)</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Available Stock</label>
            <input type="text" class="form-control" id="pop-avail" value="${p.maxQty} Quintal" readonly style="background:#f5f5f5;color:#2E7D32;font-weight:600;"/>
          </div>
          <div class="form-group">
            <label>Quantity to Distribute (Quintal) *</label>
            <input type="number" class="form-control" id="pop-qty" placeholder="Enter quantity"
              min="0.1" max="${p.maxQty}" step="0.1" value="${p.qty}"
              oninput="App.validatePopupQty(this.value, ${p.maxQty})"/>
            <div id="pop-qty-msg" style="font-size:0.78rem;margin-top:4px;"></div>
          </div>
          <div class="form-group">
            <label>Distribution Date</label>
            <input type="date" class="form-control" id="pop-date" value="${new Date().toISOString().split('T')[0]}"/>
          </div>
          <div class="form-group">
            <label>Remarks (Optional)</label>
            <input type="text" class="form-control" id="pop-remarks" placeholder="Any remarks..."/>
          </div>
          <div style="background:#FFF8E1;border:1px solid #FFD54F;border-radius:8px;padding:10px 14px;font-size:0.8rem;color:#5D4037;">
            <b>⚠ Validation:</b> Quantity cannot exceed available stock of <b>${p.maxQty} Qt</b>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-gray" onclick="App.closeDistPopup()">Cancel</button>
          <button class="btn btn-primary" onclick="App.confirmDistribution()">
            <span class="material-icons" style="font-size:16px;">check_circle</span> Confirm Distribution
          </button>
        </div>
      </div>
    </div>`;
  },

  validatePopupQty(val, max) {
    const msg = document.getElementById('pop-qty-msg');
    if (!msg) return;
    const v = parseFloat(val);
    if (isNaN(v) || v <= 0) {
      msg.style.color = '#C62828';
      msg.textContent = '⚠ Please enter a valid quantity.';
    } else if (v > max) {
      msg.style.color = '#C62828';
      msg.textContent = `⚠ Exceeds available stock of ${max} Qt.`;
    } else {
      msg.style.color = '#2E7D32';
      msg.textContent = `✓ Valid quantity. ${(max - v).toFixed(1)} Qt will remain after distribution.`;
    }
  },

  updatePopupStock() {
    const sel = document.getElementById('pop-crop');
    if (!sel) return;
    const stockId = sel.value;
    const rs = this.state.receivedStock.find(r => r.id === stockId);
    if (!rs) return;
    const avail = rs.allocatedQty - rs.distributedQty;
    const availEl = document.getElementById('pop-avail');
    const qtyEl = document.getElementById('pop-qty');
    if (availEl) availEl.value = avail + ' Quintal';
    if (qtyEl) qtyEl.max = avail;
    if (this.state.distributionPopup) {
      this.state.distributionPopup.stockId = stockId;
      this.state.distributionPopup.maxQty = avail;
      this.state.distributionPopup.crop = rs.crop;
      this.state.distributionPopup.variety = rs.variety;
    }
  },

  closeDistPopup() {
    this.state.distributionPopup = null;
    this.render();
  },

  confirmDistribution() {
    const p = this.state.distributionPopup;
    if (!p) return;
    const qtyEl = document.getElementById('pop-qty');
    const qty = parseFloat(qtyEl?.value);
    const date = document.getElementById('pop-date')?.value || new Date().toISOString().split('T')[0];
    if (!qty || qty <= 0) { this.showToast('Please enter a valid quantity'); return; }
    if (qty > p.maxQty) { this.showToast('Quantity exceeds available stock!'); return; }

    const stockRow = this.state.receivedStock.find(r => r.id === p.stockId);
    if (stockRow) stockRow.distributedQty = +(stockRow.distributedQty + qty).toFixed(2);

    const rNo = 'RCP-' + String(this.state.distributionRecords.length + 1).padStart(3, '0');
    const record = {
      receiptNo: rNo,
      memberId: p.memberId,
      memberName: p.memberName,
      village: p.village,
      crop: stockRow ? stockRow.crop : p.crop,
      variety: stockRow ? stockRow.variety : p.variety,
      qty,
      date,
      status: 'Completed',
      stockId: p.stockId,
      societyName: 'Rampur Krishi Samiti',
      societyCode: 'SOC-001',
    };
    this.state.distributionRecords.push(record);
    this.state.distributionPopup = null;
    this.state.receiptPopup = record;
    this.render();
  },

  // ============================================================
  // RECEIPT MODAL — shown right after confirmDistribution
  // ============================================================
  renderReceiptModal(rec) {
    return `
    <div class="modal-overlay" onclick="if(event.target===this)App.closeReceipt()">
      <div class="modal-box" style="max-width:520px;">
        <div class="modal-header">
          <h3>🌾 Distribution Receipt</h3>
          <button class="modal-close" onclick="App.closeReceipt()">✕</button>
        </div>
        <div class="modal-body" style="padding:0;">
          <div class="receipt-card">
            <div class="receipt-header">
              <div>
                <div class="rh-title">SEED DISTRIBUTION RECEIPT</div>
                <div class="rh-sub">Beej Sangh Procurement Portal — MP Govt.</div>
              </div>
              <div class="rh-no">${rec.receiptNo}</div>
            </div>
            <div class="receipt-body">
              <div class="receipt-row">
                <span class="rl">Receipt No.</span>
                <span class="rv">${rec.receiptNo}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Date</span>
                <span class="rv">${rec.date}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Society Name</span>
                <span class="rv">${rec.societyName}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Society Code</span>
                <span class="rv">${rec.societyCode}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Member ID</span>
                <span class="rv">${rec.memberId}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Member Name</span>
                <span class="rv">${rec.memberName}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Village</span>
                <span class="rv">${rec.village}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Crop</span>
                <span class="rv">${rec.crop}</span>
              </div>
              <div class="receipt-row">
                <span class="rl">Variety</span>
                <span class="rv">${rec.variety}</span>
              </div>
              <div class="receipt-total">
                <span class="rt-label">Quantity Distributed</span>
                <span class="rt-val">${rec.qty} Quintal</span>
              </div>
            </div>
            <div class="receipt-footer">
              ✓ Distribution Completed &nbsp;|&nbsp; Digitally Generated &nbsp;|&nbsp; No Signature Required
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn btn-gray" onclick="App.closeReceipt()">Close</button>
          <button class="btn btn-outline" onclick="App.showToast('Receipt downloaded!')">
            <span class="material-icons" style="font-size:16px;">download</span> Download PDF
          </button>
          <button class="btn btn-primary" onclick="App.showToast('Sent to printer!')">
            <span class="material-icons" style="font-size:16px;">print</span> Print Receipt
          </button>
        </div>
      </div>
    </div>`;
  },

  closeReceipt() {
    this.state.receiptPopup = null;
    this.navigate('soc-dist-register');
  },

  // ============================================================
  // DISTRIBUTION REGISTER PAGE
  // ============================================================
  renderSocDistRegister() {
    const records = this.state.distributionRecords;
    const receipt = this.state.receiptPopup;
    return `
    <div class="page-header">
      <h1>Distribution Register</h1>
      <p>Complete record of all seed distributions to members</p>
    </div>
    ${receipt ? this.renderReceiptModal(receipt) : ''}
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));margin-bottom:20px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">receipt_long</span></div>
        <div class="stat-info">
          <div class="value">${records.length}</div>
          <div class="label">Total Distributions</div>
        </div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info">
          <div class="value">${records.filter(r => r.status === 'Completed').length}</div>
          <div class="label">Completed</div>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">grass</span></div>
        <div class="stat-info">
          <div class="value">${records.reduce((s, r) => s + r.qty, 0).toFixed(1)} Qt</div>
          <div class="label">Total Qty Distributed</div>
        </div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">group</span></div>
        <div class="stat-info">
          <div class="value">${new Set(records.map(r => r.memberId)).size}</div>
          <div class="label">Members Served</div>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <h3>All Distribution Records</h3>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-primary btn-sm" onclick="App.navigate('soc-member-distribution')">
            <span class="material-icons" style="font-size:14px;">add</span> New Distribution
          </button>
          <button class="btn btn-outline btn-sm" onclick="App.showToast('Excel downloaded!')">
            <span class="material-icons" style="font-size:14px;">grid_on</span> Export
          </button>
        </div>
      </div>
      <div class="card-body" style="padding:0;">
        ${records.length === 0 ? `
        <div style="padding:48px;text-align:center;color:#9E9E9E;">
          <span class="material-icons" style="font-size:48px;display:block;margin-bottom:12px;">inbox</span>
          <p style="font-size:0.95rem;">No distributions yet.</p>
          <button class="btn btn-primary" style="margin-top:16px;" onclick="App.navigate('soc-member-distribution')">
            <span class="material-icons">agriculture</span> Start Distributing
          </button>
        </div>` : `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Receipt No.</th>
                <th>Member Name</th>
                <th>Village</th>
                <th>Crop</th>
                <th>Variety</th>
                <th>Quantity (Qt)</th>
                <th>Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${records.slice().reverse().map(r => `
              <tr>
                <td><b style="color:#2E7D32;">${r.receiptNo}</b></td>
                <td>
                  <div style="font-weight:500;">${r.memberName}</div>
                  <div style="font-size:0.72rem;color:#757575;">${r.memberId}</div>
                </td>
                <td>${r.village}</td>
                <td>${r.crop}</td>
                <td>${r.variety}</td>
                <td><b>${r.qty}</b> Qt</td>
                <td>${r.date}</td>
                <td>
                  <span class="badge ${r.status === 'Completed' ? 'badge-success' : 'badge-warning'}">
                    ${r.status === 'Completed' ? '✓ ' : ''} ${r.status}
                  </span>
                </td>
                <td>
                  <div class="action-btns">
                    <button class="btn btn-info btn-sm" onclick="App.viewReceipt('${r.receiptNo}')">
                      <span class="material-icons" style="font-size:14px;">visibility</span> View
                    </button>
                    <button class="btn btn-gray btn-sm" onclick="App.showToast('Printing receipt ${r.receiptNo}...')">
                      <span class="material-icons" style="font-size:14px;">print</span>
                    </button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`}
      </div>
    </div>`;
  },

  viewReceipt(receiptNo) {
    const r = this.state.distributionRecords.find(x => x.receiptNo === receiptNo);
    if (!r) return;
    this.state.receiptPopup = r;
    this.render();
  },

  // ============================================================
  // RENDER PAGE — override to show receipt modal on top
  // ============================================================
  renderPage() {
    const page = this.state.currentPage;
    // Show receipt success screen after confirmDistribution
    if (this.state.receiptPopup && page === 'soc-member-distribution') {
      return this.renderSocDistRegister();
    }
    switch (page) {
      case 'dashboard': return this.renderDashboard();
      case 'add-member': return this.renderAddMember();
      case 'member-list': return this.renderMemberList();
      case 'raise-demand': return this.renderRaiseDemand();
      case 'demand-preview': return this.renderDemandPreview();
      case 'payment': return this.renderPayment();
      case 'demand-history': return this.renderDemandHistory();
      case 'seed-allocation': return this.renderSeedAllocation();
      case 'distribution-register': return this.renderDistributionRegister();
      case 'payment-history': return this.renderPaymentHistory();
      case 'society-reports': return this.renderSocietyReports();
      case 'admin-dashboard': return this.renderAdminDashboard();
      case 'admin-societies': return this.renderAdminSocieties();
      case 'admin-demands': return this.renderAdminDemands();
      case 'demand-review': return this.renderDemandReview();
      case 'admin-stock': return this.renderAdminStock();
      case 'admin-distribution': return this.renderAdminDistribution();
      case 'admin-reports': return this.renderAdminReports();
      case 'profile': return this.renderProfile();
      // ── Admin Distribution Management ──
      case 'admin-society-allocation': return this.renderAdminSocietyAllocation();
      case 'admin-dispatch-orders': return this.renderAdminDispatchOrders();
      case 'admin-dist-tracking': return this.renderAdminDistTracking();
      // ── Society Seed Distribution Workflow ──
      case 'soc-available-stock': return this.renderSocAvailableStock();
      case 'soc-member-distribution': return this.renderSocMemberDistribution();
      case 'soc-dist-register': return this.renderSocDistRegister();
      default: return '<p>Page not found</p>';
    }
  },

  bindEvents() {
    // Events are handled inline via onclick attributes
    // Draw CAPTCHA canvas after login page is injected into DOM
    if (this.state.currentPage === 'login' &&
      document.getElementById('captcha-canvas-wrap')) {
      BeejCaptcha.render();
    }
  },

  // ============================================================
  // ADMIN — Society Allocation Screen
  // ============================================================
  renderAdminSocietyAllocation() {
    const allocs = this.state.societyAllocations;
    const totalReq = allocs.reduce((s, a) => s + a.requestedQty, 0);
    const totalAlloc = allocs.reduce((s, a) => s + a.allocatedQty, 0);
    const statusColor = s => s === 'Dispatched' ? 'badge-info' : s === 'Approved' ? 'badge-success' : s === 'Pending' ? 'badge-warning' : 'badge-gray';
    return `
    <div class="page-header">
      <h1>Society Allocation</h1>
      <p>Allocate approved seed stock to registered societies</p>
    </div>
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));margin-bottom:20px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">receipt_long</span></div>
        <div class="stat-info"><div class="value">${allocs.length}</div><div class="label">Total Demands</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">pending</span></div>
        <div class="stat-info"><div class="value">${allocs.filter(a => a.status === 'Pending').length}</div><div class="label">Pending Allocation</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">grass</span></div>
        <div class="stat-info"><div class="value">${totalReq} Qt</div><div class="label">Total Requested</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info"><div class="value">${totalAlloc} Qt</div><div class="label">Total Allocated</div></div>
      </div>
    </div>
    <div class="card">
      <div class="card-header">
        <h3>Society Allocation Table</h3>
        <button class="btn btn-primary btn-sm" onclick="App.navigate('admin-dispatch-orders')">
          <span class="material-icons" style="font-size:14px;">local_shipping</span> View Dispatch Orders
        </button>
      </div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Society Name</th><th>Crop</th><th>Variety</th>
                <th>Requested (Qt)</th><th>Approved (Qt)</th>
                <th>Available Stock</th><th>Allocate Qty</th>
                <th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${allocs.map(a => `
              <tr>
                <td>
                  <div style="font-weight:500;">${a.society}</div>
                  <div style="font-size:0.72rem;color:#757575;">${a.socCode} | ${a.season}</div>
                </td>
                <td>${a.crop}</td><td>${a.variety}</td>
                <td>${a.requestedQty}</td><td style="font-weight:600;">${a.approvedQty}</td>
                <td style="color:#1565C0;font-weight:600;">${a.availableStock} Qt</td>
                <td>
                  ${a.status === 'Pending' || a.status === 'Approved' ? `
                  <input type="number" class="qty-input" id="alloc-qty-${a.id}"
                    value="${a.allocatedQty || ''}" placeholder="Qt"
                    min="1" max="${a.approvedQty}"
                    onchange="App.updateAllocQty('${a.id}',this.value,${a.approvedQty})"/>` :
        `<span style="font-weight:600;color:#2E7D32;">${a.allocatedQty} Qt</span>`}
                </td>
                <td><span class="badge ${statusColor(a.status)}">${a.status}</span></td>
                <td>
                  <div class="action-btns">
                    ${a.status === 'Pending' ? `
                    <button class="btn btn-success btn-sm" onclick="App.saveAllocation('${a.id}')">
                      <span class="material-icons" style="font-size:13px;">save</span> Save
                    </button>
                    <button class="btn btn-primary btn-sm" onclick="App.approveAllocation('${a.id}')">
                      <span class="material-icons" style="font-size:13px;">check</span> Approve
                    </button>` : ''}
                    ${a.status === 'Approved' ? `
                    <button class="btn btn-info btn-sm" onclick="App.generateDispatch('${a.id}')">
                      <span class="material-icons" style="font-size:13px;">local_shipping</span> Dispatch
                    </button>` : ''}
                    ${a.status === 'Dispatched' ? `
                    <span style="font-size:0.78rem;color:#1565C0;">✓ Order Generated</span>` : ''}
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
  },

  updateAllocQty(id, val, max) {
    const a = this.state.societyAllocations.find(x => x.id === id);
    if (!a) return;
    const v = parseFloat(val);
    const el = document.getElementById(`alloc-qty-${id}`);
    if (v > max) {
      if (el) { el.classList.add('error'); el.value = max; }
      this.showToast(`Cannot exceed approved qty of ${max} Qt`);
      a.allocatedQty = max;
    } else {
      if (el) el.classList.remove('error');
      a.allocatedQty = v || 0;
    }
  },

  saveAllocation(id) {
    const el = document.getElementById(`alloc-qty-${id}`);
    const qty = parseFloat(el?.value);
    if (!qty || qty <= 0) { this.showToast('Enter a valid quantity first'); return; }
    const a = this.state.societyAllocations.find(x => x.id === id);
    if (a) { a.allocatedQty = qty; }
    this.showToast('Allocation saved!');
    this.render();
  },

  approveAllocation(id) {
    const a = this.state.societyAllocations.find(x => x.id === id);
    if (!a) return;
    const el = document.getElementById(`alloc-qty-${id}`);
    const qty = parseFloat(el?.value || a.allocatedQty);
    if (!qty || qty <= 0) { this.showToast('Please enter allocation quantity first'); return; }
    if (qty > a.availableStock) { this.showToast('Quantity exceeds available stock!'); return; }
    a.allocatedQty = qty; a.status = 'Approved';
    this.showToast(`Allocation approved for ${a.society}`);
    this.render();
  },

  generateDispatch(allocId) {
    const a = this.state.societyAllocations.find(x => x.id === allocId);
    if (!a) return;
    const existing = this.state.dispatchOrders.find(d => d.allocId === allocId);
    if (existing) { this.showToast('Dispatch order already exists!'); this.navigate('admin-dispatch-orders'); return; }
    const newId = 'DO-2024-00' + (this.state.dispatchOrders.length + 1);
    this.state.dispatchOrders.push({
      id: newId, society: a.society, crop: a.crop, variety: a.variety,
      qty: a.allocatedQty, dispatchDate: new Date().toISOString().split('T')[0],
      vehicleNo: '', status: 'Pending', allocId,
    });
    a.status = 'Dispatched';
    this.showToast(`Dispatch order ${newId} created!`);
    this.navigate('admin-dispatch-orders');
  },

  // ============================================================
  // ADMIN — Dispatch Orders Screen
  // ============================================================
  renderAdminDispatchOrders() {
    const orders = this.state.dispatchOrders;
    const statusCls = s => s === 'Received' ? 'dsp-received' : s === 'Dispatched' ? 'dsp-dispatched' : 'dsp-pending';
    return `
    <div class="page-header">
      <h1>Dispatch Orders</h1>
      <p>Manage and track seed dispatch to societies</p>
    </div>
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr));margin-bottom:20px;">
      <div class="stat-card"><div class="stat-icon"><span class="material-icons">receipt_long</span></div>
        <div class="stat-info"><div class="value">${orders.length}</div><div class="label">Total Orders</div></div></div>
      <div class="stat-card orange"><div class="stat-icon"><span class="material-icons">pending</span></div>
        <div class="stat-info"><div class="value">${orders.filter(o => o.status === 'Pending').length}</div><div class="label">Pending</div></div></div>
      <div class="stat-card blue"><div class="stat-icon"><span class="material-icons">local_shipping</span></div>
        <div class="stat-info"><div class="value">${orders.filter(o => o.status === 'Dispatched').length}</div><div class="label">Dispatched</div></div></div>
      <div class="stat-card teal"><div class="stat-icon"><span class="material-icons">check_circle</span></div>
        <div class="stat-info"><div class="value">${orders.filter(o => o.status === 'Received').length}</div><div class="label">Received</div></div></div>
    </div>
    <div class="card">
      <div class="card-header">
        <h3>Dispatch Order List</h3>
        <button class="btn btn-outline btn-sm" onclick="App.navigate('admin-society-allocation')">
          ← Back to Allocation
        </button>
      </div>
      <div class="card-body" style="padding:0;">
        ${orders.length === 0 ? `
        <div style="padding:48px;text-align:center;color:#9E9E9E;">
          <span class="material-icons" style="font-size:48px;display:block;margin-bottom:12px;">local_shipping</span>
          <p>No dispatch orders yet.</p>
          <button class="btn btn-primary" style="margin-top:12px;" onclick="App.navigate('admin-society-allocation')">
            Create Allocation First
          </button>
        </div>` : `
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Dispatch Order No.</th><th>Society Name</th><th>Crop / Variety</th>
                <th>Quantity (Qt)</th><th>Dispatch Date</th>
                <th>Vehicle No.</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${orders.map(o => `
              <tr>
                <td><b style="color:#2E7D32;">${o.id}</b></td>
                <td>${o.society}</td>
                <td>${o.crop} / ${o.variety}</td>
                <td style="font-weight:600;">${o.qty} Qt</td>
                <td>${o.dispatchDate}</td>
                <td>
                  ${o.status === 'Pending'
        ? `<input type="text" class="form-control vehicle-input" style="width:140px;padding:6px;"
                        id="veh-${o.id}" placeholder="MP-XX-XX-0000" value="${o.vehicleNo}"/>`
        : `<b>${o.vehicleNo || '—'}</b>`}
                </td>
                <td><span class="dispatch-status-pill ${statusCls(o.status)}">${o.status}</span></td>
                <td>
                  <div class="action-btns">
                    ${o.status === 'Pending' ? `
                    <button class="btn btn-primary btn-sm" onclick="App.dispatchOrder('${o.id}')">
                      <span class="material-icons" style="font-size:13px;">local_shipping</span> Dispatch
                    </button>` : ''}
                    ${o.status === 'Dispatched' ? `
                    <button class="btn btn-success btn-sm" onclick="App.markReceived('${o.id}')">
                      <span class="material-icons" style="font-size:13px;">check</span> Mark Received
                    </button>` : ''}
                    <button class="btn btn-gray btn-sm" onclick="App.showToast('Order printed!')">
                      <span class="material-icons" style="font-size:13px;">print</span>
                    </button>
                  </div>
                </td>
              </tr>`).join('')}
            </tbody>
          </table>
        </div>`}
      </div>
    </div>`;
  },

  dispatchOrder(orderId) {
    const o = this.state.dispatchOrders.find(x => x.id === orderId);
    if (!o) return;
    const vehEl = document.getElementById(`veh-${orderId}`);
    const veh = vehEl?.value?.trim();
    if (!veh) { this.showToast('Please enter vehicle number before dispatching'); return; }
    o.vehicleNo = veh; o.status = 'Dispatched';
    o.dispatchDate = new Date().toISOString().split('T')[0];
    this.showToast(`Order ${orderId} dispatched with vehicle ${veh}`);
    this.render();
  },

  markReceived(orderId) {
    const o = this.state.dispatchOrders.find(x => x.id === orderId);
    if (!o) return;
    o.status = 'Received';
    // Auto-add to society's received stock
    const existing = this.state.receivedStock.find(r => r.dispatchOrderId === orderId);
    if (!existing) {
      this.state.receivedStock.push({
        id: 'RS-' + String(this.state.receivedStock.length + 1).padStart(3, '0'),
        crop: o.crop, variety: o.variety,
        allocatedQty: o.qty, distributedQty: 0,
        season: 'Rabi', receivedDate: new Date().toISOString().split('T')[0],
        dispatchOrderId: orderId,
      });
    }
    this.showToast(`Order ${orderId} marked as Received by society`);
    this.render();
  },

  // ============================================================
  // ADMIN — Distribution Tracking Screen
  // ============================================================
  renderAdminDistTracking() {
    const allocs = this.state.societyAllocations;
    const orders = this.state.dispatchOrders;
    const records = this.state.distributionRecords;
    return `
    <div class="page-header">
      <h1>Distribution Tracking</h1>
      <p>End-to-end tracking of seed flow from Beej Sangh to members</p>
    </div>
    <div class="stats-grid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr));margin-bottom:20px;">
      <div class="stat-card blue">
        <div class="stat-icon"><span class="material-icons">assignment</span></div>
        <div class="stat-info"><div class="value">${allocs.length}</div><div class="label">Allocations Made</div></div>
      </div>
      <div class="stat-card teal">
        <div class="stat-icon"><span class="material-icons">local_shipping</span></div>
        <div class="stat-info"><div class="value">${orders.filter(o => o.status === 'Dispatched' || o.status === 'Received').length}</div><div class="label">Dispatched</div></div>
      </div>
      <div class="stat-card">
        <div class="stat-icon"><span class="material-icons">store</span></div>
        <div class="stat-info"><div class="value">${orders.filter(o => o.status === 'Received').length}</div><div class="label">Received by Societies</div></div>
      </div>
      <div class="stat-card orange">
        <div class="stat-icon"><span class="material-icons">people</span></div>
        <div class="stat-info"><div class="value">${records.length}</div><div class="label">Member Distributions</div></div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>Flow Status — Society Wise</h3></div>
      <div class="card-body" style="padding:0;">
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Society</th><th>Crop/Variety</th>
                <th>Allocated</th><th>Dispatch Status</th>
                <th>Received</th><th>Distributed to Members</th><th>Balance</th>
              </tr>
            </thead>
            <tbody>
              ${allocs.map(a => {
      const order = orders.find(o => o.allocId === a.id);
      const rs = this.state.receivedStock.find(r => order && r.dispatchOrderId === order.id);
      const distQty = rs ? rs.distributedQty : 0;
      const bal = rs ? (rs.allocatedQty - rs.distributedQty) : a.allocatedQty;
      const pct = a.allocatedQty > 0 ? Math.round(distQty / a.allocatedQty * 100) : 0;
      return `<tr>
                  <td><b>${a.society}</b><div style="font-size:0.72rem;color:#757575;">${a.socCode}</div></td>
                  <td>${a.crop} / ${a.variety}</td>
                  <td>${a.allocatedQty} Qt</td>
                  <td>
                    <span class="dispatch-status-pill ${order ? order.status === 'Received' ? 'dsp-received' : order.status === 'Dispatched' ? 'dsp-dispatched' : 'dsp-pending' : 'dsp-pending'}">
                      ${order ? order.status : 'Not Dispatched'}
                    </span>
                  </td>
                  <td>${rs ? rs.allocatedQty + ' Qt' : '—'}</td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <div style="flex:1;min-width:80px;height:8px;background:#E0E0E0;border-radius:4px;overflow:hidden;">
                        <div style="width:${pct}%;height:100%;background:#4CAF50;border-radius:4px;"></div>
                      </div>
                      <span style="font-size:0.78rem;font-weight:600;">${distQty} Qt (${pct}%)</span>
                    </div>
                  </td>
                  <td style="font-weight:600;color:${bal > 0 ? '#E65100' : '#2E7D32'};">${bal} Qt</td>
                </tr>`;
    }).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><h3>Member Distribution Log</h3></div>
      <div class="card-body" style="padding:0;">
        ${records.length === 0
        ? `<div style="padding:40px;text-align:center;color:#9E9E9E;"><span class="material-icons" style="font-size:40px;display:block;margin-bottom:8px;">inbox</span><p>No member distributions yet.</p></div>`
        : `<div class="table-wrap"><table>
              <thead><tr><th>Receipt No.</th><th>Society</th><th>Member</th><th>Crop</th><th>Qty (Qt)</th><th>Date</th><th>Status</th></tr></thead>
              <tbody>
                ${records.slice().reverse().map(r => `<tr>
                  <td><b>${r.receiptNo}</b></td>
                  <td>${r.societyName}</td>
                  <td>${r.memberName}<div style="font-size:0.72rem;color:#757575;">${r.village}</div></td>
                  <td>${r.crop} / ${r.variety}</td>
                  <td style="font-weight:600;">${r.qty}</td>
                  <td>${r.date}</td>
                  <td><span class="badge badge-success">✓ ${r.status}</span></td>
                </tr>`).join('')}
              </tbody>
            </table></div>`}
      </div>
    </div>`;
  },
};

// Initialize
document.addEventListener('DOMContentLoaded', () => App.init());
