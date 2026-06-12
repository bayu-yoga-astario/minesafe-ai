// ============================================================
// MineSafe AI - Users Pages Module
// Pages: users, roles
// ============================================================

Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(51, 65, 85, 0.3)';
Chart.defaults.font.family = 'Inter';

// ── User Management ─────────────────────────────────────────
window.MineSafe.pages.users = function () {
    var userData = [
        { initials: 'HW', color: '#3b82f6', name: 'Ir. Hendra Wijaya', email: 'hendra@minesafe.id', role: 'Super Admin', roleBadge: 'danger', dept: 'IT', lastLogin: '5 menit lalu', status: 'active' },
        { initials: 'SR', color: '#8b5cf6', name: 'Siti Rahayu', email: 'siti.r@minesafe.id', role: 'Admin', roleBadge: 'warning', dept: 'HSE', lastLogin: '1 jam lalu', status: 'active' },
        { initials: 'BS', color: '#10b981', name: 'Bambang Susanto', email: 'bambang.s@minesafe.id', role: 'Supervisor', roleBadge: 'info', dept: 'Operasional', lastLogin: '30 mnt lalu', status: 'active' },
        { initials: 'AF', color: '#f59e0b', name: 'Ahmad Fauzi', email: 'ahmad.f@minesafe.id', role: 'Operator', roleBadge: 'outline', dept: 'Hauling', lastLogin: '2 jam lalu', status: 'active' },
        { initials: 'DK', color: '#ef4444', name: 'Dewi Kartika', email: 'dewi.k@minesafe.id', role: 'Admin', roleBadge: 'warning', dept: 'HSE', lastLogin: '3 jam lalu', status: 'active' },
        { initials: 'RS', color: '#06b6d4', name: 'Rudi Setiawan', email: 'rudi.s@minesafe.id', role: 'Supervisor', roleBadge: 'info', dept: 'Pit 1', lastLogin: '15 mnt lalu', status: 'active' },
        { initials: 'MI', color: '#ec4899', name: 'Muhammad Irfan', email: 'm.irfan@minesafe.id', role: 'Operator', roleBadge: 'outline', dept: 'Hauling', lastLogin: '4 jam lalu', status: 'active' },
        { initials: 'NP', color: '#84cc16', name: 'Nur Pratiwi', email: 'nur.p@minesafe.id', role: 'Supervisor', roleBadge: 'info', dept: 'Workshop', lastLogin: '1 hari lalu', status: 'inactive' },
        { initials: 'TH', color: '#f97316', name: 'Tono Haryanto', email: 'tono.h@minesafe.id', role: 'Operator', roleBadge: 'outline', dept: 'Pit 2', lastLogin: '6 jam lalu', status: 'active' },
        { initials: 'YS', color: '#14b8a6', name: 'Yusuf Saifudin', email: 'yusuf.s@minesafe.id', role: 'Admin', roleBadge: 'warning', dept: 'IT', lastLogin: '2 hari lalu', status: 'inactive' }
    ];

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">Manajemen Pengguna</h1>
                <p class="page-subtitle">Kelola akses pengguna sistem</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary"><i class="fas fa-user-plus"></i> Tambah Pengguna</button>
            </div>
        </div>

        <div class="stats-grid">
            <div class="stat-card">
                <div class="stat-card-icon blue"><i class="fas fa-users"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value">48</div>
                    <div class="stat-card-label">Total Pengguna</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-card-icon red"><i class="fas fa-user-shield"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value">5</div>
                    <div class="stat-card-label">Admin</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-card-icon yellow"><i class="fas fa-user-tie"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value">12</div>
                    <div class="stat-card-label">Supervisor</div>
                </div>
            </div>
            <div class="stat-card">
                <div class="stat-card-icon green"><i class="fas fa-user-gear"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value">31</div>
                    <div class="stat-card-label">Operator</div>
                </div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <h3 class="card-title"><i class="fas fa-list"></i> Daftar Pengguna</h3>
            </div>
            <div class="card-body" style="padding:12px 16px 4px;">
                <div class="filter-bar" style="margin-bottom:12px;">
                    <div class="filter-group" style="flex:1;">
                        <div class="search-box">
                            <i class="fas fa-search" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);color:var(--text-muted);"></i>
                            <input type="text" class="form-input" placeholder="Cari pengguna..." style="padding-left:36px;">
                        </div>
                    </div>
                    <div class="filter-group">
                        <select class="form-select">
                            <option>Semua Role</option>
                            <option>Super Admin</option>
                            <option>Admin</option>
                            <option>Supervisor</option>
                            <option>Operator</option>
                        </select>
                    </div>
                    <div class="filter-group">
                        <select class="form-select">
                            <option>Semua Status</option>
                            <option>Active</option>
                            <option>Inactive</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="card-body" style="padding:0;">
                <div class="data-table">
                    <table class="table">
                        <thead>
                            <tr>
                                <th style="width:48px;"></th>
                                <th>Nama Lengkap</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Departemen</th>
                                <th>Terakhir Login</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${userData.map(u => `
                            <tr>
                                <td>
                                    <div style="width:36px;height:36px;border-radius:50%;background:${u.color};display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;color:#fff;">
                                        ${u.initials}
                                    </div>
                                </td>
                                <td class="fw-600">${u.name}</td>
                                <td class="text-secondary" style="font-size:13px;">${u.email}</td>
                                <td><span class="badge badge-${u.roleBadge}">${u.role}</span></td>
                                <td class="text-secondary">${u.dept}</td>
                                <td class="text-muted" style="font-size:12px;">${u.lastLogin}</td>
                                <td>
                                    <span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;">
                                        <span style="width:8px;height:8px;border-radius:50%;background:${u.status === 'active' ? '#10b981' : '#64748b'};"></span>
                                        ${u.status === 'active' ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                                <td>
                                    <div style="display:flex;gap:4px;">
                                        <button class="btn btn-ghost btn-sm btn-icon" title="Edit"><i class="fas fa-pen"></i></button>
                                        <button class="btn btn-ghost btn-sm btn-icon" title="Hapus"><i class="fas fa-trash"></i></button>
                                    </div>
                                </td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card-footer">
                <span class="text-muted" style="font-size:13px;">Menampilkan 1-10 dari 48 pengguna</span>
                <div style="display:flex;gap:4px;">
                    <button class="btn btn-ghost btn-sm" disabled><i class="fas fa-chevron-left"></i></button>
                    <button class="btn btn-primary btn-sm">1</button>
                    <button class="btn btn-ghost btn-sm">2</button>
                    <button class="btn btn-ghost btn-sm">3</button>
                    <button class="btn btn-ghost btn-sm">4</button>
                    <button class="btn btn-ghost btn-sm">5</button>
                    <button class="btn btn-ghost btn-sm"><i class="fas fa-chevron-right"></i></button>
                </div>
            </div>
        </div>
    </div>`;
};

window.MineSafe.afterRender.users = function () {};


// ── Roles & Permissions ─────────────────────────────────────
window.MineSafe.pages.roles = function () {
    var roles = [
        { name: 'Super Admin', count: 2, desc: 'Full access ke semua fitur sistem termasuk pengaturan dan manajemen pengguna', badge: 'danger', badgeText: 'Full Access', icon: 'fa-crown' },
        { name: 'Admin HSE', count: 3, desc: 'Akses penuh modul Safety & Analytics, bisa generate laporan dan konfigurasi alert', badge: 'warning', badgeText: 'HSE Access', icon: 'fa-shield-halved' },
        { name: 'Supervisor', count: 12, desc: 'Monitoring & laporan area kerja, kelola operator dan review insiden', badge: 'info', badgeText: 'Monitor', icon: 'fa-user-tie' },
        { name: 'Operator', count: 31, desc: 'Akses terbatas, view only dashboard dan status unit sendiri', badge: 'outline', badgeText: 'Limited', icon: 'fa-user-gear' },
        { name: 'Viewer', count: 0, desc: 'Read-only access ke dashboard dan laporan publik', badge: 'outline', badgeText: 'Read Only', icon: 'fa-eye' },
        { name: 'API User', count: 2, desc: 'Akses API only untuk integrasi sistem eksternal', badge: 'info', badgeText: 'API Only', icon: 'fa-code' }
    ];

    var modules = [
        { name: 'Dashboard', sa: '✅', admin: '✅', sup: '✅', op: '👁️', view: '👁️' },
        { name: 'Fleet Management', sa: '✅', admin: '✅', sup: '✅', op: '👁️', view: '❌' },
        { name: 'Geofence', sa: '✅', admin: '✅', sup: '👁️', op: '❌', view: '❌' },
        { name: 'Safety Monitoring', sa: '✅', admin: '✅', sup: '✅', op: '👁️', view: '👁️' },
        { name: 'Analytics', sa: '✅', admin: '✅', sup: '✅', op: '❌', view: '👁️' },
        { name: 'Reports', sa: '✅', admin: '✅', sup: '✅', op: '❌', view: '👁️' },
        { name: 'User Management', sa: '✅', admin: '❌', sup: '❌', op: '❌', view: '❌' },
        { name: 'System Settings', sa: '✅', admin: '❌', sup: '❌', op: '❌', view: '❌' }
    ];

    function permIcon(val) {
        if (val === '✅') return '<span style="color:#10b981;font-size:16px;" title="Full Access">✅</span>';
        if (val === '❌') return '<span style="color:#ef4444;font-size:16px;" title="Denied">❌</span>';
        return '<span style="font-size:16px;" title="View Only">👁️</span>';
    }

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">Roles & Permissions</h1>
                <p class="page-subtitle">Pengaturan hak akses berdasarkan peran</p>
            </div>
        </div>

        <div class="grid-3">
            ${roles.map(r => `
            <div class="card">
                <div class="card-body" style="text-align:center;padding:24px;">
                    <div style="width:56px;height:56px;border-radius:50%;background:rgba(59,130,246,0.12);display:flex;align-items:center;justify-content:center;margin:0 auto 14px;">
                        <i class="fas ${r.icon}" style="font-size:22px;color:var(--accent);"></i>
                    </div>
                    <h4 class="fw-700" style="margin:0 0 4px;">${r.name}</h4>
                    <div style="margin-bottom:8px;">
                        <span class="badge badge-${r.badge}">${r.badgeText}</span>
                    </div>
                    <p class="text-secondary" style="font-size:12px;line-height:1.6;margin:0 0 12px;">${r.desc}</p>
                    <div class="text-muted" style="font-size:13px;margin-bottom:14px;">
                        <i class="fas fa-users"></i> ${r.count} pengguna
                    </div>
                    <button class="btn btn-outline btn-sm w-full"><i class="fas fa-cog"></i> Kelola Izin</button>
                </div>
            </div>`).join('')}
        </div>

        <div class="card mt-3">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-table-cells"></i> Matrix Permissions</h3></div>
            <div class="card-body" style="padding:0;">
                <div class="data-table">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Modul</th>
                                <th style="text-align:center;">Super Admin</th>
                                <th style="text-align:center;">Admin HSE</th>
                                <th style="text-align:center;">Supervisor</th>
                                <th style="text-align:center;">Operator</th>
                                <th style="text-align:center;">Viewer</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${modules.map(m => `
                            <tr>
                                <td class="fw-600"><i class="fas fa-cube text-muted" style="margin-right:6px;"></i> ${m.name}</td>
                                <td style="text-align:center;">${permIcon(m.sa)}</td>
                                <td style="text-align:center;">${permIcon(m.admin)}</td>
                                <td style="text-align:center;">${permIcon(m.sup)}</td>
                                <td style="text-align:center;">${permIcon(m.op)}</td>
                                <td style="text-align:center;">${permIcon(m.view)}</td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
            <div class="card-footer">
                <div class="flex" style="gap:20px;font-size:12px;">
                    <span>✅ Full Access</span>
                    <span>👁️ View Only</span>
                    <span>❌ Tidak Ada Akses</span>
                </div>
            </div>
        </div>
    </div>`;
};

window.MineSafe.afterRender.roles = function () {};
