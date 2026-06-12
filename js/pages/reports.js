/* ============================================================
   MineSafe AI — Reports Pages v2.0
   ============================================================ */

function buildReportHeader(title, subtitle) {
    return `
    <div class="page-header">
        <div>
            <h1 class="page-title"><i class="fas fa-file-lines" style="color:var(--accent)"></i> ${title}</h1>
            <p class="page-subtitle">${subtitle}</p>
        </div>
        <div class="page-actions">
            <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Print preview','info')"><i class="fas fa-print"></i> Print</button>
            <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Ekspor PDF','success')"><i class="fas fa-file-pdf"></i> PDF</button>
            <button class="btn btn-primary btn-sm" onclick="MineSafe.toast('Ekspor Excel','success')"><i class="fas fa-file-excel"></i> Excel</button>
        </div>
    </div>`;
}

/* ==================== DAILY REPORT ==================== */
MineSafe.pages.dailyReport = function () {
    return `
    <div class="page">
        ${buildReportHeader('Daily Safety Report', 'Laporan harian keselamatan operasional — ' + new Date().toLocaleDateString('id-ID', {weekday:'long', year:'numeric', month:'long', day:'numeric'}))}

        <!-- Summary Banner -->
        <div style="background:linear-gradient(135deg,rgba(59,130,246,0.12),rgba(6,182,212,0.08));border:1px solid rgba(59,130,246,0.2);border-radius:12px;padding:20px;margin-bottom:20px">
            <div style="display:grid;grid-template-columns:repeat(5,1fr);gap:20px;text-align:center">
                ${[
                    {val:'247', label:'Unit Beroperasi', color:'var(--success)', icon:'fa-truck-monster'},
                    {val:'1,842', label:'Operator On-Site', color:'var(--accent)', icon:'fa-users'},
                    {val:'18', label:'Pelanggaran', color:'var(--warning)', icon:'fa-triangle-exclamation'},
                    {val:'98.7%', label:'Safety Score', color:'var(--cyan)', icon:'fa-shield-halved'},
                    {val:'0', label:'Insiden LTI', color:'var(--success)', icon:'fa-check-circle'},
                ].map(s => `
                <div>
                    <div style="font-size:28px;font-weight:800;color:${s.color}">${s.val}</div>
                    <div style="font-size:12px;color:var(--text-secondary);margin-top:4px">${s.label}</div>
                </div>`).join('')}
            </div>
        </div>

        <div class="grid-2 mb-3">
            <!-- Shift Summary -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-clock"></i> Ringkasan per Shift</div></div>
                <div class="data-table">
                    <table class="table">
                        <thead><tr><th>Shift</th><th>Periode</th><th>Unit</th><th>Operator</th><th>Pelanggaran</th><th>Alert</th><th>Score</th></tr></thead>
                        <tbody>
                            <tr><td>Shift 1</td><td>06:00-14:00</td><td>124</td><td>987</td><td><span class="badge badge-warning">9</span></td><td><span class="badge badge-info">4</span></td><td style="color:var(--success)">99.1%</td></tr>
                            <tr><td>Shift 2</td><td>14:00-22:00</td><td>98</td><td>782</td><td><span class="badge badge-danger">7</span></td><td><span class="badge badge-warning">3</span></td><td style="color:var(--success)">98.5%</td></tr>
                            <tr><td>Shift 3</td><td>22:00-06:00</td><td>25</td><td>73</td><td><span class="badge badge-info">2</span></td><td><span class="badge badge-info">1</span></td><td style="color:var(--success)">97.8%</td></tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Zone Safety -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-map"></i> Safety per Zona</div></div>
                <div class="card-body">
                    ${[
                        {name:'Pit A — Blok 1', score:97, violations:2, color:'var(--success)'},
                        {name:'Pit B — Blok 3', score:94, violations:3, color:'var(--success)'},
                        {name:'Pit C — Blok 2', score:76, violations:8, color:'var(--danger)'},
                        {name:'Hauling Road', score:88, violations:5, color:'var(--warning)'},
                        {name:'ROM Area', score:99, violations:0, color:'var(--success)'},
                    ].map(z => `
                    <div style="display:flex;align-items:center;gap:12px;margin-bottom:12px">
                        <div style="width:100px;font-size:12px;color:var(--text-secondary)">${z.name}</div>
                        <div class="progress" style="flex:1">
                            <div class="progress-bar" style="width:${z.score}%;background:${z.color}"></div>
                        </div>
                        <div style="font-size:13px;font-weight:700;color:${z.color};width:42px">${z.score}%</div>
                        <span class="badge ${z.violations>4?'badge-danger':z.violations>0?'badge-warning':'badge-success'}">${z.violations}</span>
                    </div>`).join('')}
                </div>
            </div>
        </div>

        <!-- Violation Log -->
        <div class="card mb-3">
            <div class="card-header"><div class="card-title"><i class="fas fa-list"></i> Log Pelanggaran Hari Ini</div></div>
            <div class="data-table">
                <table class="table">
                    <thead><tr><th>Waktu</th><th>Unit</th><th>Operator</th><th>Pelanggaran</th><th>Lokasi</th><th>Severity</th><th>Status</th></tr></thead>
                    <tbody>
                        ${[
                            {t:'16:05',u:'HD-785-042',op:'Suprianto B.',v:'Overspeeding 78km/h',l:'Hauling S3',s:'critical',st:'open'},
                            {t:'16:00',u:'DT-777-015',op:'Bambang S.',v:'Geofence Breach Pit C',l:'Pit C Border',s:'high',st:'investigating'},
                            {t:'15:48',u:'EX-200-018',op:'Rudi H.',v:'Near Miss Collision',l:'Persimpangan T-3',s:'critical',st:'open'},
                            {t:'14:55',u:'HD-785-067',op:'Edi K.',v:'Speeding 65km/h',l:'Road R7',s:'high',st:'resolved'},
                            {t:'14:30',u:'DT-777-020',op:'Sarwono A.',v:'Seat Belt Violation',l:'Pit A Entry',s:'low',st:'resolved'},
                        ].map(r=>{var sc={critical:'badge-danger',high:'badge-orange',low:'badge-info'};return`<tr>
                            <td class="mono-text">${r.t}</td>
                            <td><strong style="color:var(--accent)">${r.u}</strong></td>
                            <td>${r.op}</td><td>${r.v}</td>
                            <td style="font-size:12px;color:var(--text-muted)">${r.l}</td>
                            <td><span class="badge ${sc[r.s]}">${r.s.toUpperCase()}</span></td>
                            <td><span class="badge ${r.st==='open'?'badge-danger':r.st==='investigating'?'badge-warning':'badge-success'}">${r.st}</span></td>
                        </tr>`}).join('')}
                    </tbody>
                </table>
            </div>
        </div>

        <!-- HSE Summary -->
        <div class="card">
            <div class="card-header"><div class="card-title"><i class="fas fa-hard-hat" style="color:var(--success)"></i> Ringkasan HSE Harian</div></div>
            <div class="card-body">
                <div class="grid-3">
                    <div>
                        <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;text-transform:uppercase;letter-spacing:0.05em">Zero Harm Metrics</div>
                        ${[
                            {label:'Fatality (LTI)', val:'0', target:'0', ok:true},
                            {label:'Lost Time Injury', val:'0', target:'0', ok:true},
                            {label:'Medical Treatment', val:'0', target:'0', ok:true},
                            {label:'First Aid Case', val:'0', target:'≤2', ok:true},
                            {label:'Near Miss', val:'1', target:'≤3', ok:true},
                        ].map(m=>`<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--border-light)">
                            <span style="font-size:13px">${m.label}</span>
                            <div style="display:flex;align-items:center;gap:8px">
                                <span style="font-size:13px;font-weight:700;color:${m.ok?'var(--success)':'var(--danger)'}">${m.val}</span>
                                <i class="fas fa-${m.ok?'check':'times'}-circle" style="color:${m.ok?'var(--success)':'var(--danger)'};font-size:12px"></i>
                            </div>
                        </div>`).join('')}
                    </div>
                    <div>
                        <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;text-transform:uppercase;letter-spacing:0.05em">Program Aktif</div>
                        ${[
                            'Safety Briefing pagi: ✅ Dilaksanakan (1,842 org)',
                            'Safety Patrol Shift 1: ✅ 4 area',
                            'Toolbox Meeting: ✅ 24 group',
                            'P5M Pre-Task: ✅ 247 unit',
                            'Drug & Alcohol Test: ✅ 50 sampel',
                        ].map(p=>`<div style="font-size:12.5px;padding:6px 0;border-bottom:1px solid var(--border-light);color:var(--text-secondary)">${p}</div>`).join('')}
                    </div>
                    <div>
                        <div style="font-size:12px;color:var(--text-muted);margin-bottom:12px;text-transform:uppercase;letter-spacing:0.05em">Tindak Lanjut</div>
                        ${[
                            {action:'Briefing ulang operator overspeeding', deadline:'17 Jun 2026', status:'Pending'},
                            {action:'Perkuat rambu Pit C batas utara', deadline:'12 Jun 2026', status:'In Progress'},
                            {action:'Review SOP persimpangan T-3', deadline:'15 Jun 2026', status:'Pending'},
                        ].map(a=>`<div style="padding:8px 0;border-bottom:1px solid var(--border-light)">
                            <div style="font-size:12.5px;margin-bottom:3px">${a.action}</div>
                            <div style="font-size:11px;color:var(--text-muted)">Deadline: ${a.deadline} · <span class="badge ${a.status==='In Progress'?'badge-info':'badge-warning'}" style="font-size:10px">${a.status}</span></div>
                        </div>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    </div>`;
};

/* ==================== MONTHLY REPORT ==================== */
MineSafe.pages.monthlyReport = function () {
    return `
    <div class="page">
        ${buildReportHeader('Monthly Safety Report', 'Laporan bulanan keselamatan — Juni 2026')}

        <!-- Executive Summary -->
        <div style="background:linear-gradient(135deg,rgba(16,185,129,0.08),rgba(6,182,212,0.05));border:1px solid rgba(16,185,129,0.2);border-radius:12px;padding:20px;margin-bottom:20px">
            <div style="font-size:13px;font-weight:600;color:var(--success);margin-bottom:12px"><i class="fas fa-star"></i> EXECUTIVE SUMMARY — JUNI 2026</div>
            <p style="font-size:13px;color:var(--text-secondary);line-height:1.7">
                Performa keselamatan bulan Juni 2026 menunjukkan <strong style="color:var(--success)">peningkatan signifikan</strong> dibanding bulan sebelumnya. 
                Safety Score keseluruhan mencapai <strong style="color:var(--cyan)">98.7%</strong>, melampaui target KPI 97%. 
                Total pelanggaran turun <strong style="color:var(--success)">23%</strong> dari 127 menjadi 98 kejadian. 
                Program Zero Fatality berhasil dipertahankan selama <strong style="color:var(--success)">1,847 hari berturut-turut</strong>.
            </p>
        </div>

        <div class="grid-2 mb-3">
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-chart-line"></i> Tren Safety Score (12 Bulan)</div></div>
                <div class="card-body"><div class="chart-container" style="height:220px"><canvas id="chart-monthly-main"></canvas></div></div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-chart-bar"></i> Pelanggaran per Kategori</div></div>
                <div class="card-body"><div class="chart-container" style="height:220px"><canvas id="chart-monthly-cat"></canvas></div></div>
            </div>
        </div>

        <!-- KPI Scorecard -->
        <div class="card mb-3">
            <div class="card-header"><div class="card-title"><i class="fas fa-bullseye" style="color:var(--accent)"></i> KPI Scorecard — Juni 2026</div></div>
            <div class="data-table">
                <table class="table">
                    <thead><tr><th>Indikator KPI</th><th>Target</th><th>Aktual</th><th>Status</th><th>Trend</th><th>Aksi</th></tr></thead>
                    <tbody>
                        ${[
                            {kpi:'Safety Score', target:'≥97%', actual:'98.7%', ok:true, trend:'+0.3%'},
                            {kpi:'LTIFR', target:'≤0.20', actual:'0.12', ok:true, trend:'-38%'},
                            {kpi:'Zero Fatality Days', target:'365 hari', actual:'1,847 hari', ok:true, trend:'+30 hari'},
                            {kpi:'Near Miss Ratio', target:'≤30/bulan', actual:'23/bulan', ok:true, trend:'-23%'},
                            {kpi:'Geofence Compliance', target:'≥99%', actual:'98.6%', ok:false, trend:'-0.2%'},
                            {kpi:'Safety Training Completion', target:'100%', actual:'96.4%', ok:false, trend:'+2.1%'},
                            {kpi:'Equipment Inspection', target:'100%', actual:'100%', ok:true, trend:'0%'},
                            {kpi:'P5M Pre-Task Completion', target:'100%', actual:'99.8%', ok:true, trend:'+0.5%'},
                        ].map(k=>`<tr>
                            <td><strong>${k.kpi}</strong></td>
                            <td style="color:var(--text-secondary)">${k.target}</td>
                            <td style="font-weight:600;color:${k.ok?'var(--success)':'var(--danger)'}">${k.actual}</td>
                            <td><span class="badge ${k.ok?'badge-success':'badge-danger'}">${k.ok?'ACHIEVED':'BELOW TARGET'}</span></td>
                            <td style="color:${k.trend.startsWith('-')&&k.kpi!=='LTIFR'&&k.kpi!=='Near Miss Ratio'?'var(--danger)':'var(--success)'};font-size:12px;font-weight:500">${k.trend}</td>
                            <td>${!k.ok?'<button class="btn btn-outline btn-sm" style="font-size:11px" onclick="MineSafe.toast(\'Action plan dibuat\',\'info\')">Action Plan</button>':'<span style="color:var(--text-muted);font-size:12px">—</span>'}</td>
                        </tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.monthlyReport = function () {
    var c1 = document.getElementById('chart-monthly-main');
    if (c1) MineSafe.registerChart(new Chart(c1, {
        type:'line',
        data:{
            labels:['Jul','Agu','Sep','Okt','Nov','Des','Jan','Feb','Mar','Apr','Mei','Jun'],
            datasets:[
                {label:'Safety Score', data:[94.8,95.2,95.9,96.4,96.2,97.0,96.2,97.1,97.8,98.0,98.4,98.7], borderColor:'#10b981', backgroundColor:'rgba(16,185,129,0.08)', fill:true},
                {label:'Target (97%)', data:Array(12).fill(97), borderColor:'rgba(59,130,246,0.5)', borderDash:[5,5], pointRadius:0, borderWidth:1.5}
            ]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}},
            scales:{y:{min:93, max:100, grid:{color:'rgba(51,65,85,0.2)'},ticks:{callback:v=>v+'%'}}, x:{grid:{display:false}}}}
    }));

    var c2 = document.getElementById('chart-monthly-cat');
    if (c2) MineSafe.registerChart(new Chart(c2, {
        type:'bar',
        data:{
            labels:['Overspeeding','Geofence Breach','No-Go Zone','Near Miss','Seat Belt','Equipment'],
            datasets:[
                {label:'Mei 2026', data:[58,34,22,18,12,8], backgroundColor:'rgba(59,130,246,0.5)'},
                {label:'Jun 2026', data:[44,26,16,14,10,6], backgroundColor:'rgba(16,185,129,0.7)'}
            ]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}},
            scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, x:{grid:{display:false}}}}
    }));
};

/* ==================== WEEKLY REPORT ==================== */
MineSafe.pages.weeklyReport = function () {
    return `
    <div class="page">
        ${buildReportHeader('Weekly Safety Report', 'Laporan mingguan keselamatan — Minggu ke-2 Juni 2026 (8–14 Jun 2026)')}

        <div class="stats-grid" style="grid-template-columns:repeat(4,1fr);margin-bottom:20px">
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-shield-halved"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-success">98.4%</div><div class="stat-card-label">Safety Score Minggu Ini</div><div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> +0.4% dari minggu lalu</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-triangle-exclamation"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-warning">24</div><div class="stat-card-label">Total Pelanggaran</div><div class="stat-card-trend down"><i class="fas fa-arrow-down"></i> -18% dari minggu lalu</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-person-falling"></i></div>
                <div class="stat-card-info"><div class="stat-card-value text-danger">0</div><div class="stat-card-label">LTI Minggu Ini</div><div class="stat-card-trend up"><i class="fas fa-check"></i> Zero LTI Week</div></div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--cyan)">
                <div class="stat-card-icon cyan"><i class="fas fa-users"></i></div>
                <div class="stat-card-info"><div class="stat-card-value" style="color:var(--cyan)">12,894</div><div class="stat-card-label">Total Man-Hours</div><div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> +240 dari minggu lalu</div></div>
            </div>
        </div>

        <div class="card mb-3">
            <div class="card-header"><div class="card-title"><i class="fas fa-chart-bar"></i> Pelanggaran Harian (Minggu Ini)</div></div>
            <div class="card-body"><div class="chart-container" style="height:220px"><canvas id="chart-weekly-daily"></canvas></div></div>
        </div>

        <div class="grid-2 mb-3">
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-trophy" style="color:var(--warning)"></i> Best Safety Performer</div></div>
                <div class="card-body">
                    <div style="display:flex;flex-direction:column;gap:10px">
                        ${[
                            {rank:1, name:'Tim ROM Area', score:99.8, icon:'🥇'},
                            {rank:2, name:'Tim Maintenance Workshop', score:99.1, icon:'🥈'},
                            {rank:3, name:'Tim Pit A Blok 1', score:97.8, icon:'🥉'},
                        ].map(t=>`<div style="display:flex;align-items:center;gap:12px;padding:12px;background:rgba(51,65,85,0.2);border-radius:10px">
                            <span style="font-size:24px">${t.icon}</span>
                            <div style="flex:1"><div style="font-size:13.5px;font-weight:600">${t.name}</div></div>
                            <div style="font-size:18px;font-weight:800;color:var(--success)">${t.score}%</div>
                        </div>`).join('')}
                    </div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-chart-pie"></i> Distribusi Tipe Pelanggaran</div></div>
                <div class="card-body"><div class="chart-container" style="height:200px"><canvas id="chart-weekly-type"></canvas></div></div>
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.weeklyReport = function () {
    var c1 = document.getElementById('chart-weekly-daily');
    if (c1) MineSafe.registerChart(new Chart(c1, {
        type:'bar',
        data:{
            labels:['Senin 8/6','Selasa 9/6','Rabu 10/6','Kamis 11/6','Jumat 12/6','Sabtu 13/6','Minggu 14/6'],
            datasets:[
                {label:'Pelanggaran', data:[4,3,5,6,3,2,1], backgroundColor:'rgba(239,68,68,0.7)'},
                {label:'Near Miss', data:[1,0,2,1,0,1,0], backgroundColor:'rgba(245,158,11,0.7)'}
            ]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}},
            scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, x:{grid:{display:false}}}}
    }));

    var c2 = document.getElementById('chart-weekly-type');
    if (c2) MineSafe.registerChart(new Chart(c2, {
        type:'doughnut',
        data:{labels:['Overspeeding','Geofence','Near Miss','Seat Belt','Lainnya'],
            datasets:[{data:[10,7,3,2,2], backgroundColor:['#ef4444','#f59e0b','#8b5cf6','#06b6d4','#64748b'], borderWidth:0}]},
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}, cutout:'55%'}
    }));
};

/* ==================== EXPORT PDF ==================== */
MineSafe.pages.exportPdf = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-file-pdf" style="color:var(--danger)"></i> Export PDF</h1>
                <p class="page-subtitle">Generate dan unduh laporan dalam format PDF</p>
            </div>
        </div>

        <div class="grid-2">
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-cog"></i> Konfigurasi Laporan</div></div>
                <div class="card-body">
                    <div class="form-group">
                        <label class="form-label">Tipe Laporan</label>
                        <select class="form-select">
                            <option>Daily Safety Report</option>
                            <option>Weekly Safety Report</option>
                            <option>Monthly Safety Report</option>
                            <option>Violation Report</option>
                            <option>Incident Investigation Report</option>
                            <option>KPI Scorecard Report</option>
                        </select>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label">Dari Tanggal</label>
                            <input type="date" class="form-input">
                        </div>
                        <div class="form-group">
                            <label class="form-label">Sampai Tanggal</label>
                            <input type="date" class="form-input">
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Zona / Area</label>
                        <select class="form-select">
                            <option>Semua Area</option>
                            <option>Pit A</option><option>Pit B</option><option>Pit C</option><option>Hauling Road</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Format</label>
                        <div style="display:flex;gap:12px">
                            <label class="form-check"><input type="radio" name="fmt" checked> PDF (A4 Portrait)</label>
                            <label class="form-check"><input type="radio" name="fmt"> PDF (A4 Landscape)</label>
                            <label class="form-check"><input type="radio" name="fmt"> PDF (A3)</label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Sertakan</label>
                        <div style="display:flex;flex-direction:column;gap:8px">
                            <label class="form-check"><input type="checkbox" checked> Grafik & Chart</label>
                            <label class="form-check"><input type="checkbox" checked> Tabel Pelanggaran</label>
                            <label class="form-check"><input type="checkbox" checked> Foto/Dokumentasi</label>
                            <label class="form-check"><input type="checkbox"> Peta Geofence</label>
                            <label class="form-check"><input type="checkbox" checked> Tanda Tangan HSE Manager</label>
                        </div>
                    </div>
                    <button class="btn btn-danger w-full" onclick="MineSafe.toast('Generating PDF... silahkan tunggu','info')">
                        <i class="fas fa-file-pdf"></i> Generate & Download PDF
                    </button>
                </div>
            </div>

            <!-- Recent PDFs -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-history"></i> PDF Terakhir Dibuat</div></div>
                <div style="display:flex;flex-direction:column">
                    ${[
                        {name:'Daily Report — 11 Jun 2026', size:'2.4 MB', time:'16:00', pages:8},
                        {name:'Weekly Report — Minggu 2 Jun 2026', size:'5.8 MB', time:'Kemarin 08:00', pages:24},
                        {name:'Monthly Report — Mei 2026', size:'12.3 MB', time:'1 Jun 2026', pages:56},
                        {name:'Incident Report — EX-200-018', size:'3.1 MB', time:'11 Jun 2026', pages:12},
                        {name:'Violation Report — Jun 2026', size:'4.7 MB', time:'10 Jun 2026', pages:18},
                    ].map(f=>`<div style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid var(--border-light)">
                        <div style="width:40px;height:40px;border-radius:8px;background:var(--danger-light);display:flex;align-items:center;justify-content:center;color:var(--danger);font-size:18px;flex-shrink:0">
                            <i class="fas fa-file-pdf"></i>
                        </div>
                        <div style="flex:1;min-width:0">
                            <div style="font-size:13px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${f.name}</div>
                            <div style="font-size:11px;color:var(--text-muted);margin-top:2px">${f.size} · ${f.pages} halaman · ${f.time}</div>
                        </div>
                        <button class="btn btn-ghost btn-sm btn-icon" onclick="MineSafe.toast('Download ${f.name}','success')" title="Download"><i class="fas fa-download"></i></button>
                    </div>`).join('')}
                </div>
            </div>
        </div>
    </div>`;
};
