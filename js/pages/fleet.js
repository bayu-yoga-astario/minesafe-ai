/* ============================================================
   MineSafe AI — Fleet Management Pages v2.4
   ============================================================ */

/* ==================== DATA UNIT ==================== */
MineSafe.pages.dataUnit = function () {
    var units = MineSafe.data.units;

    var statusBadge = {active:'badge-success', violation:'badge-danger', maintenance:'badge-warning', alert:'badge-danger', idle:'badge-outline'};
    var statusLabel = {active:'Aktif', violation:'Pelanggaran', maintenance:'Maintenance', alert:'Alert', idle:'Idle'};

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-database" style="color:var(--accent)"></i> Data Unit</h1>
                <p class="page-subtitle">Manajemen inventaris unit alat berat operasional pertambangan</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Data diekspor ke Excel','success')"><i class="fas fa-file-excel"></i> Export</button>
                <button class="btn btn-primary btn-sm" onclick="MineSafe.openModal('modal-add-unit')"><i class="fas fa-plus"></i> Tambah Unit</button>
            </div>
        </div>

        <!-- Stats -->
        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-truck-monster"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-success">${units.length}</div>
                    <div class="stat-card-label">Total Unit Terdaftar</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--accent)">
                <div class="stat-card-icon blue"><i class="fas fa-play"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value">${units.filter(u => u.status === 'active' || u.status === 'violation').length}</div>
                    <div class="stat-card-label">Unit Beroperasi</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-wrench"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-warning">${units.filter(u => u.status === 'maintenance').length}</div>
                    <div class="stat-card-label">Dalam Maintenance</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-exclamation-circle"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-danger">${units.filter(u => u.status === 'violation' || u.status === 'alert').length}</div>
                    <div class="stat-card-label">Alert / Masalah</div>
                </div>
            </div>
        </div>

        <!-- Filter -->
        <div class="filter-bar">
            <div class="search-box">
                <i class="fas fa-search"></i>
                <input type="text" placeholder="Cari ID unit, tipe, operator..." style="width:260px" id="unit-search-input">
            </div>
            <select class="form-select" style="width:150px;padding:7px 28px 7px 10px;font-size:13px">
                <option>Semua Tipe</option>
                <option>Haul Truck</option><option>Excavator</option><option>Motor Grader</option>
                <option>Bulldozer</option><option>Water Truck</option><option>Fuel Truck</option>
            </select>
            <select class="form-select" style="width:150px;padding:7px 28px 7px 10px;font-size:13px">
                <option>Semua Status</option>
                <option>Aktif</option><option>Maintenance</option><option>Alert</option><option>Idle</option>
            </select>
            <div style="margin-left:auto;display:flex;gap:8px">
                <button class="btn btn-ghost btn-sm btn-icon" title="Grid View"><i class="fas fa-grid-2"></i></button>
                <button class="btn btn-ghost btn-sm btn-icon" title="List View"><i class="fas fa-list"></i></button>
            </div>
        </div>

        <!-- Table -->
        <div class="card">
            <div class="data-table" id="unit-table">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Unit ID</th>
                            <th>Tipe</th>
                            <th>Brand / Model</th>
                            <th>Operator</th>
                            <th>Lokasi</th>
                            <th>Fuel %</th>
                            <th>Jam Operasi</th>
                            <th>Status</th>
                            <th>Update</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${units.map(u => `
                        <tr>
                            <td><strong style="color:var(--accent)">${u.id}</strong></td>
                            <td><span class="badge badge-outline">${u.type}</span></td>
                            <td style="font-size:12px;color:var(--text-secondary)">${u.brand} (${u.year})</td>
                            <td>${u.operator}</td>
                            <td style="font-size:12px;color:var(--text-secondary)">${u.location}</td>
                            <td>
                                <div class="flex gap-1 align-center">
                                    <div class="progress" style="width:60px;height:5px">
                                        <div class="progress-bar" style="width:${u.fuel}%;background:${u.fuel>50?'var(--success)':u.fuel>25?'var(--warning)':'var(--danger)'}"></div>
                                    </div>
                                    <span style="font-size:12px;font-weight:600">${u.fuel}%</span>
                                </div>
                            </td>
                            <td><span class="mono-text">${u.hour.toLocaleString()}</span></td>
                            <td><span class="badge ${statusBadge[u.status] || 'badge-success'}">${statusLabel[u.status] || u.status}</span></td>
                            <td style="font-size:12px;color:var(--text-muted)">${u.last}</td>
                            <td>
                                <div class="flex gap-1">
                                    <button class="btn btn-ghost btn-sm btn-icon" title="Detail" onclick="MineSafe.toast('Detail ${u.id}','info')"><i class="fas fa-eye"></i></button>
                                    <button class="btn btn-ghost btn-sm btn-icon" title="Edit" onclick="MineSafe.toast('Edit ${u.id}','info')"><i class="fas fa-pen"></i></button>
                                    <button class="btn btn-ghost btn-sm btn-icon" title="History" onclick="MineSafe.toast('History ${u.id}','info')"><i class="fas fa-clock-rotate-left"></i></button>
                                </div>
                            </td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
            <div class="card-footer">
                <span style="font-size:12px;color:var(--text-muted)">Menampilkan ${units.length} unit</span>
                <div class="flex gap-1">
                    <button class="btn btn-outline btn-sm btn-icon" disabled><i class="fas fa-chevron-left"></i></button>
                    <button class="btn btn-primary btn-sm" style="width:32px;padding:0">1</button>
                    <button class="btn btn-outline btn-sm btn-icon" disabled><i class="fas fa-chevron-right"></i></button>
                </div>
            </div>
        </div>

        <!-- Modal -->
        <div class="modal-overlay" id="modal-add-unit" onclick="if(event.target===this)MineSafe.closeModal('modal-add-unit')">
            <div class="modal">
                <div class="modal-header">
                    <h3><i class="fas fa-plus" style="color:var(--accent)"></i> Tambah Unit Baru</h3>
                    <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.closeModal('modal-add-unit')"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Unit ID *</label>
                            <input class="form-input" id="add-unit-id" placeholder="Contoh: HD-785-248" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tipe Unit *</label>
                            <select class="form-select" id="add-unit-type">
                                <option>Haul Truck</option>
                                <option>Excavator</option>
                                <option>Motor Grader</option>
                                <option>Bulldozer</option>
                                <option>Water Truck</option>
                                <option>Fuel Truck</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Brand / Model</label>
                            <input class="form-input" id="add-unit-brand" placeholder="Komatsu HD785-7">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tahun</label>
                            <input class="form-input" id="add-unit-year" type="number" placeholder="2024">
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group"><label class="form-label">Nomor Polisi</label><input class="form-input" placeholder="KT 1234 AB"></div>
                        <div class="form-group"><label class="form-label">No. Seri Mesin</label><input class="form-input" placeholder="SN-20240001"></div>
                    </div>
                    <div class="form-group"><label class="form-label">Catatan</label><textarea class="form-textarea" placeholder="Keterangan tambahan..."></textarea></div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-outline" onclick="MineSafe.closeModal('modal-add-unit')">Batal</button>
                    <button class="btn btn-primary" onclick="MineSafe.addUnit()"><i class="fas fa-save"></i> Simpan</button>
                </div>
            </div>
        </div>
    </div>`;
};

/* ==================== VEHICLE TRACKING ==================== */
MineSafe.pages.vehicleTracking = function () {
    var trackingUnits = MineSafe.data.units.filter(function (u) { return u.status !== 'offline'; });

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-location-dot" style="color:var(--accent)"></i> Vehicle Tracking</h1>
                <p class="page-subtitle">Real-time tracking posisi dan kecepatan seluruh unit di area pertambangan</p>
            </div>
            <div class="page-actions">
                <select class="form-select" style="width:140px;padding:7px 28px 7px 10px;font-size:13px">
                    <option>Semua Unit</option>
                    <option>Haul Truck</option>
                    <option>Excavator</option>
                </select>
                <button class="btn btn-outline btn-sm"><i class="fas fa-filter"></i> Filter</button>
                <button class="btn btn-primary btn-sm"><i class="fas fa-expand"></i> Fullscreen Map</button>
            </div>
        </div>

        <div class="grid-3-2" style="display:grid;grid-template-columns:1fr 340px;gap:16px">
            <!-- Map -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title">
                        <i class="fas fa-map" style="color:var(--cyan)"></i> Live Map Tracking
                        <span class="badge badge-success" style="font-size:9px"><i class="fas fa-circle" style="font-size:6px"></i> LIVE</span>
                    </div>
                    <div class="flex gap-1">
                        <button class="btn btn-ghost btn-sm btn-icon" title="Layers"><i class="fas fa-layer-group"></i></button>
                        <button class="btn btn-ghost btn-sm btn-icon" title="Reset View"><i class="fas fa-crosshairs"></i></button>
                    </div>
                </div>
                <div id="tracking-map" style="height:520px;"></div>
                <div class="map-legend">
                    <div class="legend-item"><span class="legend-dot" style="background:#10b981"></span>Normal</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span>Peringatan</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>Violation</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#64748b"></span>Idle</div>
                </div>
            </div>

            <!-- Vehicle List Panel -->
            <div style="display:flex;flex-direction:column;gap:12px;max-height:620px;overflow-y:auto;">
                ${trackingUnits.map(v => {
                    var sc = {online:'var(--success)', active:'var(--success)', warning:'var(--warning)', alert:'var(--warning)', danger:'var(--danger)', violation:'var(--danger)', idle:'var(--text-muted)'};
                    return `
                    <div class="vehicle-card" onclick="MineSafe.toast('Fokus ke ${v.id}','info')">
                        <div class="vehicle-card-header">
                            <div>
                                <div class="vehicle-id">${v.id}</div>
                                <div style="font-size:11px;color:var(--text-muted);margin-top:2px">${v.operator}</div>
                            </div>
                            <div class="flex gap-1 align-center">
                                <span class="status-dot" style="background:${sc[v.status] || 'var(--success)'};box-shadow:0 0 6px ${sc[v.status] || 'var(--success)'}"></span>
                                <span style="font-size:14px">${v.dir || '—'}</span>
                            </div>
                        </div>
                        <div style="font-size:11.5px;color:var(--text-secondary);margin-bottom:10px"><i class="fas fa-map-marker-alt" style="font-size:10px"></i> ${v.location}</div>
                        <div class="vehicle-stats">
                            <div class="vehicle-stat">
                                <div class="vehicle-stat-value" style="color:${v.speed > v.limit ? 'var(--danger)' : 'var(--text-primary)'}">${v.speed}</div>
                                <div class="vehicle-stat-label">km/h</div>
                            </div>
                            <div class="vehicle-stat">
                                <div class="vehicle-stat-value">${v.limit}</div>
                                <div class="vehicle-stat-label">Batas</div>
                            </div>
                            <div class="vehicle-stat">
                                <div class="vehicle-stat-value" style="color:${v.fuel>50?'var(--success)':v.fuel>25?'var(--warning)':'var(--danger)'}">${v.fuel}%</div>
                                <div class="vehicle-stat-label">Fuel</div>
                            </div>
                        </div>
                    </div>`;
                }).join('')}
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.vehicleTracking = function () {
    var map = L.map('tracking-map', { zoomControl: false }).setView([-0.5072, 117.1536], 14);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    MineSafe.registerMap(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution:'©CartoDB', maxZoom:19 }).addTo(map);

    var zones = [
        {coords:[[-0.500,117.140],[-0.490,117.140],[-0.490,117.155],[-0.500,117.155]], color:'#3b82f6', name:'Pit A', fill:0.08},
        {coords:[[-0.510,117.158],[-0.500,117.158],[-0.500,117.170],[-0.510,117.170]], color:'#10b981', name:'Pit B', fill:0.08},
        {coords:[[-0.515,117.145],[-0.508,117.145],[-0.508,117.157],[-0.515,117.157]], color:'#ef4444', name:'Pit C — RESTRICTED', fill:0.1},
        {coords:[[-0.498,117.162],[-0.492,117.162],[-0.492,117.172],[-0.498,117.172]], color:'#8b5cf6', name:'ROM', fill:0.08},
    ];
    zones.forEach(function(z) {
        L.polygon(z.coords, {color:z.color, weight:2, fillOpacity:z.fill, dashArray:'4,4'})
            .bindTooltip(z.name, {className:'map-tooltip'}).addTo(map);
    });

    var vehicles = MineSafe.data.units.filter(function (u) { return u.status !== 'offline'; });
    var colorMap = {online:'#10b981', active:'#10b981', warning:'#f59e0b', alert:'#f59e0b', danger:'#ef4444', violation:'#ef4444', idle:'#64748b'};
    var markers = vehicles.map(function(v) {
        var c = colorMap[v.status] || '#10b981';
        var icon = L.divIcon({
            className:'',
            html:'<div style="background:' + c + ';width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,255,255,0.9);box-shadow:0 0 12px ' + c + '"></div>',
            iconSize:[12,12], iconAnchor:[6,6]
        });
        return {
            marker: L.marker([v.lat, v.lng], {icon:icon})
                .bindPopup('<b style="color:#f1f5f9">' + v.id + '</b><br>Driver: ' + v.operator + '<br>Speed: <b style="color:' + c + '">' + v.speed + ' km/h</b>')
                .addTo(map),
            data: v
        };
    });

    MineSafe.registerInterval(setInterval(function() {
        markers.forEach(function(m) {
            var c = colorMap[m.data.status] || '#10b981';
            m.marker.setLatLng([m.data.lat, m.data.lng]);
            m.marker.setPopupContent('<b style="color:#f1f5f9">' + m.data.id + '</b><br>Driver: ' + m.data.operator + '<br>Speed: <b style="color:' + c + '">' + m.data.speed + ' km/h</b>');
            
            var icon = L.divIcon({
                className:'',
                html:'<div style="background:' + c + ';width:12px;height:12px;border-radius:50%;border:2px solid rgba(255,255,255,0.9);box-shadow:0 0 12px ' + c + '"></div>',
                iconSize:[12,12], iconAnchor:[6,6]
            });
            m.marker.setIcon(icon);
        });
    }, 2000));
};

/* ==================== OPERATOR MANAGEMENT ==================== */
MineSafe.pages.operatorManagement = function () {
    var operators = [
        {id:'OP-2024-001', name:'Suprianto B.', nik:'6201234567890001', unit:'HD-785-042', license:'SIM B2', expire:'2025-12-31', shift:'Shift 1', fatigue:72, violations:7, status:'active'},
        {id:'OP-2024-002', name:'Bambang Santoso', nik:'6201234567890002', unit:'DT-777-015', license:'SIM B2', expire:'2026-03-15', shift:'Shift 1', fatigue:45, violations:5, status:'alert'},
        {id:'OP-2024-003', name:'Rudi Hartono', nik:'6201234567890003', unit:'EX-200-018', license:'SIM B2', expire:'2026-06-30', shift:'Shift 1', fatigue:30, violations:3, status:'active'},
        {id:'OP-2024-004', name:'Agus Waluyo', nik:'6201234567890004', unit:'GD-825-003', license:'SIM B2', expire:'2024-09-30', shift:'Off', fatigue:0, violations:4, status:'off'},
        {id:'OP-2024-005', name:'Edi Kusuma', nik:'6201234567890005', unit:'HD-785-067', license:'SIM B1', expire:'2025-08-15', shift:'Shift 1', fatigue:55, violations:3, status:'active'},
        {id:'OP-2024-006', name:'Joko Purnomo', nik:'6201234567890006', unit:'WD-180-009', license:'SIM B2', expire:'2026-01-20', shift:'Shift 1', fatigue:88, violations:2, status:'fatigue'},
    ];
    var stClass = {active:'badge-success', alert:'badge-danger', off:'badge-outline', fatigue:'badge-warning'};
    var stLabel = {active:'Aktif', alert:'Alert', off:'Off Duty', fatigue:'Fatigue'};

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-id-card" style="color:var(--accent)"></i> Operator Management</h1>
                <p class="page-subtitle">Manajemen data operator dan monitoring fatigue level</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm"><i class="fas fa-file-export"></i> Export</button>
                <button class="btn btn-primary btn-sm" onclick="MineSafe.toast('Form tambah operator','info')"><i class="fas fa-plus"></i> Tambah Operator</button>
            </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--accent)">
                <div class="stat-card-icon blue"><i class="fas fa-users"></i></div>
                <div class="stat-card-info"><div class="stat-card-value">1,842</div><div class="stat-card-label">Total Operator On-Site</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-user-check"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">1,738</div><div class="stat-card-label">Operator Aktif Bertugas</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-person-falling"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-warning">14</div><div class="stat-card-label">Fatigue Alert</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-id-card-clip"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-danger">3</div><div class="stat-card-label">SIM Segera Expired</div></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-table"></i> Daftar Operator</div>
                <div class="search-box">
                    <i class="fas fa-search"></i>
                    <input type="text" placeholder="Cari nama, ID, unit..." style="width:220px">
                </div>
            </div>
            <div class="data-table">
                <table class="table">
                    <thead>
                        <tr><th>ID Operator</th><th>Nama</th><th>Unit Assigned</th><th>Lisensi</th><th>Expire</th><th>Shift</th><th>Fatigue Level</th><th>Pelanggaran</th><th>Status</th><th>Aksi</th></tr>
                    </thead>
                    <tbody>
                        ${operators.map(o => `<tr>
                            <td><span class="mono-text" style="color:var(--accent)">${o.id}</span></td>
                            <td><strong>${o.name}</strong></td>
                            <td><span class="badge badge-info">${o.unit}</span></td>
                            <td>${o.license}</td>
                            <td style="color:${new Date(o.expire) < new Date() ? 'var(--danger)' : 'var(--text-secondary)'};font-size:12px">${o.expire}</td>
                            <td><span class="badge badge-outline">${o.shift}</span></td>
                            <td>
                                <div class="flex gap-1 align-center">
                                    <div class="progress" style="width:70px;height:5px">
                                        <div class="progress-bar" style="width:${o.fatigue}%;background:${o.fatigue>80?'var(--danger)':o.fatigue>60?'var(--warning)':'var(--success)'}"></div>
                                    </div>
                                    <span style="font-size:12px;font-weight:600;color:${o.fatigue>80?'var(--danger)':o.fatigue>60?'var(--warning)':'var(--success)'}">${o.fatigue}%</span>
                                </div>
                            </td>
                            <td><span class="badge ${o.violations>=5?'badge-danger':o.violations>=3?'badge-warning':'badge-outline'}">${o.violations}</span></td>
                            <td><span class="badge ${stClass[o.status]}">${stLabel[o.status]}</span></td>
                            <td><div class="flex gap-1">
                                <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast('Detail ${o.name}','info')"><i class="fas fa-eye"></i></button>
                                <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast('Edit operator','info')"><i class="fas fa-pen"></i></button>
                            </div></td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
};

/* ==================== DYNAMIC ACTIONS ==================== */
MineSafe.addUnit = function () {
    var id = document.getElementById('add-unit-id').value;
    var type = document.getElementById('add-unit-type').value;
    var brand = document.getElementById('add-unit-brand').value || '—';
    var year = document.getElementById('add-unit-year').value || new Date().getFullYear();
    var operator = '—'; // Initially unassigned
    var location = 'Workshop Area';
    
    if (!id) {
        MineSafe.toast('Unit ID wajib diisi', 'warning');
        return;
    }

    var newUnit = {
        id: id.toUpperCase(),
        type: type,
        brand: brand,
        year: parseInt(year),
        status: 'active',
        location: location,
        operator: operator,
        fuel: 100,
        hour: 0,
        last: 'Baru saja',
        sev: 'online',
        speed: 0,
        limit: type === 'Excavator' || type === 'Bulldozer' ? 15 : (type === 'Motor Grader' ? 30 : 40),
        lat: -0.485 + (Math.random() - 0.5) * 0.005,
        lng: 117.162 + (Math.random() - 0.5) * 0.005,
        dir: '—'
    };

    MineSafe.data.units.unshift(newUnit);
    MineSafe.closeModal('modal-add-unit');
    MineSafe.toast('Unit ' + id + ' berhasil ditambahkan ke inventaris!', 'success');
    
    // Clear form fields
    document.getElementById('add-unit-id').value = '';
    document.getElementById('add-unit-brand').value = '';
    document.getElementById('add-unit-year').value = '';

    // Re-render Data Unit page
    MineSafe.navigate('data-unit');
};
