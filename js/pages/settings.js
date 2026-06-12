// ============================================================
// MineSafe AI - Settings Pages Module
// Pages: generalSettings, notificationSettings, apiSettings, profile
// ============================================================

Chart.defaults.color = '#94a3b8';
Chart.defaults.borderColor = 'rgba(51, 65, 85, 0.3)';
Chart.defaults.font.family = 'Inter';

// ── General Settings ────────────────────────────────────────
window.MineSafe.pages.generalSettings = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">Pengaturan Umum</h1>
                <p class="page-subtitle">Konfigurasi sistem MineSafe AI</p>
            </div>
        </div>

        <div class="tabs mb-3">
            <div class="tab-item active" data-tab="umum">Umum</div>
            <div class="tab-item" data-tab="keamanan">Keamanan</div>
            <div class="tab-item" data-tab="tampilan">Tampilan</div>
            <div class="tab-item" data-tab="bahasa">Bahasa</div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><h3 class="card-title"><i class="fas fa-info-circle"></i> Informasi Sistem</h3></div>
                <div class="card-body">
                    <div class="form-group">
                        <label class="form-label">Nama Sistem</label>
                        <input type="text" class="form-input" value="MineSafe AI">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Versi</label>
                        <input type="text" class="form-input" value="v2.4.1" disabled style="opacity:0.6;">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Lokasi Tambang</label>
                        <input type="text" class="form-input" value="Site Kalimantan Selatan">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Zona Waktu</label>
                        <select class="form-select">
                            <option>WIB (UTC+7)</option>
                            <option selected>WITA (UTC+8)</option>
                            <option>WIT (UTC+9)</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Bahasa Default</label>
                        <select class="form-select">
                            <option selected>Bahasa Indonesia</option>
                            <option>English</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Tema</label>
                        <select class="form-select">
                            <option selected>Dark Mode</option>
                            <option>Light Mode</option>
                            <option>Auto (System)</option>
                        </select>
                    </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header"><h3 class="card-title"><i class="fas fa-sliders"></i> Parameter Operasional</h3></div>
                <div class="card-body">
                    <div class="form-group">
                        <label class="form-label">Batas Kecepatan Default</label>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" class="form-input" value="40" style="width:120px;">
                            <span class="text-muted">km/h</span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Radius Geofence Minimum</label>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" class="form-input" value="50" style="width:120px;">
                            <span class="text-muted">meter</span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Interval Update GPS</label>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" class="form-input" value="5" style="width:120px;">
                            <span class="text-muted">detik</span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Toleransi Proximity Alert</label>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" class="form-input" value="10" style="width:120px;">
                            <span class="text-muted">meter</span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Timeout Idle Unit</label>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" class="form-input" value="30" style="width:120px;">
                            <span class="text-muted">menit</span>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Auto-logout Session</label>
                        <div style="display:flex;align-items:center;gap:8px;">
                            <input type="number" class="form-input" value="60" style="width:120px;">
                            <span class="text-muted">menit</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div style="margin-top:20px;text-align:right;">
            <button class="btn btn-primary btn-lg"><i class="fas fa-save"></i> Simpan Pengaturan</button>
        </div>
    </div>`;
};

window.MineSafe.afterRender.generalSettings = function () {
    // Tab interactivity
    document.querySelectorAll('.tabs .tab-item').forEach(function (tab) {
        tab.addEventListener('click', function () {
            document.querySelectorAll('.tabs .tab-item').forEach(function (t) { t.classList.remove('active'); });
            tab.classList.add('active');
        });
    });
};


// ── Notification Settings ───────────────────────────────────
window.MineSafe.pages.notificationSettings = function () {
    var channels = [
        { name: 'Email Notification', desc: 'Kirim notifikasi melalui email ke pengguna terdaftar', icon: 'fa-envelope', on: true },
        { name: 'SMS Alert', desc: 'Kirim alert melalui SMS untuk insiden kritis', icon: 'fa-comment-sms', on: true },
        { name: 'Push Notification', desc: 'Notifikasi push ke browser dan mobile app', icon: 'fa-bell', on: true },
        { name: 'WhatsApp Alert', desc: 'Integrasi WhatsApp Business API untuk notifikasi grup', icon: 'fa-brands fa-whatsapp', on: false },
        { name: 'Telegram Bot', desc: 'Kirim alert melalui Telegram bot ke channel khusus', icon: 'fa-brands fa-telegram', on: false },
        { name: 'Slack Integration', desc: 'Integrasi dengan workspace Slack untuk notifikasi tim', icon: 'fa-brands fa-slack', on: false }
    ];

    var triggers = [
        { event: 'Overspeed Terdeteksi', email: true, sms: true, push: true, priority: 'Tinggi', pClass: 'danger' },
        { event: 'Geofence Violation', email: true, sms: true, push: true, priority: 'Tinggi', pClass: 'danger' },
        { event: 'Fatigue Warning', email: true, sms: false, push: true, priority: 'Sedang', pClass: 'warning' },
        { event: 'Proximity Alert', email: true, sms: true, push: true, priority: 'Tinggi', pClass: 'danger' },
        { event: 'Near Miss Report', email: true, sms: false, push: true, priority: 'Sedang', pClass: 'warning' },
        { event: 'Unit Idle Timeout', email: false, sms: false, push: true, priority: 'Rendah', pClass: 'info' },
        { event: 'Shift Change Reminder', email: true, sms: false, push: false, priority: 'Rendah', pClass: 'info' },
        { event: 'System Error', email: true, sms: true, push: true, priority: 'Kritis', pClass: 'danger' }
    ];

    var recipients = [
        { name: 'Ir. Hendra Wijaya', role: 'Super Admin', email: 'hendra@minesafe.id', phone: '+62 812 3456 7890', active: true },
        { name: 'Siti Rahayu', role: 'Admin HSE', email: 'siti.r@minesafe.id', phone: '+62 813 2345 6789', active: true },
        { name: 'Bambang Susanto', role: 'Supervisor', email: 'bambang.s@minesafe.id', phone: '+62 815 4567 8901', active: true },
        { name: 'Dewi Kartika', role: 'Admin HSE', email: 'dewi.k@minesafe.id', phone: '+62 817 5678 9012', active: true },
        { name: 'Rudi Setiawan', role: 'Supervisor', email: 'rudi.s@minesafe.id', phone: '+62 818 6789 0123', active: false }
    ];

    function toggleSwitch(on, id) {
        return '<label style="position:relative;display:inline-block;width:48px;height:26px;cursor:pointer;">' +
            '<input type="checkbox" ' + (on ? 'checked' : '') + ' id="' + id + '" style="opacity:0;width:0;height:0;">' +
            '<span style="position:absolute;top:0;left:0;right:0;bottom:0;background:' + (on ? '#10b981' : '#374151') + ';border-radius:26px;transition:0.3s;"></span>' +
            '<span style="position:absolute;top:3px;' + (on ? 'left:25px' : 'left:3px') + ';width:20px;height:20px;background:#fff;border-radius:50%;transition:0.3s;"></span>' +
            '</label>';
    }

    function checkIcon(val) {
        return val
            ? '<span style="color:#10b981;font-size:15px;">✓</span>'
            : '<span style="color:#374151;font-size:15px;">✗</span>';
    }

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">Pengaturan Notifikasi</h1>
                <p class="page-subtitle">Kelola preferensi notifikasi dan alert</p>
            </div>
        </div>

        <div class="card">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-satellite-dish"></i> Channel Notifikasi</h3></div>
            <div class="card-body">
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
                    ${channels.map((ch, i) => `
                    <div style="display:flex;align-items:center;justify-content:space-between;padding:16px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);">
                        <div style="display:flex;align-items:center;gap:14px;">
                            <div style="width:40px;height:40px;border-radius:10px;background:rgba(59,130,246,0.12);display:flex;align-items:center;justify-content:center;">
                                <i class="${ch.icon.startsWith('fa-brands') ? 'fab ' + ch.icon.replace('fa-brands ', '') : 'fas ' + ch.icon}" style="font-size:18px;color:var(--accent);"></i>
                            </div>
                            <div>
                                <div class="fw-600" style="font-size:14px;">${ch.name}</div>
                                <div class="text-muted" style="font-size:11px;margin-top:2px;">${ch.desc}</div>
                            </div>
                        </div>
                        ${toggleSwitch(ch.on, 'ch_' + i)}
                    </div>`).join('')}
                </div>
            </div>
        </div>

        <div class="card mt-3">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-bolt"></i> Trigger Alert</h3></div>
            <div class="card-body" style="padding:0;">
                <div class="data-table">
                    <table class="table">
                        <thead>
                            <tr>
                                <th>Event</th>
                                <th style="text-align:center;">Email</th>
                                <th style="text-align:center;">SMS</th>
                                <th style="text-align:center;">Push</th>
                                <th style="text-align:center;">Prioritas</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${triggers.map(t => `
                            <tr>
                                <td class="fw-600">${t.event}</td>
                                <td style="text-align:center;">${checkIcon(t.email)}</td>
                                <td style="text-align:center;">${checkIcon(t.sms)}</td>
                                <td style="text-align:center;">${checkIcon(t.push)}</td>
                                <td style="text-align:center;"><span class="badge badge-${t.pClass}">${t.priority}</span></td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="card mt-3">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-users"></i> Penerima Notifikasi</h3></div>
            <div class="card-body" style="padding:0;">
                <div class="data-table">
                    <table class="table">
                        <thead>
                            <tr><th>Nama</th><th>Role</th><th>Email</th><th>No. HP</th><th>Status</th></tr>
                        </thead>
                        <tbody>
                            ${recipients.map(r => `
                            <tr>
                                <td class="fw-600">${r.name}</td>
                                <td><span class="badge badge-outline">${r.role}</span></td>
                                <td class="text-secondary" style="font-size:13px;">${r.email}</td>
                                <td class="text-secondary" style="font-size:13px;">${r.phone}</td>
                                <td>
                                    <span style="display:inline-flex;align-items:center;gap:6px;font-size:12px;">
                                        <span style="width:8px;height:8px;border-radius:50%;background:${r.active ? '#10b981' : '#64748b'};"></span>
                                        ${r.active ? 'Active' : 'Inactive'}
                                    </span>
                                </td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div style="margin-top:20px;text-align:right;">
            <button class="btn btn-primary btn-lg"><i class="fas fa-save"></i> Simpan Pengaturan</button>
        </div>
    </div>`;
};

window.MineSafe.afterRender.notificationSettings = function () {};


// ── API Settings ────────────────────────────────────────────
window.MineSafe.pages.apiSettings = function () {
    var integrations = [
        { name: 'GPS Tracker API', desc: 'Real-time vehicle tracking', detail: 'Last sync: 2 mnt lalu', icon: 'fa-satellite-dish', connected: true },
        { name: 'Weather API', desc: 'OpenWeatherMap', detail: 'Data cuaca real-time', icon: 'fa-cloud-sun', connected: true },
        { name: 'ERP System', desc: 'SAP Integration', detail: 'Sinkronisasi data aset', icon: 'fa-building', connected: true },
        { name: 'CCTV System', desc: 'Hikvision API', detail: 'Koneksi terputus', icon: 'fa-video', connected: false },
        { name: 'Radio Communication', desc: 'Motorola MOTOTRBO', detail: 'Dispatch system aktif', icon: 'fa-walkie-talkie', connected: true },
        { name: 'Fleet Management', desc: 'Dispatch System', detail: 'Real-time dispatch', icon: 'fa-truck-fast', connected: true }
    ];

    var webhookLogs = [
        { time: '16:42:15', endpoint: '/api/v2/alerts', method: 'POST', status: 200, responseTime: '142ms' },
        { time: '16:40:08', endpoint: '/api/v2/telemetry', method: 'POST', status: 200, responseTime: '89ms' },
        { time: '16:38:22', endpoint: '/api/v2/geofence', method: 'PUT', status: 200, responseTime: '203ms' },
        { time: '16:35:47', endpoint: '/api/v2/alerts', method: 'POST', status: 500, responseTime: '1,204ms' },
        { time: '16:32:11', endpoint: '/api/v2/telemetry', method: 'POST', status: 200, responseTime: '95ms' }
    ];

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">API Settings</h1>
                <p class="page-subtitle">Konfigurasi integrasi API dan webhook</p>
            </div>
        </div>

        <div class="card">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-key"></i> API Keys</h3></div>
            <div class="card-body">
                <div style="display:flex;flex-direction:column;gap:16px;">
                    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);">
                        <div>
                            <div class="fw-600" style="font-size:13px;margin-bottom:4px;">Production API Key</div>
                            <code style="font-size:13px;color:var(--text-secondary);background:rgba(0,0,0,0.3);padding:4px 10px;border-radius:4px;">ms_prod_****_****_7f3a</code>
                        </div>
                        <div style="display:flex;gap:6px;">
                            <button class="btn btn-ghost btn-sm" title="Copy"><i class="fas fa-copy"></i></button>
                            <button class="btn btn-ghost btn-sm" title="Regenerate"><i class="fas fa-rotate"></i></button>
                        </div>
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between;padding:14px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);">
                        <div>
                            <div class="fw-600" style="font-size:13px;margin-bottom:4px;">Development API Key</div>
                            <code style="font-size:13px;color:var(--text-secondary);background:rgba(0,0,0,0.3);padding:4px 10px;border-radius:4px;">ms_dev_****_****_2b1c</code>
                        </div>
                        <div style="display:flex;gap:6px;">
                            <button class="btn btn-ghost btn-sm" title="Copy"><i class="fas fa-copy"></i></button>
                            <button class="btn btn-ghost btn-sm" title="Regenerate"><i class="fas fa-rotate"></i></button>
                        </div>
                    </div>
                    <div class="grid-3" style="margin-top:4px;">
                        <div style="padding:12px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);">
                            <div class="text-muted" style="font-size:11px;margin-bottom:4px;">Webhook URL</div>
                            <div class="fw-600" style="font-size:12px;word-break:break-all;">https://api.minesafe.id/webhook/v2</div>
                        </div>
                        <div style="padding:12px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);">
                            <div class="text-muted" style="font-size:11px;margin-bottom:4px;">API Rate Limit</div>
                            <div class="fw-600" style="font-size:12px;">${MineSafe.formatNumber(1000)} requests/menit</div>
                        </div>
                        <div style="padding:12px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);">
                            <div class="text-muted" style="font-size:11px;margin-bottom:4px;">Status</div>
                            <div><span class="badge badge-success">Active</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="card mt-3">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-plug"></i> Integrasi Aktif</h3></div>
            <div class="card-body">
                <div class="grid-3">
                    ${integrations.map(ig => `
                    <div style="padding:18px;background:var(--bg-secondary);border-radius:var(--radius-sm);border:1px solid var(--border);display:flex;align-items:flex-start;gap:14px;">
                        <div style="width:42px;height:42px;border-radius:10px;background:${ig.connected ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)'};display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                            <i class="fas ${ig.icon}" style="font-size:18px;color:${ig.connected ? '#10b981' : '#ef4444'};"></i>
                        </div>
                        <div style="flex:1;min-width:0;">
                            <div class="flex-between">
                                <span class="fw-600" style="font-size:13px;">${ig.name}</span>
                                <span style="width:8px;height:8px;border-radius:50%;background:${ig.connected ? '#10b981' : '#ef4444'};flex-shrink:0;"></span>
                            </div>
                            <div class="text-secondary" style="font-size:12px;margin-top:2px;">${ig.desc}</div>
                            <div class="text-muted" style="font-size:11px;margin-top:4px;">${ig.detail}</div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </div>

        <div class="card mt-3">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-scroll"></i> Webhook Log</h3></div>
            <div class="card-body" style="padding:0;">
                <div class="data-table">
                    <table class="table">
                        <thead><tr><th>Timestamp</th><th>Endpoint</th><th>Method</th><th>Status Code</th><th>Response Time</th></tr></thead>
                        <tbody>
                            ${webhookLogs.map(w => `
                            <tr>
                                <td class="text-muted" style="font-size:13px;">${w.time}</td>
                                <td><code style="font-size:12px;background:rgba(0,0,0,0.3);padding:2px 8px;border-radius:4px;">${w.endpoint}</code></td>
                                <td><span class="badge badge-outline" style="font-size:11px;">${w.method}</span></td>
                                <td><span class="badge badge-${w.status === 200 ? 'success' : 'danger'}">${w.status}</span></td>
                                <td class="text-secondary">${w.responseTime}</td>
                            </tr>`).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </div>`;
};

window.MineSafe.afterRender.apiSettings = function () {};


// ── Profile ─────────────────────────────────────────────────
window.MineSafe.pages.profile = function () {
    var activities = [
        { icon: 'fa-right-to-bracket', color: '#3b82f6', text: 'Login dari Chrome Windows', time: 'Hari ini 08:30' },
        { icon: 'fa-bell', color: '#f59e0b', text: 'Mengubah pengaturan notifikasi', time: 'Kemarin 16:45' },
        { icon: 'fa-file-export', color: '#10b981', text: 'Export laporan bulanan Mei', time: 'Kemarin 14:20' },
        { icon: 'fa-user-plus', color: '#8b5cf6', text: 'Menambah user baru (Dedi S.)', time: '2 hari lalu' },
        { icon: 'fa-key', color: '#ef4444', text: 'Reset password user (Ahmad F.)', time: '3 hari lalu' },
        { icon: 'fa-map-location-dot', color: '#06b6d4', text: 'Update parameter geofence', time: '4 hari lalu' }
    ];

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">Profil Saya</h1>
                <p class="page-subtitle">Pengaturan akun personal</p>
            </div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><h3 class="card-title"><i class="fas fa-user"></i> Informasi Akun</h3></div>
                <div class="card-body" style="text-align:center;">
                    <div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#8b5cf6);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#fff;margin:0 auto 16px;">
                        AO
                    </div>
                    <h3 class="fw-700" style="margin:0 0 4px;">Admin Operasional</h3>
                    <p class="text-secondary" style="margin:0 0 16px;font-size:13px;">admin@minesafe.id</p>

                    <div style="text-align:left;display:flex;flex-direction:column;gap:12px;">
                        <div class="flex-between" style="padding:10px 14px;background:var(--bg-secondary);border-radius:var(--radius-sm);">
                            <span class="text-secondary" style="font-size:13px;"><i class="fas fa-user-shield" style="width:20px;"></i> Role</span>
                            <span class="badge badge-danger">Super Admin</span>
                        </div>
                        <div class="flex-between" style="padding:10px 14px;background:var(--bg-secondary);border-radius:var(--radius-sm);">
                            <span class="text-secondary" style="font-size:13px;"><i class="fas fa-building" style="width:20px;"></i> Departemen</span>
                            <span class="fw-600" style="font-size:13px;">IT & Operations</span>
                        </div>
                        <div class="flex-between" style="padding:10px 14px;background:var(--bg-secondary);border-radius:var(--radius-sm);">
                            <span class="text-secondary" style="font-size:13px;"><i class="fas fa-phone" style="width:20px;"></i> No. HP</span>
                            <span class="fw-600" style="font-size:13px;">+62 812 3456 7890</span>
                        </div>
                        <div class="flex-between" style="padding:10px 14px;background:var(--bg-secondary);border-radius:var(--radius-sm);">
                            <span class="text-secondary" style="font-size:13px;"><i class="fas fa-clock" style="width:20px;"></i> Terakhir Login</span>
                            <span class="fw-600" style="font-size:13px;">Hari ini, 08:30 WITA</span>
                        </div>
                    </div>
                     <button class="btn btn-primary w-full mt-3" id="edit-profile-btn"><i class="fas fa-pen"></i> Edit Profil</button>
                     <!-- Edit Profile Modal -->
                     <div id="profile-edit-modal" class="modal">
                         <div class="modal-content">
                             <h3 class="modal-title"><i class="fas fa-user-edit"></i> Edit Profil</h3>
                             <form id="profile-edit-form">
                                 <div class="form-group">
                                     <label class="form-label">Nama</label>
                                     <input type="text" class="form-input" id="edit-name" value="Admin Operasional">
                                 </div>
                                 <div class="form-group">
                                     <label class="form-label">Email</label>
                                     <input type="email" class="form-input" id="edit-email" value="admin@minesafe.id">
                                 </div>
                                 <div class="form-group">
                                     <label class="form-label">No. HP</label>
                                     <input type="text" class="form-input" id="edit-phone" value="+62 812 3456 7890">
                                 </div>
                                 <div class="flex-between" style="margin-top:20px;">
                                     <button type="button" class="btn btn-ghost" id="cancel-edit-btn"><i class="fas fa-times"></i> Batal</button>
                                     <button type="submit" class="btn btn-primary"><i class="fas fa-save"></i> Simpan</button>
                                 </div>
                             </form>
                         </div>
                     </div>
                </div>
            </div>

            <div class="card">
                <div class="card-header"><h3 class="card-title"><i class="fas fa-lock"></i> Keamanan Akun</h3></div>
                <div class="card-body">
                    <div class="form-group">
                        <label class="form-label">Password Saat Ini</label>
                        <input type="password" class="form-input" placeholder="••••••••">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password Baru</label>
                        <input type="password" class="form-input" placeholder="Minimal 8 karakter">
                    </div>
                    <div class="form-group">
                        <label class="form-label">Konfirmasi Password Baru</label>
                        <input type="password" class="form-input" placeholder="Ulangi password baru">
                    </div>
                    <button class="btn btn-primary w-full"><i class="fas fa-key"></i> Ubah Password</button>

                    <div style="margin-top:24px;padding-top:20px;border-top:1px solid var(--border);">
                        <div class="flex-between mb-2">
                            <div>
                                <div class="fw-600">Two-Factor Authentication</div>
                                <div class="text-muted" style="font-size:12px;margin-top:2px;">Verifikasi tambahan saat login</div>
                            </div>
                            <span class="badge badge-success">ON</span>
                        </div>
                    </div>

                    <div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--border);">
                        <div class="flex-between mb-2">
                            <div>
                                <div class="fw-600">Session Aktif</div>
                                <div class="text-muted" style="font-size:12px;margin-top:2px;">2 perangkat sedang login</div>
                            </div>
                        </div>
                        <div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;">
                            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--bg-secondary);border-radius:var(--radius-sm);">
                                <i class="fas fa-desktop text-accent"></i>
                                <div style="flex:1;">
                                    <div style="font-size:12px;font-weight:600;">Chrome - Windows 11</div>
                                    <div class="text-muted" style="font-size:11px;">192.168.1.100 • Aktif sekarang</div>
                                </div>
                                <span class="badge badge-success" style="font-size:10px;">Current</span>
                            </div>
                            <div style="display:flex;align-items:center;gap:10px;padding:10px;background:var(--bg-secondary);border-radius:var(--radius-sm);">
                                <i class="fas fa-mobile-screen text-muted"></i>
                                <div style="flex:1;">
                                    <div style="font-size:12px;font-weight:600;">Safari - iPhone 15</div>
                                    <div class="text-muted" style="font-size:11px;">Mobile App • 2 jam lalu</div>
                                </div>
                            </div>
                        </div>
                        <button class="btn btn-danger btn-sm mt-2"><i class="fas fa-right-from-bracket"></i> Logout Semua Perangkat</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="card mt-3">
            <div class="card-header"><h3 class="card-title"><i class="fas fa-clock-rotate-left"></i> Riwayat Aktivitas</h3></div>
            <div class="card-body">
                <div class="timeline">
                    ${activities.map(a => `
                    <div class="timeline-item">
                        <div style="width:36px;height:36px;border-radius:50%;background:${a.color}22;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
                            <i class="fas ${a.icon}" style="font-size:14px;color:${a.color};"></i>
                        </div>
                        <div style="flex:1;">
                            <div style="font-size:13px;font-weight:500;">${a.text}</div>
                            <div class="text-muted" style="font-size:12px;margin-top:2px;"><i class="fas fa-clock" style="font-size:10px;"></i> ${a.time}</div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </div>
    </div>`;
};

window.MineSafe.afterRender.profile = function () {
    // Populate form fields with stored profile data
    var nameField = document.getElementById('edit-name');
    var emailField = document.getElementById('edit-email');
    var phoneField = document.getElementById('edit-phone');
    if (nameField) nameField.value = localStorage.getItem('profile_name') || 'Admin Operasional';
    if (emailField) emailField.value = localStorage.getItem('profile_email') || 'admin@minesafe.id';
    if (phoneField) phoneField.value = localStorage.getItem('profile_phone') || '+62 812 3456 7890';

    // Open modal when edit button clicked
    var editBtn = document.getElementById('edit-profile-btn');
    if (editBtn) editBtn.onclick = function () { MineSafe.openModal('profile-edit-modal'); };

    // Cancel edit
    var cancelBtn = document.getElementById('cancel-edit-btn');
    if (cancelBtn) cancelBtn.onclick = function () { MineSafe.closeModal('profile-edit-modal'); };

    // Handle form submission
    var form = document.getElementById('profile-edit-form');
    if (form) {
        form.onsubmit = function (e) {
            e.preventDefault();
            var name = nameField.value.trim();
            var email = emailField.value.trim();
            var phone = phoneField.value.trim();
            // Save to localStorage
            localStorage.setItem('profile_name', name);
            localStorage.setItem('profile_email', email);
            localStorage.setItem('profile_phone', phone);
            // Update displayed profile info
            var avatar = document.querySelector('.header-user .user-avatar-sm');
            if (avatar) avatar.textContent = name.split(' ')[0][0];
            var nameDisplay = document.querySelector('.card-body .fw-700');
            if (nameDisplay) nameDisplay.textContent = name;
            var emailDisplay = document.querySelector('.card-body p.text-secondary');
            if (emailDisplay) emailDisplay.textContent = email;
            var phoneDisplay = document.querySelectorAll('.card-body .flex-between')[2].querySelector('.fw-600');
            if (phoneDisplay) phoneDisplay.textContent = phone;
            // Notify user
            MineSafe.toast('Profil berhasil diperbarui', 'success');
            MineSafe.closeModal('profile-edit-modal');
        };
    }
};
