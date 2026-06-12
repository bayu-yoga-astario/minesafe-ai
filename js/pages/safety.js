/* ============================================================
   MineSafe AI — Safety Monitoring Pages v2.4
   ============================================================ */

/* ==================== ACTIVE ALERTS ==================== */
MineSafe.pages.activeAlerts = function () {
    var alerts = MineSafe.data.alerts;

    var sevColor = {critical:'var(--danger)', high:'var(--orange)', medium:'var(--warning)', low:'var(--accent)'};
    var sevClass = {critical:'badge-danger', high:'badge-orange', medium:'badge-warning', low:'badge-info'};
    var statusClass = {open:'badge-danger', investigating:'badge-warning', acknowledged:'badge-info', resolved:'badge-success'};

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">
                    <i class="fas fa-bell" style="color:var(--danger)"></i> Active Alerts
                    <span class="badge badge-danger" style="font-size:13px;margin-left:8px;padding:4px 12px;animation:pulse 2s infinite">${alerts.length} AKTIF</span>
                </h1>
                <p class="page-subtitle">Monitoring dan penanganan alert keselamatan secara real-time</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Sound enabled','info')"><i class="fas fa-volume-high"></i> Sound On</button>
                <button class="btn btn-danger btn-sm" onclick="MineSafe.toast('Semua alert dibroadcast ke radio','warning')"><i class="fas fa-broadcast-tower"></i> Broadcast All</button>
            </div>
        </div>

        <!-- Alert Stats -->
        <div class="stats-grid" style="grid-template-columns:repeat(5,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-circle-exclamation"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-danger">${alerts.length}</div><div class="stat-card-label">Alert Aktif</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--orange)">
                <div class="stat-card-icon orange"><i class="fas fa-triangle-exclamation"></i></div>
                <div class="stat-card-info"><div class="stat-card-value" style="color:var(--orange)">${alerts.filter(a => a.severity === 'critical' || a.severity === 'high').length}</div><div class="stat-card-label">Critical / High</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-clock"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-warning">12.4</div><div class="stat-card-label">Rata-rata Respons (mnt)</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-check-double"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">52</div><div class="stat-card-label">Resolved Hari Ini</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--accent)">
                <div class="stat-card-icon blue"><i class="fas fa-shield-halved"></i></div>
                <div class="stat-card-info"><div class="stat-card-value">94%</div><div class="stat-card-label">Alert Resolution Rate</div></div>
            </div>
        </div>

        <!-- Alert Cards -->
        <div style="display:flex;flex-direction:column;gap:14px">
            ${alerts.length === 0 ? `
            <div class="card" style="padding:40px;text-align:center;">
                <div style="font-size:48px;margin-bottom:12px;">✅</div>
                <h3>Tidak ada alert aktif</h3>
                <p class="text-secondary" style="font-size:13px;margin-top:4px;">Semua operasional tambang berjalan normal dan aman.</p>
            </div>
            ` : alerts.map(a => `
            <div class="card" style="border-left:4px solid ${sevColor[a.severity] || 'var(--accent)'}">
                <div class="card-header" style="padding:14px 18px">
                    <div class="flex gap-2 align-center">
                        <span class="badge ${sevClass[a.severity] || 'badge-info'}">${a.severity.toUpperCase()}</span>
                        <strong style="font-size:14px">${a.type}</strong>
                        <span class="badge badge-outline" style="font-size:10px">${a.id}</span>
                        <span style="font-size:11px;color:var(--text-muted)"><i class="far fa-clock"></i> ${a.age} lalu</span>
                    </div>
                    <div class="flex gap-1">
                        <span class="badge ${statusClass[a.status] || 'badge-danger'}">${a.status}</span>
                        <button class="btn btn-ghost btn-sm btn-icon" title="Detail"><i class="fas fa-eye"></i></button>
                    </div>
                </div>
                <div class="card-body" style="padding:14px 18px">
                    <div class="grid-2-1" style="grid-template-columns:1fr auto;gap:16px">
                        <div>
                            <p style="font-size:13px;color:var(--text-secondary);margin-bottom:12px">${a.desc}</p>
                            <div class="info-grid" style="grid-template-columns:repeat(4,1fr)">
                                <div class="info-item"><div class="info-label">Unit</div><div class="info-value" style="color:var(--accent)">${a.unit}</div></div>
                                <div class="info-item"><div class="info-label">Operator</div><div class="info-value">${a.driver}</div></div>
                                <div class="info-item"><div class="info-label">Lokasi</div><div class="info-value" style="font-size:12px">${a.location}</div></div>
                                <div class="info-item"><div class="info-label">Assigned To</div><div class="info-value" style="color:${a.assigned==='Unassigned'?'var(--danger)':'var(--success)'}">${a.assigned}</div></div>
                            </div>
                        </div>
                        <div class="flex gap-1" style="flex-direction:column;justify-content:center">
                            <button class="btn btn-primary btn-sm" onclick="MineSafe.acknowledgeAlert('${a.id}')" ${a.status !== 'open' ? 'disabled' : ''}><i class="fas fa-check"></i> Acknowledge</button>
                            <button class="btn btn-warning btn-sm" onclick="MineSafe.assignAlert('${a.id}')" ${a.status === 'investigating' ? 'disabled' : ''}><i class="fas fa-user-plus"></i> Assign Tim</button>
                            <button class="btn btn-success btn-sm" onclick="MineSafe.resolveAlert('${a.id}')"><i class="fas fa-check-double"></i> Resolve</button>
                        </div>
                    </div>
                </div>
            </div>`).join('')}
        </div>
    </div>`;
};

/* ==================== VIOLATIONS ==================== */
MineSafe.pages.violations = function () {
    var viols = MineSafe.data.events;

    var sevClass = {critical:'badge-danger', high:'badge-orange', medium:'badge-warning', low:'badge-info'};
    var stClass  = {open:'badge-danger', investigating:'badge-warning', resolved:'badge-success', scheduled:'badge-info'};

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-triangle-exclamation" style="color:var(--warning)"></i> Violations Log</h1>
                <p class="page-subtitle">Record pelanggaran keselamatan dan status penanganan</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Data diekspor','success')"><i class="fas fa-download"></i> Export</button>
                <button class="btn btn-primary btn-sm" onclick="MineSafe.toast('Form laporan pelanggaran','info')"><i class="fas fa-plus"></i> Input Manual</button>
            </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-xmark"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-danger">${viols.filter(v=>v.status==='open').length}</div><div class="stat-card-label">Pelanggaran Terbuka</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-gauge-high"></i></div>
                <div class="stat-card-info"><div class="stat-card-value">${viols.filter(v=>v.event.indexOf('Speeding')!==-1||v.event.indexOf('overspeeding')!==-1).length}</div><div class="stat-card-label">Overspeeding</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--violet)">
                <div class="stat-card-icon violet"><i class="fas fa-draw-polygon"></i></div>
                <div class="stat-card-info"><div class="stat-card-value" style="color:var(--violet)">${viols.filter(v=>v.event.indexOf('Geofence')!==-1).length}</div><div class="stat-card-label">Geofence Breach</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-check"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">${viols.filter(v=>v.status==='resolved').length}</div><div class="stat-card-label">Resolved</div></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-list"></i> Log Pelanggaran</div>
                <div class="filter-bar" style="margin:0">
                    <div class="search-box"><i class="fas fa-search"></i><input type="text" placeholder="Cari..." style="width:200px"></div>
                    <select class="form-select" style="width:130px;padding:6px 26px 6px 10px;font-size:12px">
                        <option>Semua Tipe</option><option>Overspeeding</option><option>Geofence Breach</option><option>Near Miss</option>
                    </select>
                </div>
            </div>
            <div class="data-table">
                <table class="table">
                    <thead>
                        <tr><th>Waktu</th><th>Unit</th><th>Driver</th><th>Tipe</th><th>Detail</th><th>Lokasi</th><th>Severity</th><th>Denda</th><th>Status</th><th>Aksi</th></tr>
                    </thead>
                    <tbody>
                        ${viols.map((v, i) => {
                            var vId = 'VIO-' + (100 + i);
                            var vType = v.event.indexOf('Overspeeding') !== -1 || v.event.indexOf('Speeding') !== -1 ? 'Overspeeding' : 
                                       (v.event.indexOf('Geofence') !== -1 ? 'Geofence Breach' : 
                                       (v.event.indexOf('Near Miss') !== -1 ? 'Near Miss' : 'Safety Breach'));
                            var vFine = v.sev === 'critical' ? 'Rp 2.000.000' : (v.sev === 'high' ? 'Rp 1.000.000' : 'Rp 500.000');
                            
                            return `<tr>
                                <td><span class="mono-text">${v.time}</span></td>
                                <td><strong>${v.unit}</strong></td>
                                <td style="font-size:12px">${v.driver}</td>
                                <td><span class="badge ${sevClass[v.sev] || 'badge-info'}">${vType}</span></td>
                                <td style="font-size:12px;color:var(--text-secondary)">${v.event}</td>
                                <td style="font-size:11px;color:var(--text-muted)">${v.loc}</td>
                                <td><span class="badge ${sevClass[v.sev] || 'badge-info'}">${v.sev.toUpperCase()}</span></td>
                                <td style="font-size:12px;color:var(--warning)">${vFine}</td>
                                <td><span class="badge ${stClass[v.status] || 'badge-success'}">${v.status}</span></td>
                                <td><div class="flex gap-1">
                                    <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast('Detail ${vId}','info')"><i class="fas fa-eye"></i></button>
                                    <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast('Proses ${vId}','info')"><i class="fas fa-pen"></i></button>
                                </div></td>
                            </tr>`;
                        }).join('')}
                    </tbody>
                </table>
            </div>
            <div class="card-footer">
                <span style="font-size:12px;color:var(--text-muted)">Menampilkan ${viols.length} kejadian pelanggaran</span>
                <div class="flex gap-1">
                    <button class="btn btn-outline btn-sm btn-icon" disabled><i class="fas fa-chevron-left"></i></button>
                    <button class="btn btn-primary btn-sm" style="width:32px;padding:0">1</button>
                    <button class="btn btn-outline btn-sm btn-icon" disabled><i class="fas fa-chevron-right"></i></button>
                </div>
            </div>
        </div>
    </div>`;
};

/* ==================== INCIDENT REPORTING ==================== */
MineSafe.pages.incidentReporting = function () {
    MineSafe.data.incidents = MineSafe.data.incidents || [
        {date:'11 Jun 2026', time:'15:48', type:'Near Miss', unit:'EX-200-018', severity:'critical', status:'Investigasi'},
        {date:'10 Jun 2026', time:'09:22', type:'Property Damage', unit:'DT-777-008', severity:'high', status:'Closed'},
        {date:'08 Jun 2026', time:'14:15', type:'First Aid', unit:'—', severity:'low', status:'Closed'},
        {date:'05 Jun 2026', time:'07:45', type:'Near Miss', unit:'HD-900-015', severity:'medium', status:'Closed'},
        {date:'02 Jun 2026', time:'11:30', type:'Medical Treatment', unit:'—', severity:'medium', status:'Closed'},
        {date:'28 Mei 2026', time:'16:20', type:'Near Miss', unit:'BK-290-003', severity:'high', status:'Closed'},
    ];
    var incidents = MineSafe.data.incidents;

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-file-medical" style="color:var(--accent)"></i> Incident Reporting</h1>
                <p class="page-subtitle">Pelaporan dan investigasi insiden keselamatan</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Laporan diunduh','success')"><i class="fas fa-file-pdf"></i> Export PDF</button>
                <button class="btn btn-danger btn-sm" onclick="MineSafe.toast('Gunakan form di bawah untuk melaporkan','info')"><i class="fas fa-plus"></i> Laporkan Insiden</button>
            </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-skull-crossbones"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-danger">0</div><div class="stat-card-label">Fatality (YTD)</div><div class="stat-card-trend up"><i class="fas fa-check"></i> Zero Fatality</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--orange)">
                <div class="stat-card-icon orange"><i class="fas fa-person-falling-burst"></i></div>
                <div class="stat-card-info"><div class="stat-card-value" style="color:var(--orange)">${incidents.filter(i=>i.type==='Lost Time Injury').length}</div><div class="stat-card-label">LTI (YTD)</div><div class="stat-card-trend neutral">Lost Time Injury</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-bandage"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-warning">${incidents.filter(i=>i.type==='Medical Treatment').length}</div><div class="stat-card-label">Medical Treatment (YTD)</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-calendar-check"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">1,847</div><div class="stat-card-label">LTIFR Days Safe</div></div>
            </div>
        </div>

        <div class="grid-2 mb-3">
            <!-- Form Pelaporan -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-plus-circle" style="color:var(--danger)"></i> Form Laporan Insiden</div></div>
                <div class="card-body">
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Tanggal & Waktu Kejadian *</label>
                            <input type="datetime-local" class="form-input" id="inc-datetime" required>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Tipe Insiden *</label>
                            <select class="form-select" id="inc-type" required>
                                <option>-- Pilih Tipe --</option>
                                <option>Near Miss</option><option>First Aid</option><option>Medical Treatment</option>
                                <option>Lost Time Injury</option><option>Property Damage</option><option>Environmental</option>
                            </select>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Unit Terlibat</label>
                            <input class="form-input" id="inc-unit" placeholder="Contoh: HD-785-042">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Lokasi Kejadian *</label>
                            <input class="form-input" id="inc-location" placeholder="Contoh: Hauling Road S3, KM 2.4" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Deskripsi Kejadian *</label>
                        <textarea class="form-textarea" id="inc-desc" placeholder="Uraikan secara detail apa yang terjadi, kondisi sebelum kejadian, dan dampaknya..." style="min-height:120px" required></textarea>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Tindakan Langsung</label>
                            <input class="form-input" id="inc-action" placeholder="Tindakan yang sudah dilakukan">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Petugas Pelapor</label>
                            <input class="form-input" id="inc-reporter" placeholder="Nama pelapor">
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Upload Foto/Dokumen</label>
                        <div style="border:2px dashed var(--border);border-radius:8px;padding:24px;text-align:center;cursor:pointer;transition:var(--transition)" onmouseover="this.style.borderColor='var(--accent)'" onmouseout="this.style.borderColor='var(--border)'">
                            <i class="fas fa-cloud-upload-alt" style="font-size:24px;color:var(--text-muted);margin-bottom:8px;display:block"></i>
                            <div style="font-size:13px;color:var(--text-secondary)">Drag & drop atau klik untuk upload</div>
                            <div style="font-size:11px;color:var(--text-muted);margin-top:4px">JPG, PNG, PDF maks 10MB</div>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button class="btn btn-outline" style="flex:1" onclick="MineSafe.toast('Draft disimpan','success')">Simpan Draft</button>
                        <button class="btn btn-danger" style="flex:1" onclick="MineSafe.reportIncident()"><i class="fas fa-paper-plane"></i> Submit Laporan</button>
                    </div>
                </div>
            </div>

            <!-- Recent Incidents -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-clock-rotate-left"></i> Insiden Terkini</div></div>
                <div style="overflow-y:auto;max-height:640px">
                    ${incidents.map((inc, i) => {
                        var sc = {critical:'badge-danger', high:'badge-orange', medium:'badge-warning', low:'badge-info'};
                        var severityType = inc.severity || (inc.type === 'Lost Time Injury' || inc.type === 'Property Damage' ? 'critical' : 'high');
                        return `<div class="alert-feed-item" style="border-left:3px solid var(--${severityType==='critical'?'danger':severityType==='high'?'orange':severityType==='medium'?'warning':'accent'})">
                            <div style="width:40px;height:40px;border-radius:8px;display:flex;align-items:center;justify-content:center;background:var(--bg-secondary);flex-shrink:0;font-size:16px">${i===0&&inc.status==='Investigasi'?'⚡':'📋'}</div>
                            <div style="flex:1;min-width:0">
                                <div style="font-size:13px;font-weight:600">${inc.type}</div>
                                <div style="font-size:11.5px;color:var(--text-secondary);margin-top:2px">${inc.unit !== '—' ? '🚛 ' + inc.unit + ' · ' : ''}${inc.date} ${inc.time}</div>
                                <div style="margin-top:6px;display:flex;gap:6px">
                                    <span class="badge ${sc[severityType] || 'badge-info'}">${severityType.toUpperCase()}</span>
                                    <span class="badge ${inc.status==='Investigasi'?'badge-warning':'badge-success'}">${inc.status}</span>
                                </div>
                            </div>
                        </div>`;
                    }).join('')}
                </div>
            </div>
        </div>
    </div>`;
};

/* ==================== NEAR MISS ==================== */
MineSafe.pages.nearMiss = function () {
    MineSafe.data.nearMisses = MineSafe.data.nearMisses || [
        {id:'NM-001', date:'11/06 15:48', cat:'Vehicle Interaction', loc:'Persimpangan T-3', units:'EX-200-018, HD-785-042', reporter:'Rudi H.', action:'Penambahan rambu', status:'Investigasi'},
        {id:'NM-002', date:'10/06 09:15', cat:'Slope Stability', loc:'Pit B Highwall', units:'—', reporter:'Safety Officer', action:'Inspeksi lereng', status:'Closed'},
        {id:'NM-003', date:'09/06 14:30', cat:'Pedestrian Hazard', loc:'ROM Area Gate', units:'DT-777-020', reporter:'Security', action:'Rekayasa lalu lintas', status:'Closed'},
        {id:'NM-004', date:'08/06 11:22', cat:'Equipment Failure', loc:'Workshop B', units:'GD-825-003', reporter:'Mekanik', action:'Perbaikan rem', status:'Closed'},
        {id:'NM-005', date:'07/06 16:45', cat:'Vehicle Interaction', loc:'Hauling Road N2', units:'HD-785-067, WD-180-009', reporter:'Driver', action:'Briefing safety', status:'Closed'},
    ];
    var nearMisses = MineSafe.data.nearMisses;

    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-person-falling-burst" style="color:var(--warning)"></i> Near Miss Reporting</h1>
                <p class="page-subtitle">Pelaporan kejadian nyaris celaka untuk pencegahan insiden</p>
            </div>
            <div class="page-actions">
                <button class="btn btn-warning btn-sm" onclick="MineSafe.toast('Form near miss dibuka','info')"><i class="fas fa-plus"></i> Laporkan Near Miss</button>
            </div>
        </div>

        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-exclamation"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-warning">${nearMisses.length}</div><div class="stat-card-label">Near Miss Bulan Ini</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-car-burst"></i></div>
                <div class="stat-card-info"><div class="stat-card-value">${nearMisses.filter(n=>n.cat==='Vehicle Interaction').length}</div><div class="stat-card-label">Vehicle Interaction</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--violet)">
                <div class="stat-card-icon violet"><i class="fas fa-person-walking-arrow-right"></i></div>
                <div class="stat-card-info"><div class="stat-card-value" style="color:var(--violet)">${nearMisses.filter(n=>n.cat==='Pedestrian Hazard').length}</div><div class="stat-card-label">Pedestrian Hazard</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-arrow-trend-down"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">-31%</div><div class="stat-card-label">vs Bulan Lalu</div></div>
            </div>
        </div>

        <div class="card">
            <div class="card-header"><div class="card-title"><i class="fas fa-table"></i> Log Near Miss</div></div>
            <div class="data-table">
                <table class="table">
                    <thead><tr><th>ID</th><th>Tanggal</th><th>Kategori</th><th>Lokasi</th><th>Unit Terlibat</th><th>Pelapor</th><th>Tindak Lanjut</th><th>Status</th></tr></thead>
                    <tbody>
                        ${nearMisses.map(n => `<tr>
                            <td><span class="mono-text" style="color:var(--warning)">${n.id}</span></td>
                            <td>${n.date}</td>
                            <td><span class="badge badge-warning">${n.cat}</span></td>
                            <td style="font-size:12px">${n.loc}</td>
                            <td style="font-size:12px;color:var(--accent)">${n.units}</td>
                            <td>${n.reporter}</td>
                            <td style="font-size:12px;color:var(--text-secondary)">${n.action}</td>
                            <td><span class="badge ${n.status==='Investigasi'?'badge-warning':'badge-success'}">${n.status}</span></td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
};

/* ==================== DYNAMIC ACTIONS ==================== */
MineSafe.acknowledgeAlert = function (id) {
    var alert = MineSafe.data.alerts.find(function (a) { return a.id === id; });
    if (alert) {
        alert.status = 'acknowledged';
        alert.assigned = 'Safety Officer (' + (localStorage.getItem('minesafe_nik') || 'Admin') + ')';
        MineSafe.toast('Alert ' + id + ' di-acknowledge', 'success');
        MineSafe.navigate('active-alerts');
    }
};

MineSafe.assignAlert = function (id) {
    var alert = MineSafe.data.alerts.find(function (a) { return a.id === id; });
    if (alert) {
        alert.status = 'investigating';
        alert.assigned = 'HSE Rescue Patrol';
        MineSafe.toast('Tim HSE Rescue Patrol ditugaskan untuk ' + id, 'info');
        MineSafe.navigate('active-alerts');
    }
};

MineSafe.resolveAlert = function (id) {
    var idx = MineSafe.data.alerts.findIndex(function (a) { return a.id === id; });
    if (idx !== -1) {
        var alert = MineSafe.data.alerts[idx];
        
        // Push to dynamic event log as resolved
        var timeStr = new Date().toLocaleTimeString('id-ID');
        MineSafe.data.events.unshift({
            time: timeStr.slice(0,5),
            unit: alert.unit,
            driver: alert.driver,
            event: alert.type + ' (Selesai Ditangani)',
            loc: alert.location.split(',')[0],
            sev: alert.severity === 'critical' ? 'critical' : (alert.severity === 'high' ? 'high' : 'medium'),
            status: 'resolved'
        });

        // Remove from alerts
        MineSafe.data.alerts.splice(idx, 1);
        MineSafe.toast('Alert ' + id + ' diselesaikan dan di-archive.', 'success');
        
        // Re-render
        MineSafe.navigate('active-alerts');
    }
};

MineSafe.reportIncident = function () {
    var datetime = document.getElementById('inc-datetime').value;
    var type = document.getElementById('inc-type').value;
    var unit = document.getElementById('inc-unit').value || '—';
    var location = document.getElementById('inc-location').value;
    var desc = document.getElementById('inc-desc').value;
    var action = document.getElementById('inc-action').value || 'Penanganan awal di TKP';
    var reporter = document.getElementById('inc-reporter').value || 'Safety Officer';

    if (!type || type === '-- Pilih Tipe --' || !location || !desc) {
        MineSafe.toast('Field bertanda * wajib diisi!', 'warning');
        return;
    }

    var timeOnly = datetime ? datetime.split('T')[1] : new Date().toLocaleTimeString('id-ID').slice(0,5);
    var dateOnly = datetime ? new Date(datetime).toLocaleDateString('id-ID', {day:'numeric', month:'short', year:'numeric'}) : 'Hari ini';

    var newIncident = {
        date: dateOnly,
        time: timeOnly,
        type: type,
        unit: unit.toUpperCase(),
        severity: type === 'Lost Time Injury' || type === 'Property Damage' ? 'critical' : 'high',
        status: 'Investigasi'
    };

    MineSafe.data.incidents.unshift(newIncident);
    MineSafe.toast('Laporan insiden berhasil disimpan dan disubmit!', 'success');

    // Push into event logs
    MineSafe.data.events.unshift({
        time: timeOnly,
        unit: unit.toUpperCase(),
        driver: reporter,
        event: type + ': ' + desc.slice(0, 32) + '...',
        loc: location,
        sev: newIncident.severity,
        status: 'investigating'
    });

    // Clear inputs
    document.getElementById('inc-datetime').value = '';
    document.getElementById('inc-type').selectedIndex = 0;
    document.getElementById('inc-unit').value = '';
    document.getElementById('inc-location').value = '';
    document.getElementById('inc-desc').value = '';
    document.getElementById('inc-action').value = '';
    document.getElementById('inc-reporter').value = '';

    // Re-render
    MineSafe.navigate('incident-reporting');
};
