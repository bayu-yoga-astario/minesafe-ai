/* ============================================================
   MineSafe AI — Analytics & AI Pages v2.0
   ============================================================ */

/* ==================== SAFETY ANALYTICS ==================== */
MineSafe.pages.safetyAnalytics = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-chart-line" style="color:var(--accent)"></i> Safety Analytics</h1>
                <p class="page-subtitle">Analisis mendalam performa keselamatan dan tren operasional</p>
            </div>
            <div class="page-actions">
                <select class="form-select" style="width:130px;padding:7px 28px 7px 10px;font-size:13px">
                    <option>Jan – Jun 2026</option><option>Jul – Des 2025</option>
                </select>
                <button class="btn btn-outline btn-sm"><i class="fas fa-download"></i> Export</button>
            </div>
        </div>

        <!-- KPI Summary -->
        <div class="stats-grid stats-grid-5 mb-3">
            <div class="stat-card" style="border-top:3px solid var(--success)">
                <div class="stat-card-icon green"><i class="fas fa-shield-halved"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-success">98.7%</div>
                    <div class="stat-card-label">Overall Safety Score</div>
                    <div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> +2.1% YoY</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--cyan)">
                <div class="stat-card-icon cyan"><i class="fas fa-calendar-check"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value" style="color:var(--cyan)">1,847</div>
                    <div class="stat-card-label">Safe Man-Days (YTD)</div>
                    <div class="stat-card-trend up"><i class="fas fa-arrow-up"></i> Zero LTI bulan ini</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--violet)">
                <div class="stat-card-icon violet"><i class="fas fa-chart-bar"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value" style="color:var(--violet)">0.12</div>
                    <div class="stat-card-label">LTIFR</div>
                    <div class="stat-card-trend up"><i class="fas fa-arrow-down"></i> -38% vs tahun lalu</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--warning)">
                <div class="stat-card-icon yellow"><i class="fas fa-triangle-exclamation"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-warning">127</div>
                    <div class="stat-card-label">Total Pelanggaran (YTD)</div>
                    <div class="stat-card-trend down"><i class="fas fa-arrow-down"></i> -31% vs tahun lalu</div>
                </div>
            </div>
            <div class="stat-card" style="border-top:3px solid var(--danger)">
                <div class="stat-card-icon red"><i class="fas fa-person-falling-burst"></i></div>
                <div class="stat-card-info">
                    <div class="stat-card-value text-danger">0</div>
                    <div class="stat-card-label">Fatality (YTD)</div>
                    <div class="stat-card-trend up"><i class="fas fa-check"></i> Zero Fatality Program</div>
                </div>
            </div>
        </div>

        <!-- Charts Row 1 -->
        <div class="grid-2 mb-3">
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-chart-area" style="color:var(--success)"></i> Safety Score Trend (6 Bulan)</div>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:240px"><canvas id="chart-safety-trend"></canvas></div>
                </div>
            </div>
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-chart-line" style="color:var(--danger)"></i> Incident Frequency Rate</div>
                </div>
                <div class="card-body">
                    <div class="chart-container" style="height:240px"><canvas id="chart-ifr"></canvas></div>
                </div>
            </div>
        </div>

        <!-- Charts Row 2 -->
        <div class="grid-3 mb-3">
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-chart-pie" style="color:var(--violet)"></i> Distribusi Insiden</div></div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px"><canvas id="chart-incident-dist"></canvas></div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-clock" style="color:var(--warning)"></i> Pelanggaran per Shift</div></div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px"><canvas id="chart-viol-shift"></canvas></div>
                </div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-location-dot" style="color:var(--danger)"></i> Insiden per Zona</div></div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px"><canvas id="chart-zone-incidents"></canvas></div>
                </div>
            </div>
        </div>

        <!-- Safety Score by Department -->
        <div class="card mb-3">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-building" style="color:var(--cyan)"></i> Safety Score per Departemen</div>
                <span class="badge badge-info">Q2 2026</span>
            </div>
            <div class="card-body">
                <div class="grid-2">
                    ${[
                        {dept:'Mining Operations', score:97.2, trend:'+1.2%', color:'var(--success)', violations:8},
                        {dept:'Hauling & Transport', score:94.8, trend:'+0.8%', color:'var(--success)', violations:23},
                        {dept:'Maintenance & Workshop', score:99.1, trend:'+0.3%', color:'var(--success)', violations:2},
                        {dept:'Processing & ROM', score:98.4, trend:'+1.5%', color:'var(--success)', violations:4},
                        {dept:'Environmental & Reclamation', score:99.5, trend:'+0.1%', color:'var(--success)', violations:1},
                        {dept:'Drilling & Blasting', score:91.3, trend:'-0.5%', color:'var(--warning)', violations:12},
                    ].map(d => `
                    <div style="padding:12px 0;border-bottom:1px solid var(--border-light)">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
                            <div>
                                <div style="font-size:13px;font-weight:500">${d.dept}</div>
                                <div style="font-size:11px;color:var(--text-muted)">${d.violations} pelanggaran</div>
                            </div>
                            <div style="text-align:right">
                                <div style="font-size:18px;font-weight:700;color:${d.color}">${d.score}%</div>
                                <div style="font-size:11px;color:${d.trend.startsWith('+')?'var(--success)':'var(--danger)'}">${d.trend}</div>
                            </div>
                        </div>
                        <div class="progress">
                            <div class="progress-bar" style="width:${d.score}%;background:${d.color}"></div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.safetyAnalytics = function () {
    var c1 = document.getElementById('chart-safety-trend');
    if (c1) MineSafe.registerChart(new Chart(c1, {
        type:'line',
        data:{
            labels:['Januari','Februari','Maret','April','Mei','Juni'],
            datasets:[{
                label:'Safety Score (%)',
                data:[96.2,97.1,97.8,98.0,98.4,98.7],
                borderColor:'#10b981', backgroundColor:'rgba(16,185,129,0.1)', fill:true,
                borderWidth:2.5
            }]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
            scales:{y:{min:93, max:100, grid:{color:'rgba(51,65,85,0.2)'},ticks:{callback:v=>v+'%'}}, x:{grid:{display:false}}}}
    }));

    var c2 = document.getElementById('chart-ifr');
    if (c2) MineSafe.registerChart(new Chart(c2, {
        type:'bar',
        data:{
            labels:['Jan','Feb','Mar','Apr','Mei','Jun'],
            datasets:[
                {label:'LTI', data:[0,0,1,0,0,0], backgroundColor:'rgba(239,68,68,0.8)'},
                {label:'MTC', data:[2,1,2,1,1,1], backgroundColor:'rgba(245,158,11,0.7)'},
                {label:'FAC', data:[3,2,2,2,1,0], backgroundColor:'rgba(59,130,246,0.6)'}
            ]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}},
            scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, x:{stacked:true}}}
    }));

    var c3 = document.getElementById('chart-incident-dist');
    if (c3) MineSafe.registerChart(new Chart(c3, {
        type:'doughnut',
        data:{
            labels:['Near Miss','Property Damage','Medical Treat.','Lost Time Inj.','First Aid'],
            datasets:[{data:[45,22,18,8,7], backgroundColor:['#f59e0b','#8b5cf6','#3b82f6','#ef4444','#10b981'], borderWidth:0}]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}, cutout:'55%'}
    }));

    var c4 = document.getElementById('chart-viol-shift');
    if (c4) MineSafe.registerChart(new Chart(c4, {
        type:'pie',
        data:{
            labels:['Shift 1 (06-14)','Shift 2 (14-22)','Shift 3 (22-06)'],
            datasets:[{data:[52,38,10], backgroundColor:['rgba(59,130,246,0.8)','rgba(16,185,129,0.8)','rgba(139,92,246,0.8)'], borderWidth:0}]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}}
    }));

    var c5 = document.getElementById('chart-zone-incidents');
    if (c5) MineSafe.registerChart(new Chart(c5, {
        type:'bar',
        data:{
            labels:['Pit C','Hauling Rd','Pit A','Pit B','ROM','Workshop'],
            datasets:[{label:'Insiden', data:[12,9,4,3,2,1], backgroundColor:['#ef4444','#f59e0b','#3b82f6','#10b981','#8b5cf6','#64748b']}]
        },
        options:{indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
            scales:{x:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, y:{grid:{display:false}}}}
    }));
};

/* ==================== RISK PREDICTION AI ==================== */
MineSafe.pages.riskPrediction = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title">
                    <i class="fas fa-robot" style="color:var(--cyan)"></i> Risk Prediction AI
                    <span class="badge badge-cyan" style="margin-left:8px;font-size:11px">BETA</span>
                </h1>
                <p class="page-subtitle">Model prediksi risiko berbasis machine learning — diperbarui setiap 15 menit</p>
            </div>
            <div class="page-actions">
                <span style="font-size:12px;color:var(--text-muted)"><i class="fas fa-clock"></i> Last update: 16:00 WITA</span>
                <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Model dijalankan ulang...','info')"><i class="fas fa-rotate"></i> Refresh Model</button>
            </div>
        </div>

        <!-- AI Risk Overview -->
        <div class="grid-3 mb-3">
            <!-- Overall Risk Score -->
            <div class="ai-prediction-card" style="grid-column:span 1">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:16px">
                    <div>
                        <div style="font-size:11px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px">Overall Risk Level</div>
                        <div class="ai-risk-level medium">MEDIUM</div>
                        <div style="font-size:13px;color:var(--text-secondary);margin-top:6px">Skor Risiko: <strong style="color:var(--warning)">62 / 100</strong></div>
                    </div>
                    <div style="font-size:48px;opacity:0.2">🤖</div>
                </div>
                <div style="font-size:12px;color:var(--text-secondary);padding:10px;background:rgba(51,65,85,0.2);border-radius:8px">
                    <i class="fas fa-info-circle" style="color:var(--cyan)"></i>
                    Model mendeteksi <strong style="color:var(--warning)">2 faktor tinggi</strong> dan 3 faktor sedang. Disarankan peningkatan pengawasan di Hauling Road.
                </div>
            </div>

            <!-- Risk Factors -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-sliders" style="color:var(--warning)"></i> Faktor Risiko Real-Time</div></div>
                <div class="card-body" style="padding:14px">
                    ${[
                        {factor:'Traffic Density', score:78, color:'var(--danger)', icon:'fa-car-burst'},
                        {factor:'Operator Fatigue', score:62, color:'var(--warning)', icon:'fa-person-falling'},
                        {factor:'Weather Conditions', score:40, color:'var(--warning)', icon:'fa-cloud-sun'},
                        {factor:'Road Conditions', score:35, color:'var(--success)', icon:'fa-road'},
                        {factor:'Equipment Health', score:28, color:'var(--success)', icon:'fa-wrench'},
                        {factor:'Visibility', score:22, color:'var(--success)', icon:'fa-eye'},
                    ].map(f => `
                    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
                        <div style="width:32px;height:32px;border-radius:7px;background:${f.score>65?'var(--danger-light)':f.score>40?'var(--warning-light)':'var(--success-light)'};display:flex;align-items:center;justify-content:center;font-size:13px;color:${f.color}">
                            <i class="fas ${f.icon}"></i>
                        </div>
                        <div style="flex:1">
                            <div style="display:flex;justify-content:space-between;font-size:12.5px;margin-bottom:4px">
                                <span>${f.factor}</span>
                                <span style="font-weight:700;color:${f.color}">${f.score}</span>
                            </div>
                            <div class="progress" style="height:5px">
                                <div class="progress-bar" style="width:${f.score}%;background:${f.color}"></div>
                            </div>
                        </div>
                    </div>`).join('')}
                </div>
            </div>

            <!-- Prediction Timeline -->
            <div class="card">
                <div class="card-header"><div class="card-title"><i class="fas fa-clock" style="color:var(--violet)"></i> Prediksi 6 Jam ke Depan</div></div>
                <div class="card-body">
                    <div class="chart-container" style="height:200px"><canvas id="chart-risk-forecast"></canvas></div>
                    <div style="margin-top:14px;display:flex;flex-direction:column;gap:8px">
                        ${[
                            {time:'16:00-17:00', risk:'Medium', score:62, color:'var(--warning)'},
                            {time:'17:00-18:00', risk:'High', score:78, color:'var(--orange)'},
                            {time:'18:00-19:00', risk:'High', score:82, color:'var(--danger)'},
                            {time:'19:00-20:00', risk:'Medium', score:65, color:'var(--warning)'},
                        ].map(p => `
                        <div style="display:flex;align-items:center;justify-content:space-between;font-size:12px">
                            <span style="color:var(--text-muted);font-family:monospace">${p.time}</span>
                            <div class="progress" style="width:100px;height:6px">
                                <div class="progress-bar" style="width:${p.score}%;background:${p.color}"></div>
                            </div>
                            <span style="color:${p.color};font-weight:600;width:50px;text-align:right">${p.risk}</span>
                        </div>`).join('')}
                    </div>
                </div>
            </div>
        </div>

        <!-- AI Recommendations -->
        <div class="card mb-3">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-lightbulb" style="color:var(--warning)"></i> Rekomendasi AI</div>
                <span class="badge badge-cyan"><i class="fas fa-robot" style="font-size:9px"></i> AI Generated</span>
            </div>
            <div class="card-body">
                <div class="grid-2">
                    ${[
                        {priority:'CRITICAL', icon:'fa-exclamation-circle', color:'var(--danger)', title:'Kurangi Kecepatan di Hauling Road S3', desc:'Traffic density saat ini 78%. Rekomendasikan pembatasan kecepatan menjadi 30 km/h sampai pukul 18:00 untuk mengurangi risiko tabrakan.', action:'Terapkan Sekarang'},
                        {priority:'HIGH', icon:'fa-person-falling', color:'var(--orange)', title:'Rotasi Operator Kelelahan', desc:'14 operator menunjukkan tanda fatigue setelah >8 jam kerja. Rekomendasikan rotasi shift darurat untuk HD-785-042 dan 3 unit lainnya.', action:'Jadwalkan Rotasi'},
                        {priority:'MEDIUM', icon:'fa-eye', color:'var(--warning)', title:'Tingkatkan Pengawasan Pit C', desc:'Zona Pit C menunjukkan 5 pelanggaran dalam 2 jam terakhir. AI mendeteksi pola yang berpotensi meningkat. Deployment safety marshal disarankan.', action:'Deploy Marshal'},
                        {priority:'LOW', icon:'fa-wrench', color:'var(--accent)', title:'Maintenance Preventif GD-825-003', desc:'Berdasarkan data telemetri, GD-825-003 mendekati batas 250 jam operasi. Jadwalkan maintenance dalam 48 jam untuk menghindari breakdown.', action:'Jadwalkan PM'},
                    ].map(r => `
                    <div style="display:flex;gap:12px;padding:14px;background:rgba(51,65,85,0.15);border-radius:10px;border:1px solid var(--border-light)">
                        <div style="width:36px;height:36px;border-radius:9px;background:${r.color}18;display:flex;align-items:center;justify-content:center;color:${r.color};font-size:16px;flex-shrink:0">
                            <i class="fas ${r.icon}"></i>
                        </div>
                        <div style="flex:1;min-width:0">
                            <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px">
                                <span class="badge" style="background:${r.color}20;color:${r.color};font-size:9px">${r.priority}</span>
                                <span style="font-size:13px;font-weight:600">${r.title}</span>
                            </div>
                            <p style="font-size:12px;color:var(--text-secondary);line-height:1.5;margin-bottom:10px">${r.desc}</p>
                            <button class="btn btn-outline btn-sm" onclick="MineSafe.toast('Tindakan diterapkan','success')" style="font-size:11px">
                                <i class="fas fa-check"></i> ${r.action}
                            </button>
                        </div>
                    </div>`).join('')}
                </div>
            </div>
        </div>

        <!-- Risk Trend Chart -->
        <div class="card mb-3">
            <div class="card-header">
                <div class="card-title"><i class="fas fa-chart-mixed" style="color:var(--accent)"></i> Tren Risiko vs Insiden Aktual (30 Hari)</div>
            </div>
            <div class="card-body">
                <div class="chart-container" style="height:240px"><canvas id="chart-risk-vs-actual"></canvas></div>
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.riskPrediction = function () {
    var cf = document.getElementById('chart-risk-forecast');
    if (cf) MineSafe.registerChart(new Chart(cf, {
        type:'line',
        data:{
            labels:['16:00','17:00','18:00','19:00','20:00','21:00'],
            datasets:[{
                label:'Risk Score',
                data:[62,78,82,65,55,48],
                borderColor:'#f59e0b',
                backgroundColor:'rgba(245,158,11,0.1)',
                fill:true, tension:0.4, pointRadius:4
            }]
        },
        options:{responsive:true, maintainAspectRatio:false,
            plugins:{legend:{display:false}},
            scales:{y:{beginAtZero:false, min:0, max:100, grid:{color:'rgba(51,65,85,0.2)'}}, x:{grid:{display:false}}}}
    }));

    var cv = document.getElementById('chart-risk-vs-actual');
    if (cv) MineSafe.registerChart(new Chart(cv, {
        type:'line',
        data:{
            labels: Array.from({length:30},(_,i)=>''+i+'/06'),
            datasets:[
                {label:'Prediksi Risiko AI', data:[45,48,52,38,42,55,68,72,60,48,42,38,44,50,62,58,52,48,44,40,38,42,55,65,70,62,55,50,58,62],
                    borderColor:'#06b6d4', backgroundColor:'rgba(6,182,212,0.05)', fill:true, borderDash:[5,3]},
                {label:'Insiden Aktual', data:[2,1,3,1,2,3,4,5,3,2,1,1,2,3,4,3,2,2,2,1,1,2,3,4,5,3,3,2,3,4],
                    borderColor:'#ef4444', backgroundColor:'rgba(239,68,68,0.05)', fill:true, yAxisID:'y1'}
            ]
        },
        options:{
            responsive:true, maintainAspectRatio:false,
            plugins:{legend:{position:'bottom'}},
            scales:{
                y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}, title:{display:true,text:'Risk Score',color:'var(--text-muted)'}},
                y1:{position:'right', beginAtZero:true, grid:{display:false}, title:{display:true,text:'Insiden',color:'var(--text-muted)'}}
            }
        }
    }));
};

/* ==================== VIOLATION TRENDS ==================== */
MineSafe.pages.violationTrends = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-chart-bar" style="color:var(--warning)"></i> Violation Trends</h1>
                <p class="page-subtitle">Analisis tren dan pola pelanggaran keselamatan</p>
            </div>
        </div>

        <div class="grid-2 mb-3">
            <div class="card">
                <div class="card-header"><div class="card-title">Pelanggaran per Hari (30 Hari)</div></div>
                <div class="card-body"><div class="chart-container" style="height:240px"><canvas id="chart-vtrend-daily"></canvas></div></div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title">Top Pelanggaran per Tipe</div></div>
                <div class="card-body"><div class="chart-container" style="height:240px"><canvas id="chart-vtrend-type"></canvas></div></div>
            </div>
        </div>

        <div class="grid-3 mb-3">
            <div class="card">
                <div class="card-header"><div class="card-title">Pelanggaran per Shift</div></div>
                <div class="card-body"><div class="chart-container" style="height:200px"><canvas id="chart-vtrend-shift"></canvas></div></div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title">Pelanggaran per Zona</div></div>
                <div class="card-body"><div class="chart-container" style="height:200px"><canvas id="chart-vtrend-zone"></canvas></div></div>
            </div>
            <div class="card">
                <div class="card-header"><div class="card-title">Tipe Unit vs Pelanggaran</div></div>
                <div class="card-body"><div class="chart-container" style="height:200px"><canvas id="chart-vtrend-unit"></canvas></div></div>
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.violationTrends = function () {
    var days = Array.from({length:30},(_,i)=>(i+1)+'/06');
    var data = [8,6,12,5,9,14,18,7,11,9,8,6,10,13,16,12,9,7,8,5,6,9,12,15,19,14,11,9,12,18];

    var c1 = document.getElementById('chart-vtrend-daily');
    if (c1) MineSafe.registerChart(new Chart(c1, {
        type:'bar',
        data:{labels:days, datasets:[{label:'Pelanggaran', data:data, backgroundColor:data.map(d=>d>15?'rgba(239,68,68,0.8)':d>10?'rgba(245,158,11,0.8)':'rgba(59,130,246,0.7)')}]},
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, x:{grid:{display:false}}}}
    }));

    var c2 = document.getElementById('chart-vtrend-type');
    if (c2) MineSafe.registerChart(new Chart(c2, {
        type:'bar',
        data:{
            labels:['Overspeeding','Geofence Breach','No-Go Zone','Near Miss','Seat Belt','Equipment','Lainnya'],
            datasets:[{label:'Jumlah', data:[48,28,18,14,10,5,4], backgroundColor:['#ef4444','#f59e0b','#8b5cf6','#ec4899','#06b6d4','#3b82f6','#64748b']}]
        },
        options:{indexAxis:'y', responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{x:{beginAtZero:true}, y:{grid:{display:false}}}}
    }));

    var c3 = document.getElementById('chart-vtrend-shift');
    if (c3) MineSafe.registerChart(new Chart(c3, {
        type:'doughnut',
        data:{labels:['Shift 1 (06-14)','Shift 2 (14-22)','Shift 3 (22-06)'],
            datasets:[{data:[55,35,10], backgroundColor:['rgba(59,130,246,0.8)','rgba(245,158,11,0.8)','rgba(139,92,246,0.8)'], borderWidth:0}]},
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}, cutout:'55%'}
    }));

    var c4 = document.getElementById('chart-vtrend-zone');
    if (c4) MineSafe.registerChart(new Chart(c4, {
        type:'bar',
        data:{labels:['Pit C','Hauling Rd','Pit A','Pit B','ROM','Fuel'],
            datasets:[{label:'Pelanggaran', data:[28,22,14,10,6,4], backgroundColor:'rgba(239,68,68,0.7)'}]},
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}}, scales:{y:{beginAtZero:true}, x:{grid:{display:false}}}}
    }));

    var c5 = document.getElementById('chart-vtrend-unit');
    if (c5) MineSafe.registerChart(new Chart(c5, {
        type:'pie',
        data:{labels:['Haul Truck','Excavator','Motor Grader','Bulldozer','Water Truck'],
            datasets:[{data:[48,18,14,12,8], backgroundColor:['#3b82f6','#10b981','#f59e0b','#8b5cf6','#06b6d4'], borderWidth:0}]},
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{position:'bottom'}}}
    }));
};

/* ==================== HEATMAP ==================== */
MineSafe.pages.heatmap = function () {
    return `
    <div class="page">
        <div class="page-header">
            <div>
                <h1 class="page-title"><i class="fas fa-fire" style="color:var(--danger)"></i> Heatmap Analytics</h1>
                <p class="page-subtitle">Visualisasi distribusi insiden dan risiko berdasarkan lokasi</p>
            </div>
        </div>

        <div class="grid-2-1">
            <div class="card">
                <div class="card-header">
                    <div class="card-title"><i class="fas fa-map"></i> Incident Heatmap — Site Kaltim</div>
                    <div class="flex gap-1">
                        <select class="form-select" style="width:120px;padding:5px 26px 5px 10px;font-size:12px">
                            <option>Semua Tipe</option><option>Overspeeding</option><option>Geofence</option>
                        </select>
                        <select class="form-select" style="width:100px;padding:5px 26px 5px 10px;font-size:12px">
                            <option>7 Hari</option><option>30 Hari</option><option>3 Bulan</option>
                        </select>
                    </div>
                </div>
                <div id="heatmap-map" style="height:460px"></div>
                <div style="padding:12px 16px;display:flex;align-items:center;gap:12px;border-top:1px solid var(--border)">
                    <span style="font-size:12px;color:var(--text-muted)">Intensitas:</span>
                    <div style="display:flex;align-items:center;gap:4px;flex:1">
                        <span style="font-size:11px;color:var(--text-muted)">Rendah</span>
                        <div style="flex:1;height:8px;border-radius:4px;background:linear-gradient(90deg,rgba(16,185,129,0.6),rgba(245,158,11,0.8),rgba(239,68,68,1))"></div>
                        <span style="font-size:11px;color:var(--text-muted)">Tinggi</span>
                    </div>
                    <span style="font-size:11px;color:var(--text-secondary)">127 kejadian total</span>
                </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:12px">
                <div class="card">
                    <div class="card-header"><div class="card-title"><i class="fas fa-ranking-star" style="color:var(--warning)"></i> Hot Spots</div></div>
                    <div style="overflow-y:auto">
                        ${[
                            {loc:'Hauling Road S3 — KM 2.4', count:28, risk:'Critical'},
                            {loc:'Persimpangan T-3', count:21, risk:'High'},
                            {loc:'Pit C — Batas Utara', count:18, risk:'Critical'},
                            {loc:'Road R7 — Tikungan Km 1.2', count:14, risk:'High'},
                            {loc:'Pit B Slope Area', count:11, risk:'Medium'},
                            {loc:'ROM Area Gate', count:8, risk:'Medium'},
                        ].map((h,i) => {
                            var pct = (h.count / 28) * 100;
                            var color = h.risk==='Critical'?'var(--danger)':h.risk==='High'?'var(--orange)':'var(--warning)';
                            return `<div style="padding:10px 16px;border-bottom:1px solid var(--border-light)">
                                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px">
                                    <span style="font-size:12px;font-weight:500">${i+1}. ${h.loc}</span>
                                    <div style="display:flex;align-items:center;gap:6px">
                                        <span class="badge" style="background:${color}20;color:${color};font-size:9px">${h.risk}</span>
                                        <span style="font-size:12px;font-weight:700;color:${color}">${h.count}</span>
                                    </div>
                                </div>
                                <div class="progress" style="height:4px">
                                    <div class="progress-bar" style="width:${pct}%;background:${color}"></div>
                                </div>
                            </div>`;
                        }).join('')}
                    </div>
                </div>

                <div class="card">
                    <div class="card-header"><div class="card-title"><i class="fas fa-chart-bar"></i> Distribusi per Jam</div></div>
                    <div class="card-body" style="padding:14px">
                        <div class="chart-container" style="height:160px"><canvas id="chart-hourly"></canvas></div>
                    </div>
                </div>
            </div>
        </div>
    </div>`;
};

MineSafe.afterRender.heatmap = function () {
    // Map
    var map = L.map('heatmap-map', { zoomControl: false }).setView([-0.5072, 117.1536], 14);
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    MineSafe.registerMap(map);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', { attribution:'©CartoDB' }).addTo(map);

    // Simulate heatmap with colored circles
    var hotspots = [
        {lat:-0.493, lng:117.147, intensity:28, label:'S3 KM 2.4'},
        {lat:-0.497, lng:117.153, intensity:21, label:'T-3 Junction'},
        {lat:-0.513, lng:117.151, intensity:18, label:'Pit C Border'},
        {lat:-0.500, lng:117.160, intensity:14, label:'Road R7'},
        {lat:-0.505, lng:117.165, intensity:11, label:'Pit B Slope'},
        {lat:-0.496, lng:117.168, intensity:8,  label:'ROM Gate'},
        {lat:-0.488, lng:117.144, intensity:6,  label:'Hauling N2'},
        {lat:-0.508, lng:117.155, intensity:5,  label:'Fuel Station Rd'},
    ];

    hotspots.forEach(function(h) {
        var r = 20 + h.intensity * 1.5;
        var opacity = 0.15 + (h.intensity / 28) * 0.3;
        var color = h.intensity > 20 ? '#ef4444' : h.intensity > 12 ? '#f59e0b' : '#10b981';
        L.circle([h.lat, h.lng], {radius:r, color:color, fillColor:color, fillOpacity:opacity, weight:1})
            .bindTooltip('<b>' + h.label + '</b><br>' + h.intensity + ' kejadian', {className:'map-tooltip'})
            .addTo(map);
    });

    // Hourly chart
    var ch = document.getElementById('chart-hourly');
    if (ch) MineSafe.registerChart(new Chart(ch, {
        type:'bar',
        data:{
            labels:['06','07','08','09','10','11','12','13','14','15','16','17'],
            datasets:[{label:'Kejadian', data:[2,5,8,12,15,18,14,10,7,12,16,18],
                backgroundColor: Array.from({length:12},(_,i)=>{
                    var v = [2,5,8,12,15,18,14,10,7,12,16,18][i];
                    return v>14?'rgba(239,68,68,0.8)':v>9?'rgba(245,158,11,0.8)':'rgba(59,130,246,0.7)';
                })}]
        },
        options:{responsive:true, maintainAspectRatio:false, plugins:{legend:{display:false}},
            scales:{y:{beginAtZero:true, grid:{color:'rgba(51,65,85,0.2)'}}, x:{grid:{display:false}}}}
    }));
};
