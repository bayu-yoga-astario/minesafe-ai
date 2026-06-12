/* ============================================================
   MineSafe AI — Dashboard Page v2.0
   ============================================================ */

MineSafe.pages.dashboard = function () {
    return `
    <div class="page" id="page-dashboard">

        <!-- Live Status Bar -->
        <div class="live-status-bar">
            <div class="live-dot"></div>
            <span style="color:var(--success);font-weight:600;font-size:11px">SISTEM AKTIF</span>
            <span class="separator">|</span>
            <span id="live-clock" style="font-family:monospace;font-size:12px"></span>
            <span class="separator">|</span>
            <span>Pit A · Pit B · Pit C · ROM Area · Hauling Road · Fuel Station</span>
            <div class="live-status-right">
                <span class="status-chip online"><i class="fas fa-satellite-dish"></i> GPS Online 247</span>
                <span class="status-chip online"><i class="fas fa-wifi"></i> Telemetry OK</span>
                <span class="status-chip warning"><i class="fas fa-triangle-exclamation"></i> 3 Alert Aktif</span>
                <span class="status-chip info"><i class="fas fa-cloud-sun"></i> Cerah 32°C</span>
            </div>
        </div>

        <!-- Page Header -->
        <div class="page-header">
            <div>
                <h1 class="page-title">Operations Control Center
                    <span style="font-size:14px;font-weight:400;color:var(--text-muted);margin-left:8px">· Site Kalimantan Timur</span>
                </h1>
                <p class="page-subtitle">Real-time monitoring keselamatan operasional pertambangan — Shift 1 (06:00 – 14:00 WITA)</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Laporan diunduh','success')">
                    <i class="fas fa-download"></i> Export Report
                </button>
                <button class="btn btn-outline btn-sm" onclick="MineSafe.navigate('risk-prediction')">
                    <i class="fas fa-robot" style="color:var(--cyan)"></i> AI Risk
                </button>
                <button class="btn btn-danger btn-sm" onclick="MineSafe.navigate('active-alerts')">
                    <i class="fas fa-bell"></i> Alert Aktif
                    <span class="btn-badge">3</span>
                </button>
            </div>
        </div>

        <!-- KPI Stats -->
        <div class="stats-grid stats-grid-5">
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-truck-monster"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-success">247</div>
                    <div class="stat-card-label">Unit Aktif Beroperasi</div>
                    <div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> +12 dari kemarin</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--accent)">
                <div class="stat-card-icon blue"><i class="fas fa-users"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value">1,842</div>
                    <div class="stat-card-label">Operator On-Site</div>
                    <div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> 94.3% kehadiran</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-triangle-exclamation"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-warning">3</div>
                    <div class="stat-card-label">Alert Aktif Saat Ini</div>
                    <div class="stat-card-trend down"><i class="fas fa-arrow-down"></i> Turun 8 dari kemarin</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-ban"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-danger">18</div>
                    <div class="stat-card-label">Pelanggaran Hari Ini</div>
                    <div class="stat-card-trend down"><i class="fas fa-arrow-down"></i> Turun 23% vs minggu lalu</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--cyan)">
                <div class="stat-card-icon cyan"><i class="fas fa-shield-halved"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value" style="color:var(--cyan)">98.7%</div>
                    <div class="stat-card-label">Safety Score Keseluruhan</div>
                    <div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> +0.3% dari bulan lalu</div>
                </div>
            </div>
        </div>

        <!-- Row 1: Map + Alert Feed -->
        <div class="grid-2-1 mb-3">
            <!-- Live Map -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title">
                        <i class="fas fa-map" style="color:var(--cyan)"></i>
                        Live Operations Map
                        <span class="badge badge-success" style="font-size:9px"><i class="fas fa-circle" style="font-size:6px"></i> LIVE</span>
                    </div>
                    <div class="flex gap-1">
                        <button class="btn btn-ghost btn-sm btn-icon" title="Layers"><i class="fas fa-layer-group"></i></button>
                        <button class="btn btn-ghost btn-sm btn-icon" title="Fullscreen"><i class="fas fa-expand"></i></button>
                    </div>
                </div>
                <div id="dashboard-map" style="height:420px;"></div>
                <div class="map-legend">
                    <div class="legend-item"><span class="legend-dot" style="background:#10b981"></span>Unit Aktif</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>Pelanggaran</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#f59e0b"></span>Alert</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#3b82f6;opacity:0.6"></span>Geofence</div>
                    <div class="legend-item"><span class="legend-dot" style="background:#8b5cf6;opacity:0.6"></span>Zona Terbatas</div>
                </div>
            </div>

            <!-- Alert Feed -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-bell" style="color:var(--warning)"></i> Alert Terkini</div>
                    <button class="btn btn-ghost btn-sm" onclick="MineSafe.navigate('active-alerts')">Lihat Semua <i class="fas fa-arrow-right" style="font-size:10px"></i></button>
                </div>
                <div style="max-height:454px;overflow-y:auto;" id="alert-feed">
                    ${buildAlertFeed()}
                </div>
            </div>
        </div>

        <!-- Row 2: Charts -->
        <div class="grid-3 mb-3">
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-chart-line" style="color:var(--accent)"></i> Tren Pelanggaran (7 Hari)</div>
                    <span class="badge badge-danger">-23%</span>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px">
                        <canvas id="chart-violations"></canvas>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-chart-pie" style="color:var(--violet)"></i> Kategori Pelanggaran</div>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px">
                        <canvas id="chart-viol-cat"></canvas>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-clock" style="color:var(--cyan)"></i> Aktivitas per Shift</div>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px">
                        <canvas id="chart-shifts"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <!-- Row 3: AI Risk + Top Violations + Zone Safety -->
        <div class="grid-3 mb-3">
            <!-- AI Risk Card -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-robot" style="color:var(--cyan)"></i> AI Risk Assessment</div>
                    <span class="badge badge-warning">MEDIUM</span>
                </div>
                <div class="card-body text-center" style="padding-top:12px">
                    <div class="risk-gauge-wrap">
                        <canvas id="chart-risk-gauge" width="220" height="130"></canvas>
                        <div class="risk-gauge-value">
                            <span class="risk-score text-warning" style="font-size:30px">62</span>
                            <span class="risk-label">/100</span>
                        </div>
                    </div>
                    <div class="risk-factors mt-2">
                        ${[
                            {label:'Kondisi Cuaca', val:40, color:'var(--warning)', level:'Sedang'},
                            {label:'Traffic Density', val:75, color:'var(--danger)', level:'Tinggi'},
                            {label:'Operator Fatigue', val:30, color:'var(--success)', level:'Rendah'},
                            {label:'Kondisi Jalan', val:55, color:'var(--warning)', level:'Sedang'},
                            {label:'Visibility', val:20, color:'var(--success)', level:'Baik'},
                        ].map(f => `
                        <div class="risk-factor-item">
                            <span>${f.label}</span>
                            <div class="risk-mini-bar"><div class="risk-mini-fill" style="width:${f.val}%;background:${f.color}"></div></div>
                            <span style="color:${f.color}">${f.level}</span>
                        </div>`).join('')}
                    </div>
                    <button class="btn btn-outline btn-sm w-full mt-2" onclick="MineSafe.navigate('risk-prediction')">
                        <i class="fas fa-robot"></i> Analisis Lengkap AI
                    </button>
                </div>
            </div>

            <!-- Top Violations -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-ranking-star" style="color:var(--orange)"></i> Unit Pelanggaran Tertinggi</div>
                    <button class="btn btn-ghost btn-sm" onclick="MineSafe.navigate('violations')">Detail</button>
                </div>
                <div class="top-viol-list">
                    ${[
                        {unit:'HD-785-042', type:'Overspeeding', count:7, driver:'Suprianto B.', site:'Hauling Road S3'},
                        {unit:'DT-777-015', type:'Geofence Breach', count:5, driver:'Bambang Santoso', site:'Pit C Batas Utara'},
                        {unit:'GD-825-003', type:'Overspeeding', count:4, driver:'Agus Waluyo', site:'Road R7'},
                        {unit:'EX-200-018', type:'No-Go Zone Entry', count:3, driver:'Rudi Hartono', site:'Restricted Zone B'},
                        {unit:'HD-785-067', type:'Speeding', count:3, driver:'Edi Kusuma', site:'Hauling Road N1'},
                    ].map((v,i) => `
                    <div class="top-viol-item">
                        <div class="top-viol-rank rank-${i+1}">${i+1}</div>
                        <div class="top-viol-info">
                            <div class="top-viol-unit">${v.unit}</div>
                            <div class="top-viol-driver">${v.driver} · <span style="color:var(--warning)">${v.type}</span></div>
                        </div>
                        <div class="top-viol-count"><span class="badge badge-danger">${v.count}×</span></div>
                    </div>`).join('')}
                </div>
                <div class="card-footer">
                    <span style="font-size:12px;color:var(--text-muted)">Total: 22 pelanggaran hari ini</span>
                    <button class="btn btn-outline btn-sm" onclick="MineSafe.navigate('violations')">Lihat Semua</button>
                </div>
            </div>

            <!-- Safety Score by Zone -->
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-shield-halved" style="color:var(--success)"></i> Safety Score per Area</div>
                    <span class="badge badge-success">98.7% Avg</span>
                </div>
                <div class="card-body">
                    <div class="zone-scores">
                        ${[
                            {name:'Pit A — Blok 1', score:97, color:'var(--success)'},
                            {name:'Pit B — Blok 3', score:94, color:'var(--success)'},
                            {name:'ROM Area', score:91, color:'var(--success)'},
                            {name:'Hauling Road', score:88, color:'var(--warning)'},
                            {name:'Fuel Station', score:99, color:'var(--success)'},
                            {name:'Pit C — Blok 2', score:76, color:'var(--danger)'},
                        ].map(z => `
                        <div class="zone-score-item">
                            <div class="flex-between mb-1">
                                <span style="font-size:12.5px">${z.name}</span>
                                <span style="font-size:13px;font-weight:700;color:${z.color}">${z.score}%</span>
                            </div>
                            <div class="progress">
                                <div class="progress-bar" style="width:${z.score}%;background:${z.color}"></div>
                            </div>
                        </div>`).join('')}
                    </div>
                </div>
            </div>
        </div>

        <!-- Row 4: Monthly Safety + Production -->
        <div class="grid-2 mb-3">
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-chart-area" style="color:var(--success)"></i> Safety Performance — 6 Bulan Terakhir</div>
                    <select class="form-select" style="width:auto;padding:4px 28px 4px 10px;font-size:12px">
                        <option>2026</option><option>2025</option>
                    </select>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:220px">
                        <canvas id="chart-monthly-safety"></canvas>
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-industry" style="color:var(--violet)"></i> Operasional Unit per Kategori</div>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:220px">
                        <canvas id="chart-fleet-cat"></canvas>
                    </div>
                </div>
            </div>
        </div>

        <!-- Row 5: Recent Event Log -->
        <div class="card mb-3">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-list-ul" style="color:var(--accent)"></i> Log Kejadian Terkini</div>
                <div class="flex gap-1">
                    <select class="form-select" style="width:auto;padding:5px 28px 5px 10px;font-size:12px">
                        <option>Semua Severity</option>
                        <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
                    </select>
                    <button class="btn btn-ghost btn-sm" onclick="MineSafe.navigate('incident-reporting')">
                        Lihat Semua <i class="fas fa-arrow-right" style="font-size:10px"></i>
                    </button>
                </div>
            </div>
            <div class="data-table">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Waktu</th>
                            <th>Unit ID</th>
                            <th>Operator</th>
                            <th>Kejadian</th>
                            <th>Lokasi</th>
                            <th>Severity</th>
                            <th>Status</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${buildEventLog()}
                    </tbody>
                </table>
            </div>
        </div>

    </div>`;
};

/* ----------------------------------------------------------
   Helpers
   ---------------------------------------------------------- */
function buildAlertFeed() {
    var alerts = MineSafe.data.alerts;
    return alerts.map(function(a) {
        var alertType = a.severity === 'critical' || a.severity === 'high' ? 'danger' : (a.severity === 'medium' ? 'warning' : 'info');
        return '<div class="alert-feed-item alert-feed-' + alertType + '">' +
            '<div class="alert-feed-icon"><i class="fas ' + a.icon + '"></i></div>' +
            '<div class="alert-feed-content">' +
                '<div class="alert-feed-title">' + a.type + ' (' + a.unit + ')</div>' +
                '<div class="alert-feed-desc">' + a.desc + '</div>' +
                '<div class="alert-feed-time"><i class="far fa-clock"></i> ' + a.timeText + '</div>' +
            '</div>' +
            '<button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast(\'Alert ditangani\',\'success\')" title="Dismiss"><i class="fas fa-times"></i></button>' +
        '</div>';
    }).join('');
}

function buildEventLog() {
    var rows = MineSafe.data.events;
    var sevClass = {critical:'badge-danger', high:'badge-danger', medium:'badge-warning', low:'badge-info'};
    var statusClass = {open:'badge-danger', investigating:'badge-warning', scheduled:'badge-info', resolved:'badge-success'};
    return rows.map(function(r) {
        return '<tr>' +
            '<td><span class="mono-text">' + r.time + '</span></td>' +
            '<td><strong style="color:var(--accent)">' + r.unit + '</strong></td>' +
            '<td>' + r.driver + '</td>' +
            '<td>' + r.event + '</td>' +
            '<td style="color:var(--text-secondary);font-size:12px">' + r.loc + '</td>' +
            '<td><span class="badge ' + (sevClass[r.sev] || 'badge-info') + '">' + r.sev.toUpperCase() + '</span></td>' +
            '<td><span class="badge ' + (statusClass[r.status] || 'badge-success') + '">' + r.status + '</span></td>' +
            '<td><div class="flex gap-1">' +
                '<button class="btn btn-ghost btn-sm btn-icon" title="Detail" onclick="MineSafe.toast(\'Detail ' + r.unit + '\',\'info\')"><i class="fas fa-eye"></i></button>' +
                '<button class="btn btn-ghost btn-sm btn-icon" title="Assign" onclick="MineSafe.toast(\'Assign kejadian\',\'success\')"><i class="fas fa-user-check"></i></button>' +
            '</div></td>' +
        '</tr>';
    }).join('');
}

/* ----------------------------------------------------------
   After Render
   ---------------------------------------------------------- */
MineSafe.afterRender.dashboard = function () {
    // Clock
    function tick() {
        var el = document.getElementById('live-clock');
        if (el) el.textContent = new Date().toLocaleTimeString('id-ID');
    }
    tick();
    MineSafe.registerInterval(setInterval(tick, 1000));

    // ---- MAP ----
    var map = L.map('dashboard-map', { zoomControl: false }).setView([-0.5072, 117.1536], 14);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    MineSafe.registerMap(map);

    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '©CartoDB', maxZoom: 19
    }).addTo(map);

    // Zones
    var zones = [
        {coords:[[-0.500,117.140],[-0.490,117.140],[-0.490,117.155],[-0.500,117.155]], color:'#3b82f6', name:'Pit A — Blok 1', fill:0.1},
        {coords:[[-0.510,117.158],[-0.500,117.158],[-0.500,117.170],[-0.510,117.170]], color:'#10b981', name:'Pit B — Blok 3', fill:0.1},
        {coords:[[-0.515,117.145],[-0.508,117.145],[-0.508,117.157],[-0.515,117.157]], color:'#ef4444', name:'⚠ Pit C — TERBATAS', fill:0.12},
        {coords:[[-0.498,117.162],[-0.492,117.162],[-0.492,117.172],[-0.498,117.172]], color:'#8b5cf6', name:'ROM Area', fill:0.1},
        {coords:[[-0.488,117.148],[-0.483,117.148],[-0.483,117.155],[-0.488,117.155]], color:'#f59e0b', name:'Fuel Station', fill:0.08},
    ];
    zones.forEach(function(z) {
        L.polygon(z.coords, {color:z.color, weight:2, fillOpacity:z.fill, dashArray:'5,4'})
            .bindTooltip(z.name, {className:'map-tooltip'}).addTo(map);
    });

    // Vehicles (read from dynamic MineSafe.data.units)
    var vehicles = MineSafe.data.units.filter(function (u) { return u.status !== 'offline'; });
    var colorMap = {online:'#10b981', active:'#10b981', warning:'#f59e0b', alert:'#f59e0b', danger:'#ef4444', violation:'#ef4444', idle:'#64748b'};
    var markers = vehicles.map(function(v) {
        var statusColor = colorMap[v.status] || '#10b981';
        var icon = L.divIcon({
            className:'',
            html:'<div style="background:' + statusColor + ';width:11px;height:11px;border-radius:50%;border:2px solid rgba(255,255,255,0.9);box-shadow:0 0 10px ' + statusColor + '"></div>',
            iconSize:[11,11], iconAnchor:[5,5]
        });
        return {
            marker: L.marker([v.lat, v.lng], {icon:icon})
                .bindPopup('<b style="color:#f1f5f9">' + v.id + '</b><br><span style="color:#94a3b8">Driver: ' + v.operator + '</span><br><span style="color:#94a3b8">Speed: ' + v.speed + ' km/h</span><br><span style="color:' + statusColor + '">●</span> ' + v.status)
                .addTo(map),
            data: v
        };
    });

    MineSafe.registerInterval(setInterval(function() {
        markers.forEach(function(m) {
            var statusColor = colorMap[m.data.status] || '#10b981';
            m.marker.setLatLng([m.data.lat, m.data.lng]);
            m.marker.setPopupContent('<b style="color:#f1f5f9">' + m.data.id + '</b><br><span style="color:#94a3b8">Driver: ' + m.data.operator + '</span><br><span style="color:#94a3b8">Speed: ' + m.data.speed + ' km/h</span><br><span style="color:' + statusColor + '">●</span> ' + m.data.status);
            
            // Re-render icon with updated color status
            var icon = L.divIcon({
                className:'',
                html:'<div style="background:' + statusColor + ';width:11px;height:11px;border-radius:50%;border:2px solid rgba(255,255,255,0.9);box-shadow:0 0 10px ' + statusColor + '"></div>',
                iconSize:[11,11], iconAnchor:[5,5]
            });
            m.marker.setIcon(icon);
        });
    }, 2000));

    // ---- CHARTS ----
    // Violations trend
    var c1 = document.getElementById('chart-violations');
    if (c1) MineSafe.registerChart(new Chart(c1, {
        type:'line',
        data:{
            labels:['Sen','Sel','Rab','Kam','Jum','Sab','Ming'],
            datasets:[
                {label:'Pelanggaran', data:[32,28,24,35,19,22,18], borderColor:'#ef4444', backgroundColor:'rgba(239,68,68,0.08)', fill:true},
                {label:'Alert', data:[45,38,31,48,28,33,3], borderColor:'#f59e0b', backgroundColor:'rgba(245,158,11,0.06)', fill:true}
            ]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}, scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}}}
    }));

    // Category donut
    var c2 = document.getElementById('chart-viol-cat');
    if (c2) MineSafe.registerChart(new Chart(c2, {
        type:'doughnut',
        data:{
            labels:['Overspeeding','Geofence Breach','No-Go Zone','Near Miss','Equipment','Lainnya'],
            datasets:[{data:[38,22,15,10,9,6], backgroundColor:['#ef4444','#f59e0b','#8b5cf6','#ec4899','#06b6d4','#4b5e7a'], borderWidth:0, hoverOffset:4}]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}, cutout:'60%'}
    }));

    // Shifts
    var c3 = document.getElementById('chart-shifts');
    if (c3) MineSafe.registerChart(new Chart(c3, {
        type:'bar',
        data:{
            labels:['Shift 1 (06-14)','Shift 2 (14-22)','Shift 3 (22-06)'],
            datasets:[
                {label:'Unit Aktif', data:[124,98,25], backgroundColor:['rgba(59,130,246,0.8)','rgba(16,185,129,0.8)','rgba(139,92,246,0.8)']},
                {label:'Pelanggaran', data:[9,7,2], backgroundColor:['rgba(239,68,68,0.5)','rgba(239,68,68,0.5)','rgba(239,68,68,0.5)']}
            ]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}, scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}}}
    }));

    // Risk Gauge
    var cG = document.getElementById('chart-risk-gauge');
    if (cG) MineSafe.registerChart(new Chart(cG, {
        type:'doughnut',
        data:{
            datasets:[{data:[62,38], backgroundColor:['#f59e0b','rgba(51,65,85,0.25)'], borderWidth:0, circumference:180, rotation:270}]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}, tooltip:{enabled:false}}, cutout:'72%'}
    }));

    // Monthly safety
    var cM = document.getElementById('chart-monthly-safety');
    if (cM) MineSafe.registerChart(new Chart(cM, {
        type:'line',
        data:{
            labels:['Jan','Feb','Mar','Apr','Mei','Jun'],
            datasets:[
                {label:'Safety Score (%)', data:[96.2,97.1,97.8,98.0,98.4,98.7], borderColor:'#10b981', backgroundColor:'rgba(16,185,129,0.08)', fill:true, yAxisID:'y'},
                {label:'Pelanggaran', data:[52,44,38,32,24,18], borderColor:'#ef4444', backgroundColor:'rgba(239,68,68,0.06)', fill:true, yAxisID:'y1'}
            ]
        },
        options:{
            responsive:true, maintainAspectRatio:false,
            plugins:{legend:{position:'bottom'}},
            scales:{
                y:{position:'left', beginAtZero:false, min:94, grid:{color:'rgba(51,65,85,0.2)'}, ticks:{callback:function(v){return v+'%'}}},
                y1:{position:'right', beginAtZero:true, grid:{display:false}}
            }
        }
    }));

    // Fleet category
    var cF = document.getElementById('chart-fleet-cat');
    if (cF) MineSafe.registerChart(new Chart(cF, {
        type:'bar',
        data:{
            labels:['Haul Truck','Excavator','Dozer','Grader','Water Truck','Blast','Lainnya'],
            datasets:[{
                label:'Jumlah Unit',
                data:[87,32,28,15,18,9,58],
                backgroundColor:['#3b82f6','#10b981','#f59e0b','#8b5cf6','#06b6d4','#ef4444','#64748b']
            }]
        },
        options:{
            indexAxis:'y', responsive:true, maintainAspectRatio:false,
            plugins:{legend:{display:false}},
            scales:{x:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, y:{grid:{display:false}}}
        }
    }));
};
