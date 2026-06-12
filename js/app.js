/* ============================================================
   MineSafe AI — Core Application Logic v2.4
   ============================================================ */

window.MineSafe = window.MineSafe || {};
window.MineSafe.pages = {};
window.MineSafe.afterRender = {};

/* ----------------------------------------------------------
   Global State & Data Model
   ---------------------------------------------------------- */
window.MineSafe.data = {
    units: [
        {id:'HD-785-042', type:'Haul Truck', brand:'Komatsu HD785-7', year:2019, status:'active', location:'Hauling Road S3', operator:'Suprianto B.', fuel:68, hour:12847, last:'2 mnt lalu', sev:'warning', speed:38, limit:40, lat:-0.493, lng:117.147, dir:'↗'},
        {id:'DT-777-015', type:'Haul Truck', brand:'Caterpillar 777G', year:2020, status:'violation', location:'Pit C — Batas', operator:'Bambang Santoso', fuel:52, hour:9421, last:'5 mnt lalu', sev:'danger', speed:0, limit:40, lat:-0.505, lng:117.160, dir:'—'},
        {id:'EX-200-018', type:'Excavator', brand:'Komatsu PC2000', year:2021, status:'active', location:'Pit A Blok 1', operator:'Rudi Hartono', fuel:81, hour:7203, last:'1 mnt lalu', sev:'online', speed:12, limit:25, lat:-0.497, lng:117.165, dir:'↙'},
        {id:'GD-825-003', type:'Motor Grader', brand:'Caterpillar 16M3', year:2018, status:'maintenance', location:'Workshop Area', operator:'Agus Waluyo', fuel:45, hour:18203, last:'30 mnt lalu', sev:'warning', speed:0, limit:30, lat:-0.502, lng:117.150, dir:'—'},
        {id:'HD-785-067', type:'Haul Truck', brand:'Komatsu HD785-7', year:2020, status:'active', location:'Road R7', operator:'Edi Kusuma', fuel:72, hour:11052, last:'3 mnt lalu', sev:'online', speed:38, limit:40, lat:-0.509, lng:117.153, dir:'→'},
        {id:'WD-180-009', type:'Water Truck', brand:'Scania P410', year:2019, status:'alert', location:'Pit B Slope', operator:'Joko Purnomo', fuel:33, hour:14320, last:'8 mnt lalu', sev:'danger', speed:25, limit:40, lat:-0.500, lng:117.168, dir:'↑'},
        {id:'DT-777-020', type:'Haul Truck', brand:'Caterpillar 777G', year:2021, status:'active', location:'Pit A Entry', operator:'Sarwono A.', fuel:89, hour:6847, last:'4 mnt lalu', sev:'online', speed:35, limit:40, lat:-0.495, lng:117.155, dir:'↘'},
        {id:'BK-290-007', type:'Bulldozer', brand:'Komatsu D375A', year:2019, status:'active', location:'Waste Dump', operator:'Hendra P.', fuel:61, hour:16422, last:'6 mnt lalu', sev:'online', speed:8, limit:15, lat:-0.486, lng:117.151, dir:'←'},
        {id:'EX-300-011', type:'Excavator', brand:'Liebherr R9400', year:2022, status:'active', location:'Pit B Blok 3', operator:'Wulandari S.', fuel:75, hour:3201, last:'2 mnt lalu', sev:'online', speed:10, limit:25, lat:-0.512, lng:117.162, dir:'↗'},
        {id:'FT-450-004', type:'Fuel Truck', brand:'MAN TGS 33.440', year:2020, status:'idle', location:'Fuel Station', operator:'—', fuel:92, hour:8104, last:'45 mnt lalu', sev:'offline', speed:0, limit:30, lat:-0.488, lng:117.151, dir:'—'}
    ],
    alerts: [
        {id:'ALT-20240611-001', time:'16:05:22', type:'Overspeeding', severity:'critical', unit:'HD-785-042', driver:'Suprianto B.', location:'Hauling Road S3, KM 2.4', desc:'Unit melaju 78 km/h melebihi batas 40 km/h. Potensi bahaya tabrakan.', assigned:'Budi HSE', status:'open', age:'2 mnt', icon:'fa-gauge-high', timeText:'2 mnt lalu'},
        {id:'ALT-20240611-002', time:'16:00:10', type:'Geofence Breach', severity:'high', unit:'DT-777-015', driver:'Bambang Santoso', location:'Pit C — Batas Utara', desc:'Unit memasuki zona terbatas tanpa izin. Area sedang blasting preparation.', assigned:'Dwi Safety', status:'investigating', age:'5 mnt', icon:'fa-draw-polygon', timeText:'5 mnt lalu'},
        {id:'ALT-20240611-003', time:'15:48:33', type:'Near Miss', severity:'critical', unit:'EX-200-018', driver:'Rudi Hartono', location:'Persimpangan T-3, Hauling Road', desc:'Hampir terjadi tabrakan antara excavator dan haul truck. Jarak <2m.', assigned:'Unassigned', status:'open', age:'12 mnt', icon:'fa-skull-crossbones', timeText:'12 mnt lalu'},
        {id:'ALT-20240611-004', time:'15:31:07', type:'Engine Overheat', severity:'medium', unit:'WD-180-009', driver:'Joko Purnomo', location:'Pit B Slope Area', desc:'Suhu mesin mencapai 105°C. Batas maksimal 95°C.', assigned:'Mekanik Tim B', status:'acknowledged', age:'18 mnt', icon:'fa-temperature-high', timeText:'18 mnt lalu'}
    ],
    events: [
        {time:'16:05:22', unit:'HD-785-042', driver:'Suprianto B.', event:'Overspeeding 78km/h', loc:'Hauling Road S3', sev:'high', status:'open'},
        {time:'15:58:10', unit:'DT-777-015', driver:'Bambang Santoso', event:'Geofence Breach', loc:'Pit C — Batas Utara', sev:'high', status:'investigating'},
        {time:'15:45:33', unit:'EX-200-018', driver:'Rudi Hartono', event:'Near Miss Collision', loc:'Persimpangan T-3', sev:'critical', status:'open'},
        {time:'15:30:07', unit:'GD-825-003', driver:'Agus Waluyo', event:'Maintenance Alert 250H', loc:'Workshop Area', sev:'low', status:'scheduled'},
        {time:'15:12:45', unit:'WD-180-009', driver:'Joko Purnomo', event:'Engine Overheat 105°C', loc:'Pit B Slope', sev:'medium', status:'resolved'},
        {time:'14:55:18', unit:'HD-785-067', driver:'Edi Kusuma', event:'Speeding 65km/h', loc:'Road R7', sev:'medium', status:'resolved'},
        {time:'14:30:02', unit:'DT-777-020', driver:'Sarwono A.', event:'Seat Belt Violation', loc:'Pit A Entry Gate', sev:'low', status:'resolved'},
    ]
};

/* ----------------------------------------------------------
   Authentication & Branding Handlers
   ---------------------------------------------------------- */
MineSafe.isLoggedIn = function () {
    return localStorage.getItem('minesafe_logged_in') === 'true';
};

MineSafe.login = function () {
    var nik = document.getElementById('login-nik').value;
    var pass = document.getElementById('login-password').value;
    var site = document.getElementById('login-site').value;
    var btn = document.getElementById('login-submit-btn');

    if (!nik || !pass) {
        MineSafe.toast('NIK dan Password harus diisi', 'warning');
        return;
    }

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner animate-spin"></i> Menghubungkan...';

    setTimeout(function () {
        localStorage.setItem('minesafe_logged_in', 'true');
        localStorage.setItem('minesafe_site', site);
        localStorage.setItem('minesafe_nik', nik);
        MineSafe.toast('Login berhasil. Selamat datang di portal Control Center!', 'success');
        
        btn.disabled = false;
        btn.innerHTML = '<i class="fas fa-right-to-bracket"></i> Masuk ke Sistem';

        // Re-initialize app
        MineSafe.init();
    }, 1200);
};

MineSafe.logout = function () {
    localStorage.removeItem('minesafe_logged_in');
    localStorage.removeItem('minesafe_site');
    localStorage.removeItem('minesafe_nik');
    MineSafe.toast('Anda telah keluar dari sistem', 'info');
    
    // Refresh page to trigger login container
    setTimeout(function () {
        window.location.reload();
    }, 500);
};

MineSafe.applyTheme = function (theme) {
    document.body.className = '';
    document.body.classList.add('theme-' + theme);
    // Update logo text or branding title based on selected theme
    var siteNames = {
        pama: 'PAMA Site Kaltim',
        adaro: 'Adaro Site Tutupan',
        kpc: 'KPC Site Sangatta',
        vale: 'Vale Site Sorowako',
        antam: 'Antam Site Pomalaa',
        ppa: 'PPA Site Kalsel'
    };
    var titleEl = document.querySelector('.sidebar-version');
    if (titleEl) {
        titleEl.textContent = 'v2.4 · ' + (siteNames[theme] || 'Enterprise');
    }
    // Also user info subtext in sidebar footer
    var roleEl = document.querySelector('.user-role');
    if (roleEl) {
        roleEl.textContent = 'Super Admin · ' + (siteNames[theme] || 'Control Room');
    }
};

function setupLogout() {
    var logoutBtn = document.querySelector('.sidebar-footer button');
    if (logoutBtn) {
        // Remove old listeners by replacing the button clone
        var newBtn = logoutBtn.cloneNode(true);
        logoutBtn.parentNode.replaceChild(newBtn, logoutBtn);
        newBtn.addEventListener('click', function (e) {
            e.preventDefault();
            MineSafe.logout();
        });
    }
}

/* ----------------------------------------------------------
   Init
   ---------------------------------------------------------- */
window.MineSafe.init = function () {
    // Check authentication
    if (!MineSafe.isLoggedIn()) {
        document.getElementById('app-container').style.display = 'none';
        document.getElementById('login-container').classList.add('active');
        
        // Setup login page branding trigger on select change
        var siteSelect = document.getElementById('login-site');
        if (siteSelect) {
            MineSafe.applyTheme(siteSelect.value);
            siteSelect.addEventListener('change', function () {
                MineSafe.applyTheme(siteSelect.value);
            });
        }
        return; // Stop initialization
    }

    // Apply active theme
    var selectedSite = localStorage.getItem('minesafe_site') || 'pama';
    MineSafe.applyTheme(selectedSite);

    document.getElementById('app-container').style.display = 'flex';
    document.getElementById('login-container').classList.remove('active');

    setupSidebar();
    setupHeader();
    setupGlobalSearch();
    setupLogout();

    // Header clock
    function tickClock() {
        var el = document.getElementById('header-clock');
        if (el) el.textContent = new Date().toLocaleTimeString('id-ID');
    }
    tickClock();
    MineSafe.registerInterval(setInterval(tickClock, 1000));

    // Start Telemetry Simulator
    setupTelemetrySimulator();

    // Navigate to initial page
    var hash = window.location.hash.slice(1) || 'dashboard';
    MineSafe.navigate(hash);

    window.addEventListener('hashchange', function () {
        MineSafe.navigate(window.location.hash.slice(1));
    });

    // Close notification panel on outside click
    document.addEventListener('click', function (e) {
        var panel = document.getElementById('notif-panel');
        var btn   = document.getElementById('notif-btn');
        if (panel && btn && !btn.contains(e.target) && !panel.contains(e.target)) {
            panel.classList.remove('show');
        }
    });

    var notifBtn = document.getElementById('notif-btn');
    if (notifBtn) {
        // Replace to avoid double events
        var newNotifBtn = notifBtn.cloneNode(true);
        notifBtn.parentNode.replaceChild(newNotifBtn, notifBtn);
        newNotifBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            var panel = document.getElementById('notif-panel');
            if (panel) panel.classList.toggle('show');
        });
    }
};

/* ----------------------------------------------------------
   Sidebar
   ---------------------------------------------------------- */
function setupSidebar() {
    document.querySelectorAll('.nav-group-title').forEach(function (title) {
        // Clone and replace to prevent duplicate events
        var newTitle = title.cloneNode(true);
        title.parentNode.replaceChild(newTitle, title);

        newTitle.addEventListener('click', function () {
            var group = newTitle.parentElement;
            var isExpanded = group.classList.contains('expanded');
            document.querySelectorAll('.nav-group.expanded').forEach(function (g) {
                if (g !== group) g.classList.remove('expanded');
            });
            group.classList.toggle('expanded', !isExpanded);
        });
    });

    document.querySelectorAll('.nav-item, .nav-item-direct').forEach(function (item) {
        var newItem = item.cloneNode(true);
        item.parentNode.replaceChild(newItem, item);

        newItem.addEventListener('click', function (e) {
            e.preventDefault();
            var page = newItem.getAttribute('data-page');
            if (page) window.location.hash = page;
            // Close sidebar on mobile
            var sidebar = document.getElementById('sidebar');
            if (sidebar) sidebar.classList.remove('mobile-open');
        });
    });
}

/* ----------------------------------------------------------
   Header
   ---------------------------------------------------------- */
function setupHeader() {
    var toggle  = document.getElementById('sidebar-toggle');
    var sidebar = document.getElementById('sidebar');
    if (toggle) {
        var newToggle = toggle.cloneNode(true);
        toggle.parentNode.replaceChild(newToggle, toggle);
        newToggle.addEventListener('click', function () {
            sidebar.classList.toggle('mobile-open');
        });
    }
}

/* ----------------------------------------------------------
   Global Search
   ---------------------------------------------------------- */
function setupGlobalSearch() {
    var input = document.getElementById('global-search');
    if (!input) return;
    var pages = {
        'dashboard': 'dashboard', 'fleet': 'data-unit', 'unit': 'data-unit',
        'tracking': 'vehicle-tracking', 'kendaraan': 'vehicle-tracking',
        'geofence': 'geofence-area', 'zona': 'zone-monitoring',
        'alert': 'active-alerts', 'pelanggaran': 'violations',
        'insiden': 'incident-reporting', 'near miss': 'near-miss',
        'analitik': 'safety-analytics', 'heatmap': 'heatmap',
        'risk': 'risk-prediction', 'laporan': 'daily-report',
        'user': 'users', 'pengaturan': 'general-settings'
    };
    // Replace input to remove previous listeners
    var newInput = input.cloneNode(true);
    input.parentNode.replaceChild(newInput, input);

    newInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') {
            var q = newInput.value.toLowerCase().trim();
            var found = null;
            Object.keys(pages).forEach(function (k) {
                if (!found && q.indexOf(k) !== -1) found = pages[k];
            });
            if (found) {
                MineSafe.navigate(found);
                newInput.value = '';
                MineSafe.toast('Navigasi ke ' + found.replace(/-/g, ' '), 'info');
            } else {
                MineSafe.toast('Halaman tidak ditemukan: ' + q, 'warning');
            }
        }
    });
}

/* ----------------------------------------------------------
   Page Navigation
   ---------------------------------------------------------- */
MineSafe.navigate = function (pageId) {
    var mainContent = document.getElementById('main-content');

    // Cleanup previous page charts, maps, intervals
    if (window.MineSafe._activeCharts) {
        window.MineSafe._activeCharts.forEach(function (c) { try { c.destroy(); } catch(e){} });
    }
    window.MineSafe._activeCharts = [];

    if (window.MineSafe._activeMaps) {
        window.MineSafe._activeMaps.forEach(function (m) { try { m.remove(); } catch(e){} });
    }
    window.MineSafe._activeMaps = [];

    // Keep the main clock and telemetry simulator interval alive (we will store them separately)
    if (window.MineSafe._activeIntervals) {
        window.MineSafe._activeIntervals.forEach(function (id) { clearInterval(id); });
    }
    window.MineSafe._activeIntervals = [];

    // Convert kebab-case to camelCase
    var funcName = pageId.replace(/-([a-z])/g, function (g) { return g[1].toUpperCase(); });

    // Render page content
    if (MineSafe.pages[funcName]) {
        mainContent.innerHTML = MineSafe.pages[funcName]();
        if (MineSafe.afterRender[funcName]) {
            setTimeout(function () { MineSafe.afterRender[funcName](); }, 50);
        }
    } else {
        mainContent.innerHTML =
            '<div class="page">' +
                '<div class="empty-state" style="padding:80px 20px">' +
                    '<div class="empty-state-icon"><i class="fas fa-hard-hat"></i></div>' +
                    '<div class="empty-state-text">Halaman <strong>' + formatPageTitle(pageId) + '</strong> sedang dalam pengembangan</div>' +
                    '<p class="text-muted mt-2" style="font-size:13px">Fitur ini akan segera tersedia dalam update berikutnya.</p>' +
                    '<button class="btn btn-primary mt-3" onclick="MineSafe.navigate(\'dashboard\')"><i class="fas fa-home"></i> Kembali ke Dashboard</button>' +
                '</div>' +
            '</div>';
    }

    // Update active class on nav links
    document.querySelectorAll('.nav-item, .nav-item-direct').forEach(function (item) {
        item.classList.remove('active');
        if (item.getAttribute('data-page') === pageId) {
            item.classList.add('active');
            var group = item.closest('.nav-group');
            if (group) group.classList.add('expanded');
        }
    });

    updateBreadcrumb(pageId);
    document.title = 'MineSafe AI — ' + formatPageTitle(pageId);
    mainContent.scrollTop = 0;
};

/* ----------------------------------------------------------
   Breadcrumb
   ---------------------------------------------------------- */
function updateBreadcrumb(pageId) {
    var breadcrumb = document.getElementById('header-breadcrumb');
    if (!breadcrumb) return;
    var pageNames = {
        'dashboard':             ['Dashboard'],
        'data-unit':             ['Fleet Management', 'Data Unit'],
        'vehicle-tracking':      ['Fleet Management', 'Vehicle Tracking'],
        'operator-management':   ['Fleet Management', 'Operator Management'],
        'geofence-area':         ['Geofence Management', 'Geofence Area'],
        'zone-categories':       ['Geofence Management', 'Zone Categories'],
        'zone-monitoring':       ['Geofence Management', 'Zone Monitoring'],
        'active-alerts':         ['Safety Monitoring', 'Active Alerts'],
        'violations':            ['Safety Monitoring', 'Violations'],
        'incident-reporting':    ['Safety Monitoring', 'Incident Reporting'],
        'near-miss':             ['Safety Monitoring', 'Near Miss Reporting'],
        'safety-analytics':      ['Analytics & AI', 'Safety Analytics'],
        'violation-trends':      ['Analytics & AI', 'Violation Trends'],
        'heatmap':               ['Analytics & AI', 'Heatmap Analytics'],
        'risk-prediction':       ['Analytics & AI', 'Risk Prediction AI'],
        'daily-report':          ['Reports', 'Daily Report'],
        'weekly-report':         ['Reports', 'Weekly Report'],
        'monthly-report':        ['Reports', 'Monthly Report'],
        'export-pdf':            ['Reports', 'Export PDF'],
        'users':                 ['User Management', 'Users'],
        'roles':                 ['User Management', 'Roles & Permissions'],
        'general-settings':      ['System Settings', 'General Settings'],
        'notification-settings': ['System Settings', 'Notification Settings'],
        'api-settings':          ['System Settings', 'API Settings'],
        'profile':               ['System Settings', 'Profile']
    };

    var parts = pageNames[pageId] || [formatPageTitle(pageId)];
    var html = '<span class="breadcrumb-home"><i class="fas fa-home"></i></span>';
    parts.forEach(function (p, i) {
        html += '<span class="breadcrumb-sep">/</span>';
        html += '<span class="' + (i === parts.length - 1 ? 'breadcrumb-current' : 'breadcrumb-item') + '">' + p + '</span>';
    });
    breadcrumb.innerHTML = html;
}

function formatPageTitle(pageId) {
    return pageId.split('-').map(function (w) { return w.charAt(0).toUpperCase() + w.slice(1); }).join(' ');
}

/* ----------------------------------------------------------
   Telemetry Simulator Logic
   ---------------------------------------------------------- */
function setupTelemetrySimulator() {
    // Ensure we don't duplicate telemetry interval
    if (window.MineSafe._telemetryInterval) {
        clearInterval(window.MineSafe._telemetryInterval);
    }
    
    window.MineSafe._telemetryInterval = setInterval(function () {
        // 1. Update vehicle positions, fuel, speed randomly
        MineSafe.data.units.forEach(function (u) {
            if (u.status !== 'maintenance' && u.status !== 'idle' && u.status !== 'offline') {
                // Update coordinates
                u.lat += (Math.random() - 0.5) * 0.0003;
                u.lng += (Math.random() - 0.5) * 0.0003;
                
                // Update fuel
                u.fuel -= Math.random() * 0.05;
                if (u.fuel < 10) u.fuel = 95; // Refill
                u.fuel = Math.round(u.fuel);

                // Update speed
                var change = (Math.random() - 0.5) * 6;
                u.speed = Math.max(0, Math.round(u.speed + change));
                
                // Update orientation
                if (change > 0) u.dir = '↗';
                else if (change < 0) u.dir = '↘';
            }
        });

        // 2. Randomly trigger alert/violation
        if (Math.random() < 0.12) { // 12% chance every tick
            var activeUnits = MineSafe.data.units.filter(function (u) { return u.status === 'active'; });
            if (activeUnits.length > 0) {
                var randomUnit = activeUnits[Math.floor(Math.random() * activeUnits.length)];
                
                // Trigger speeding
                var limit = randomUnit.limit;
                var targetSpeed = limit + Math.floor(Math.random() * 25) + 5;
                randomUnit.speed = targetSpeed;
                randomUnit.status = 'violation';

                var timeStr = new Date().toLocaleTimeString('id-ID');
                var alertId = 'ALT-' + new Date().toISOString().slice(0,10).replace(/-/g,'') + '-' + Math.floor(100 + Math.random() * 900);
                
                var newAlert = {
                    id: alertId,
                    time: timeStr,
                    type: 'Overspeeding',
                    severity: 'high',
                    unit: randomUnit.id,
                    driver: randomUnit.operator,
                    location: randomUnit.location,
                    desc: 'Unit ' + randomUnit.id + ' melaju ' + targetSpeed + ' km/h melebihi batas ' + limit + ' km/h.',
                    assigned: 'Unassigned',
                    status: 'open',
                    age: '1 mnt',
                    icon: 'fa-gauge-high',
                    timeText: '1 mnt lalu'
                };

                var newEvent = {
                    time: timeStr.slice(0,5),
                    unit: randomUnit.id,
                    driver: randomUnit.operator,
                    event: 'Overspeeding ' + targetSpeed + 'km/h',
                    loc: randomUnit.location,
                    sev: 'high',
                    status: 'open'
                };

                MineSafe.data.alerts.unshift(newAlert);
                MineSafe.data.events.unshift(newEvent);

                // Keep feeds small
                if (MineSafe.data.alerts.length > 15) MineSafe.data.alerts.pop();
                if (MineSafe.data.events.length > 15) MineSafe.data.events.pop();

                MineSafe.toast('Alarm Kritis! ' + randomUnit.id + ' melanggar batas kecepatan: ' + targetSpeed + ' km/h.', 'danger');
                
                // If dashboard is active, refresh the feed log without full reload
                var feedEl = document.getElementById('alert-feed');
                if (feedEl && window.location.hash === '#dashboard') {
                    // Quick update of dashboard feeds
                    MineSafe.navigate('dashboard');
                }
            }
        }
    }, 8000); // Trigger every 8 seconds
}

/* ----------------------------------------------------------
   Utilities
   ---------------------------------------------------------- */
MineSafe.registerChart = function (chart) {
    window.MineSafe._activeCharts = window.MineSafe._activeCharts || [];
    window.MineSafe._activeCharts.push(chart);
    return chart;
};

MineSafe.registerMap = function (map) {
    window.MineSafe._activeMaps = window.MineSafe._activeMaps || [];
    window.MineSafe._activeMaps.push(map);
    return map;
};

MineSafe.registerInterval = function (id) {
    window.MineSafe._activeIntervals = window.MineSafe._activeIntervals || [];
    window.MineSafe._activeIntervals.push(id);
    return id;
};

MineSafe.formatNumber = function (n) {
    return n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
};

MineSafe.uid = function () {
    return 'ms-' + Math.random().toString(36).substr(2, 9);
};

/* ----------------------------------------------------------
   Toast
   ---------------------------------------------------------- */
MineSafe.toast = function (message, type) {
    type = type || 'info';
    var icons = { success: 'check-circle', danger: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
    var toast = document.createElement('div');
    toast.className = 'toast toast-' + type;
    toast.innerHTML = '<i class="fas fa-' + (icons[type] || 'info-circle') + '"></i><span>' + message + '</span>';

    var container = document.getElementById('toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        document.body.appendChild(container);
    }
    container.appendChild(toast);

    requestAnimationFrame(function () { toast.classList.add('show'); });

    setTimeout(function () {
        toast.classList.remove('show');
        setTimeout(function () { toast.remove(); }, 350);
    }, 3500);
};

/* ----------------------------------------------------------
   Modal
   ---------------------------------------------------------- */
MineSafe.openModal = function (modalId) {
    var overlay = document.getElementById(modalId);
    if (overlay) {
        overlay.classList.add('active');
        overlay.addEventListener('click', function (e) {
            if (e.target === overlay) MineSafe.closeModal(modalId);
        });
    }
};

MineSafe.closeModal = function (modalId) {
    var overlay = document.getElementById(modalId);
    if (overlay) overlay.classList.remove('active');
};

/* ----------------------------------------------------------
   Chart.js Global Defaults
   ---------------------------------------------------------- */
if (typeof Chart !== 'undefined') {
    Chart.defaults.color = '#94a3b8';
    Chart.defaults.borderColor = 'rgba(51, 65, 85, 0.25)';
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
    Chart.defaults.plugins.legend.labels.pointStyle = 'circle';
    Chart.defaults.plugins.legend.labels.padding = 16;
    Chart.defaults.plugins.legend.labels.boxWidth = 8;
    Chart.defaults.plugins.tooltip.backgroundColor = 'rgba(13, 21, 38, 0.95)';
    Chart.defaults.plugins.tooltip.borderColor = 'rgba(59, 130, 246, 0.3)';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.padding = 12;
    Chart.defaults.plugins.tooltip.cornerRadius = 8;
    Chart.defaults.plugins.tooltip.titleFont = { weight: '600', size: 13 };
    Chart.defaults.plugins.tooltip.bodyFont = { size: 12 };
    Chart.defaults.elements.bar.borderRadius = 5;
    Chart.defaults.elements.line.tension = 0.4;
    Chart.defaults.elements.point.radius = 3;
    Chart.defaults.elements.point.hoverRadius = 6;
    Chart.defaults.elements.point.hitRadius = 10;
}
