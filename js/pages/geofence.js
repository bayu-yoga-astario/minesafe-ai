/* ============================================================
   MineSafe AI — Geofence Management Pages v2.0
   ============================================================ */

/* ==================== GEOFENCE AREA ==================== */
MineSafe.pages.geofenceArea = function () {
    var zones = [
        {id:'GEO-001', name:'Pit A — Blok 1', type:'Mining Zone', status:'active', area:'48.2 ha', units:87, violations:0, color:'#3b82f6', risk:'low'},
        {id:'GEO-002', name:'Pit B — Blok 3', type:'Mining Zone', status:'active', area:'62.7 ha', units:65, violations:0, color:'#10b981', risk:'low'},
        {id:'GEO-003', name:'Pit C — Blok 2', type:'Restricted Zone', status:'restricted', area:'31.5 ha', units:3, violations:5, color:'#ef4444', risk:'critical'},
        {id:'GEO-004', name:'ROM Area', type:'Processing Zone', status:'active', area:'18.4 ha', units:22, violations:0, color:'#8b5cf6', risk:'low'},
        {id:'GEO-005', name:'Hauling Road S3', type:'Road Corridor', status:'active', area:'12.8 ha', units:34, violations:8, color:'#f59e0b', risk:'medium'},
        {id:'GEO-006', name:'Fuel Station', type:'Service Zone', status:'active', area:'4.2 ha', units:8, violations:0, color:'#06b6d4', risk:'low'},
        {id:'GEO-007', name:'Blasting Area B2', type:'No-Go Zone', status:'blasting', area:'22.1 ha', units:0, violations:1, color:'#ef4444', risk:'high'},
        {id:'GEO-008', name:'Workshop Area', type:'Maintenance Zone', status:'active', area:'8.6 ha', units:18, violations:0, color:'#64748b', risk:'low'},
    ];

    var riskClass = {low:'badge-success', medium:'badge-warning', high:'badge-danger', critical:'badge-danger'};
    var statusClass = {active:'badge-success', restricted:'badge-danger', blasting:'badge-danger'};

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-draw-polygon" style="color:var(--accent)"></i> Geofence Area</h1>
                <p class="page-subtitle">Manajemen batas area dan zona operasional pertambangan</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm"><i class="fas fa-download"></i> Export KML</button>
                <button class="btn btn-primary btn-sm" onclick="MineSafe.toast('Buka editor geofence','info')"><i class="fas fa-plus"></i> Buat Zona Baru</button>
            </div>
        </div>

        <!-- Stats -->
        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--accent)">
                <div class="stat-card-icon blue"><i class="fas fa-map"></i></div>
                <div class="stat-card-info"><div class="stat-card-value">24</div><div class="stat-card-label">Total Zona Aktif</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-ban"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-danger">3</div><div class="stat-card-label">Restricted Zone</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-exclamation-triangle"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-warning">14</div><div class="stat-card-label">Breach Bulan Ini</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-check-circle"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">98.6%</div><div class="stat-card-label">Compliance Rate</div></div>
            </div>
        </div>

        <div class="grid-2-1">
            <!-- Map -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-map" style="color:var(--cyan)"></i> Peta Geofence</div>
                    <div class="flex gap-1">
                        <button class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-layer-group"></i></button>
                        <button class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-expand"></i></button>
                    </div>
                </div>
                <div id="geofence-map" style="height:480px"></div>
                <div class="map-legend">
                    <div class="legend-item"><span class="legend-dot" style="background:#3b82f6"></span>Mining Zone</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>Restricted</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#8b5cf6"></span>Processing</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span>Road</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#06b6d4"></span>Service</div>
                </div>
            </div>

            <!-- Zone List -->
            <div style="display:flex;flex-direction:column;gap:10px;max-height:560px;overflow-y:auto">
                ${zones.map(z => `
                <div class="zone-card" style="border-left:4px solid ${z.color}" onclick="MineSafe.toast('Detail zona ${z.name}','info')">
                    <div class="zone-card-header">
                        <div class="zone-color-dot" style="background:${z.color}"></div>
                        <div style="flex:1;min-width:0">
                            <div style="font-size:13px;font-weight:600">${z.name}</div>
                            <div style="font-size:11px;color:var(--text-muted)">${z.id} · ${z.type}</div>
                        </div>
                        <span class="badge ${statusClass[z.status]}">${z.status}</span>
                    </div>
                    <div class="zone-card-body">
                        <div class="zone-meta">
                            <div class="zone-meta-item"><i class="fas fa-expand-arrows-alt" style="font-size:10px"></i>${z.area}</div>
                            <div class="zone-meta-item"><i class="fas fa-truck" style="font-size:10px;color:var(--accent)"></i>${z.units} unit</div>
                            <div class="zone-meta-item"><span class="badge ${riskClass[z.risk]}" style="font-size:10px">${z.risk.toUpperCase()}</span></div>
                            ${z.violations > 0 ? `<div class="zone-meta-item"><span class="badge badge-danger" style="font-size:10px">${z.violations} breach</span></div>` : ''}
                        </div>
                    </div>
                </div>`).join('')}
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.geofenceArea = function () {
    var map = L.map('geofence-map', { zoomControl: false }).setView([-0.504, 117.156], 14);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    MineSafe.registerMap(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution:'©CartoDB', maxZoom:19 }).addTo(map);

    var zones = [
        {coords:[[-0.500,117.140],[-0.490,117.140],[-0.490,117.155],[-0.500,117.155]], color:'#3b82f6', name:'Pit A — Blok 1 (Mining Zone)'},
        {coords:[[-0.510,117.158],[-0.500,117.158],[-0.500,117.170],[-0.510,117.170]], color:'#10b981', name:'Pit B — Blok 3 (Mining Zone)'},
        {coords:[[-0.515,117.145],[-0.508,117.145],[-0.508,117.157],[-0.515,117.157]], color:'#ef4444', name:'⚠ Pit C — RESTRICTED'},
        {coords:[[-0.498,117.162],[-0.492,117.162],[-0.492,117.172],[-0.498,117.172]], color:'#8b5cf6', name:'ROM Area (Processing)'},
        {coords:[[-0.488,117.148],[-0.483,117.148],[-0.483,117.155],[-0.488,117.155]], color:'#06b6d4', name:'Fuel Station (Service)'},
        {coords:[[-0.485,117.162],[-0.480,117.162],[-0.480,117.170],[-0.485,117.170]], color:'#64748b', name:'Workshop Area (Maintenance)'},
    ];

    zones.forEach(function(z) {
        L.polygon(z.coords, {
            color: z.color, weight: 2.5, fillOpacity: 0.15,
            dashArray: z.color === '#ef4444' ? '6,3' : null
        }).bindTooltip(z.name, {className:'map-tooltip', permanent: false}).addTo(map);
    });
};

/* ==================== ZONE MONITORING ==================== */
MineSafe.pages.zoneMonitoring = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-eye" style="color:var(--accent)"></i> Zone Monitoring</h1>
                <p class="page-subtitle">Live monitoring unit dan pelanggaran per zona geofence</p>
            </div>
            <div class="page-actions">
                <select class="form-select" style="width:160px;padding:7px 28px 7px 10px;font-size:13px">
                    <option>Semua Zona</option>
                    <option>Pit A</option><option>Pit B</option><option>Pit C</option><option>ROM</option>
                </select>
            </div>
        </div>

        <div class="grid-3 mb-3">
            ${[
                {name:'Pit A — Blok 1', units:87, violations:0, status:'normal', color:'#10b981', pct:97},
                {name:'Pit B — Blok 3', units:65, violations:0, status:'normal', color:'#10b981', pct:94},
                {name:'Pit C — RESTRICTED', units:3, violations:5, status:'critical', color:'#ef4444', pct:76},
                {name:'ROM Area', units:22, violations:0, status:'normal', color:'#10b981', pct:91},
                {name:'Hauling Road', units:34, violations:8, status:'warning', color:'#f59e0b', pct:88},
                {name:'Fuel Station', units:8, violations:0, status:'normal', color:'#10b981', pct:99},
            ].map(z => `
            <div class="card" style="border-top:3px solid ${z.color}">
                <div class="card-header" style="padding:12px 16px">
                    <div class="card-title" style="font-size:13px">${z.name}</div>
                    <span class="status-dot" style="background:${z.color};box-shadow:0 0 8px ${z.color}"></span>
                </div>
                <div class="card-body" style="padding:14px 16px">
                    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px">
                        <div style="text-align:center;padding:8px;background:rgba(51,65,85,0.2);border-radius:8px">
                            <div style="font-size:20px;font-weight:700;color:var(--accent)">${z.units}</div>
                            <div style="font-size:11px;color:var(--text-muted)">Unit Aktif</div>
                        </div>
                        <div style="text-align:center;padding:8px;background:rgba(51,65,85,0.2);border-radius:8px">
                            <div style="font-size:20px;font-weight:700;color:${z.violations>0?'var(--danger)':'var(--success)'}">${z.violations}</div>
                            <div style="font-size:11px;color:var(--text-muted)">Breach</div>
                        </div>
                    </div>
                    <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:12px">
                        <span>Safety Score</span>
                        <span style="font-weight:700;color:${z.color}">${z.pct}%</span>
                    </div>
                    <div class="progress">
                        <div class="progress-bar" style="width:${z.pct}%;background:${z.color}"></div>
                    </div>
                </div>
            </div>`).join('')}
        </div>

        <!-- Events table -->
        <div class="card">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-history"></i> Log Breach Geofence</div>
            </div>
            <div class="data-table">
                <table class="table">
                    <thead><tr><th>Waktu</th><th>Unit</th><th>Zona</th><th>Tipe Event</th><th>Durasi</th><th>Koordinat</th><th>Status</th></tr></thead>
                    <tbody>
                        ${[
                            {time:'16:00', unit:'DT-777-015', zone:'Pit C — RESTRICTED', event:'Unauthorized Entry', dur:'4m 32s', coord:'-0.5124, 117.1521', status:'open'},
                            {time:'14:55', unit:'HD-785-042', zone:'Hauling Road S3', event:'Speed Violation', dur:'1m 15s', coord:'-0.4934, 117.1478', status:'resolved'},
                            {time:'13:20', unit:'EX-200-018', zone:'Blasting Area B2', event:'No-Go Zone Entry', dur:'2m 08s', coord:'-0.5089, 117.1456', status:'resolved'},
                            {time:'11:45', unit:'GD-825-003', zone:'Restricted Zone North', event:'Unauthorized Entry', dur:'0m 45s', coord:'-0.4981, 117.1512', status:'resolved'},
                        ].map(e => `<tr>
                            <td><span class="mono-text">${e.time}</span></td>
                            <td><strong style="color:var(--accent)">${e.unit}</strong></td>
                            <td>${e.zone}</td>
                            <td><span class="badge badge-danger">${e.event}</span></td>
                            <td><span class="mono-text">${e.dur}</span></td>
                            <td style="font-size:11px;color:var(--text-muted)">${e.coord}</td>
                            <td><span class="badge ${e.status==='open'?'badge-danger':'badge-success'}">${e.status}</span></td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
};

/* ==================== ZONE CATEGORIES ==================== */
MineSafe.pages.zoneCategories = function () {
    var cats = [
        {name:'Mining Zone', color:'#3b82f6', icon:'fa-mountain', count:6, desc:'Area aktif penambangan mineral', speed:30, access:'Operator berlisensi'},
        {name:'Restricted Zone', color:'#ef4444', icon:'fa-ban', count:3, desc:'Area terbatas, akses sangat ketat', speed:15, access:'Supervisor + Izin Khusus'},
        {name:'Processing Zone', color:'#8b5cf6', icon:'fa-industry', count:4, desc:'Area pengolahan material ROM', speed:20, access:'Operator ROM berlisensi'},
        {name:'Road Corridor', color:'#f59e0b', icon:'fa-road', count:8, desc:'Jalur hauling dan transportasi', speed:40, access:'Semua unit beroperasi'},
        {name:'Service Zone', color:'#06b6d4', icon:'fa-gas-pump', count:3, desc:'Area BBM, workshop, dan layanan', speed:10, access:'Unit membutuhkan layanan'},
        {name:'No-Go Zone', color:'#ef4444', icon:'fa-skull-crossbones', count:2, desc:'Area blasting dan zona berbahaya', speed:0, access:'DILARANG KERAS'},
    ];

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-layer-group" style="color:var(--accent)"></i> Zone Categories</h1>
                <p class="page-subtitle">Konfigurasi kategori dan aturan geofence zona operasional</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-primary btn-sm" onclick="MineSafe.toast('Tambah kategori zona','info')"><i class="fas fa-plus"></i> Tambah Kategori</button>
            </div>
        </div>

        <div class="grid-3">
            ${cats.map(c => `
            <div class="card" style="border-top:3px solid ${c.color}">
                <div class="card-header">
                    <div style="display:flex;align-items:center;gap:10px">
                        <div style="width:38px;height:38px;border-radius:10px;background:${c.color}20;display:flex;align-items:center;justify-content:center;color:${c.color};font-size:16px">
                            <i class="fas ${c.icon}"></i>
                        </div>
                        <div>
                            <div style="font-size:13.5px;font-weight:600">${c.name}</div>
                            <div style="font-size:11px;color:var(--text-muted)">${c.count} zona aktif</div>
                        </div>
                    </div>
                    <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast('Edit ${c.name}','info')"><i class="fas fa-pen"></i></button>
                </div>
                <div class="card-body" style="padding:14px 16px">
                    <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:12px">${c.desc}</p>
                    <div style="display:flex;flex-direction:column;gap:8px">
                        <div style="display:flex;justify-content:space-between;font-size:12px">
                            <span style="color:var(--text-muted)"><i class="fas fa-tachometer-alt" style="font-size:10px"></i> Batas Kecepatan</span>
                            <span style="font-weight:600;color:${c.speed===0?'var(--danger)':c.color}">${c.speed === 0 ? 'DILARANG' : c.speed + ' km/h'}</span>
                        </div>
                        <div style="display:flex;justify-content:space-between;font-size:12px">
                            <span style="color:var(--text-muted)"><i class="fas fa-user-shield" style="font-size:10px"></i> Akses</span>
                            <span style="font-weight:500;font-size:11px;text-align:right;max-width:160px;color:var(--text-secondary)">${c.access}</span>
                        </div>
                    </div>
                </div>
            </div>`).join('')}
        </div>
    </div>`;
};
