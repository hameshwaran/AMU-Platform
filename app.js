// ===== APP STATE =====
let currentRole = 'farmer';
let currentPage = 'dashboard';
let charts = {};

// ===== AUTH =====
function selectRole(btn) {
  document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  currentRole = btn.dataset.role;
}

function handleLogin(e) {
  e.preventDefault();
  const roles = {farmer:{name:'Kiran Desai',label:'Farmer',avatar:'KD'},vet:{name:'Dr. Rajesh Sharma',label:'Veterinarian',avatar:'DR'},admin:{name:'Admin Officer',label:'Regulator',avatar:'AO'}};
  const r = roles[currentRole];
  document.getElementById('userName').textContent = r.name;
  document.getElementById('userRole').textContent = r.label;
  document.getElementById('userAvatar').textContent = r.avatar;
  document.getElementById('loginPage').style.display = 'none';
  document.getElementById('appShell').style.display = 'flex';
  initApp();
  showToast('success', 'Welcome, ' + r.name + '!');
}

function handleLogout() {
  document.getElementById('appShell').style.display = 'none';
  document.getElementById('loginPage').style.display = 'flex';
  destroyCharts();
}

// ===== NAVIGATION =====
function navigateTo(page) {
  currentPage = page;
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
  const titles = {
    'dashboard':['Dashboard','Overview of antimicrobial usage and compliance'],
    'amu-tracking':['AMU Tracking','Record and manage antimicrobial usage'],
    'prescriptions':['Prescriptions','Veterinary prescription management'],
    'mrl-compliance':['MRL Compliance','Withdrawal period and residue monitoring'],
    'alerts':['Alerts','System notifications and warnings'],
    'analytics':['Analytics','Data insights and trends'],
    'blockchain':['Blockchain Logs','Tamper-proof audit trail'],
    'drugs-db':['Drug Database','Antimicrobial drug reference'],
    'animals':['Animal Registry','Livestock records']
  };
  document.getElementById('pageTitle').textContent = titles[page][0];
  document.getElementById('pageSubtitle').textContent = titles[page][1];
  if (page === 'analytics') setTimeout(initAnalyticsCharts, 100);
}

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('collapsed');
}

// ===== INIT =====
function initApp() {
  renderDashboard();
  renderAMUTable();
  renderPrescriptions();
  renderMRL();
  renderAlerts();
  renderBlockchain();
  renderDrugsDB();
  renderAnimals();
  initDashboardCharts();
}

// ===== RENDER FUNCTIONS =====
function renderDashboard() {
  // Recent AMU table
  const tbody = document.getElementById('recentAMUTable');
  tbody.innerHTML = AMU_RECORDS.slice(0, 5).map(r => `<tr>
    <td>${r.date}</td><td>${r.animal}</td><td>${r.drug}</td>
    <td><span class="badge ${r.status==='Active'?'badge-warning':'badge-success'}">${r.status}</span></td>
  </tr>`).join('');

  // Recent alerts
  const al = document.getElementById('recentAlerts');
  al.innerHTML = ALERTS.slice(0, 4).map(a => `<div class="alert-item">
    <div class="alert-dot ${a.type}"></div>
    <div class="alert-content"><h4>${a.title}</h4><p>${a.desc}</p></div>
    <span class="alert-time">${a.time}</span>
  </div>`).join('');
}

function renderAMUTable() {
  document.getElementById('amuFullTable').innerHTML = AMU_RECORDS.map(r => `<tr>
    <td><strong>${r.id}</strong></td><td>${r.date}</td><td>${r.animal}</td><td>${r.species}</td>
    <td>${r.drug}</td><td>${r.dosage}</td><td>${r.duration}</td>
    <td><span class="badge badge-info">${r.purpose}</span></td>
    <td><span class="badge ${r.status==='Active'?'badge-warning':'badge-success'}">${r.status}</span></td>
    <td><button class="btn btn-outline btn-sm" onclick="viewRecord('${r.id}')">View</button></td>
  </tr>`).join('');
}

function renderPrescriptions() {
  document.getElementById('rxTable').innerHTML = PRESCRIPTIONS.map(r => `<tr>
    <td><strong>${r.id}</strong></td><td>${r.date}</td><td>${r.vet}</td><td>${r.farm}</td>
    <td>${r.drug}</td><td>${r.species}</td><td>${r.count}</td><td>${r.expiry}</td>
    <td><span class="badge ${r.status==='Active'?'badge-success':r.status==='Used'?'badge-info':'badge-danger'}">${r.status}</span></td>
  </tr>`).join('');
}

function renderMRL() {
  document.getElementById('mrlTable').innerHTML = MRL_DATA.map(r => {
    const st = r.status === 'Cleared' ? 'badge-success' : r.daysLeft <= 5 ? 'badge-danger' : 'badge-warning';
    return `<tr>
      <td><strong>${r.animal}</strong></td><td>${r.drug}</td><td>${r.treatEnd}</td>
      <td>${r.withdrawal}</td><td>${r.safeDate}</td>
      <td>${r.daysLeft > 0 ? r.daysLeft + ' days' : '-'}</td>
      <td><span class="badge ${st}">${r.status}</span></td>
    </tr>`;
  }).join('');
  document.getElementById('mrlCleared').textContent = MRL_DATA.filter(r => r.status === 'Cleared').length;
  document.getElementById('mrlPending').textContent = MRL_DATA.filter(r => r.status !== 'Cleared').length;
  document.getElementById('mrlViolations').textContent = MRL_DATA.filter(r => r.daysLeft <= 3 && r.status !== 'Cleared').length;
}

function renderAlerts() {
  document.getElementById('alertsList').innerHTML = ALERTS.map(a => `<div class="alert-item">
    <div class="alert-dot ${a.type}"></div>
    <div class="alert-content"><h4>${a.title}</h4><p>${a.desc}</p></div>
    <span class="alert-time">${a.time}</span>
  </div>`).join('');
}

function renderBlockchain() {
  document.getElementById('blockchainLogs').innerHTML = BLOCKCHAIN.map(b => `<div class="chain-item">
    <div>
      <span class="chain-hash">#${b.block} ${b.hash}...</span>
      <div style="margin-top:6px;font-size:0.7rem;color:var(--text-muted);">prev: ${b.prev}...</div>
    </div>
    <div class="chain-details">
      <p><span class="badge badge-purple">${b.type}</span> ${b.detail}</p>
      <span>${b.time}</span>
    </div>
  </div>`).join('');
}

function renderDrugsDB() {
  document.getElementById('drugTable').innerHTML = DRUGS.map(d => {
    const cia = d.cia.includes('Highest') ? 'badge-danger' : d.cia.includes('Critically') ? 'badge-warning' : 'badge-info';
    return `<tr>
      <td><strong>${d.name}</strong></td><td>${d.class}</td><td>${d.species}</td><td>${d.route}</td>
      <td>${d.wMeat} days</td><td>${d.wMilk === '-' ? 'N/A' : d.wMilk + ' days'}</td>
      <td>${d.mrl}</td><td><span class="badge ${cia}">${d.cia}</span></td>
    </tr>`;
  }).join('');
}

function renderAnimals() {
  document.getElementById('animalTable').innerHTML = ANIMALS.map(a => {
    const st = a.status === 'Healthy' ? 'badge-success' : a.status.includes('Treatment') ? 'badge-warning' : 'badge-info';
    return `<tr>
      <td><strong>${a.tag}</strong></td><td>${a.species}</td><td>${a.breed}</td><td>${a.age}</td>
      <td>${a.farm}</td><td>${a.lastTx}</td>
      <td><span class="badge ${st}">${a.status}</span></td>
    </tr>`;
  }).join('');
}

// ===== CHARTS =====
function destroyCharts() { Object.values(charts).forEach(c => c.destroy()); charts = {}; }

const CHART_COLORS = ['#6366f1','#8b5cf6','#10b981','#06b6d4','#f59e0b','#ef4444','#ec4899','#3b82f6','#14b8a6','#f97316'];
const chartDefaults = { responsive: true, maintainAspectRatio: false, plugins: { legend: { labels: { color: '#94a3b8', font: { family: 'Inter' } } } }, scales: { x: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } }, y: { ticks: { color: '#64748b' }, grid: { color: 'rgba(255,255,255,0.05)' } } } };

function initDashboardCharts() {
  const months = ['May','Jun','Jul','Aug','Sep','Oct','Nov','Dec','Jan','Feb','Mar','Apr'];

  charts.trend = new Chart(document.getElementById('chartTrend'), {
    type: 'line',
    data: { labels: months, datasets: [
      { label: 'Total AMU Records', data: [82,95,88,110,98,105,115,92,108,120,112,125], borderColor: '#6366f1', backgroundColor: 'rgba(99,102,241,0.1)', fill: true, tension: 0.4 },
      { label: 'Compliant', data: [78,90,82,102,93,100,110,88,103,115,108,118], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.1)', fill: true, tension: 0.4 }
    ]},
    options: { ...chartDefaults }
  });

  charts.drugClass = new Chart(document.getElementById('chartDrugClass'), {
    type: 'doughnut',
    data: { labels: ['Tetracycline','Penicillin','Fluoroquinolone','Aminoglycoside','Sulfonamide','Other'], datasets: [{ data: [32,24,15,12,9,8], backgroundColor: CHART_COLORS }] },
    options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#94a3b8', padding: 12, font: { family: 'Inter', size: 11 } } } } }
  });
}

function initAnalyticsCharts() {
  if (charts.species) return;

  charts.species = new Chart(document.getElementById('chartSpecies'), {
    type: 'bar',
    data: { labels: ['Cattle','Buffalo','Poultry','Goat','Swine'], datasets: [{ label: 'AMU Records', data: [420,310,280,150,87], backgroundColor: CHART_COLORS.slice(0, 5) }] },
    options: { ...chartDefaults, plugins: { legend: { display: false } } }
  });

  charts.compliance = new Chart(document.getElementById('chartCompliance'), {
    type: 'line',
    data: { labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'], datasets: [{ label: 'Compliance %', data: [92,94,91,95,93,96,94,97,95,96,94,95], borderColor: '#10b981', backgroundColor: 'rgba(16,185,129,0.15)', fill: true, tension: 0.3 }] },
    options: { ...chartDefaults, scales: { ...chartDefaults.scales, y: { ...chartDefaults.scales.y, min: 80, max: 100 } } }
  });

  charts.topDrugs = new Chart(document.getElementById('chartTopDrugs'), {
    type: 'bar',
    data: { labels: DRUGS.slice(0, 8).map(d => d.name), datasets: [{ label: 'Usage Count', data: [186,142,98,87,76,65,52,41], backgroundColor: 'rgba(99,102,241,0.6)', borderColor: '#6366f1', borderWidth: 1 }] },
    options: { ...chartDefaults, indexAxis: 'y', plugins: { legend: { display: false } } }
  });

  charts.region = new Chart(document.getElementById('chartRegion'), {
    type: 'bar',
    data: { labels: ['Maharashtra','Karnataka','Gujarat','UP','Rajasthan','Tamil Nadu','Punjab','Haryana'], datasets: [
      { label: 'Therapeutic', data: [180,145,120,160,90,110,130,95], backgroundColor: 'rgba(99,102,241,0.7)' },
      { label: 'Prophylactic', data: [40,35,30,50,25,28,45,30], backgroundColor: 'rgba(245,158,11,0.7)' }
    ]},
    options: { ...chartDefaults, scales: { ...chartDefaults.scales, x: { ...chartDefaults.scales.x, stacked: true }, y: { ...chartDefaults.scales.y, stacked: true } } }
  });

  // AI Insights
  document.getElementById('aiInsights').innerHTML = `
    <div style="display:grid;gap:12px;">
      <div style="padding:14px;background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.2);border-radius:8px;">
        <strong style="color:var(--danger);">⚠️ AMR Risk Alert</strong>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;">Fluoroquinolone usage in poultry has increased 23% this quarter. Consider restricting prophylactic use to reduce resistance risk.</p>
      </div>
      <div style="padding:14px;background:rgba(245,158,11,0.1);border:1px solid rgba(245,158,11,0.2);border-radius:8px;">
        <strong style="color:var(--warning);">📊 Overuse Pattern</strong>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;">Green Valley Farm's tetracycline usage is 40% above regional average. Recommend veterinary consultation for alternative treatments.</p>
      </div>
      <div style="padding:14px;background:rgba(16,185,129,0.1);border:1px solid rgba(16,185,129,0.2);border-radius:8px;">
        <strong style="color:var(--success);">✅ Positive Trend</strong>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;">Overall CIA drug usage decreased by 15% compared to last quarter. Stewardship programs are showing results.</p>
      </div>
      <div style="padding:14px;background:rgba(59,130,246,0.1);border:1px solid rgba(59,130,246,0.2);border-radius:8px;">
        <strong style="color:var(--info);">🤖 ML Prediction</strong>
        <p style="font-size:0.82rem;color:var(--text-secondary);margin-top:4px;">Based on current trends, predicted AMR risk score for cattle in Maharashtra is 6.2/10. Early intervention recommended.</p>
      </div>
    </div>`;
}

// ===== ACTIONS =====
function addAMURecord() {
  const newId = 'AMU-' + (2461 + AMU_RECORDS.length);
  AMU_RECORDS.unshift({
    id: newId, date: new Date().toISOString().slice(0, 10),
    animal: document.getElementById('amuAnimal').value,
    species: document.getElementById('amuSpecies').value,
    drug: document.getElementById('amuDrug').value,
    dosage: document.getElementById('amuDosage').value + ' mg/kg',
    duration: document.getElementById('amuDuration').value + ' days',
    purpose: document.getElementById('amuPurpose').value, status: 'Active'
  });
  addBlockchainEntry('AMU Record', newId + ' created for ' + document.getElementById('amuAnimal').value);
  renderAMUTable(); renderDashboard();
  closeModal('amuModal');
  showToast('success', 'AMU Record ' + newId + ' created successfully');
}

function addPrescription() {
  const newId = 'RX-' + (1090 + PRESCRIPTIONS.length);
  PRESCRIPTIONS.unshift({
    id: newId, date: new Date().toISOString().slice(0, 10),
    vet: document.getElementById('rxVet').value,
    farm: document.getElementById('rxFarm').value,
    drug: document.getElementById('rxDrug').value,
    species: document.getElementById('rxSpecies').value,
    count: document.getElementById('rxCount').value,
    expiry: document.getElementById('rxExpiry').value || '2026-05-22',
    status: 'Active'
  });
  addBlockchainEntry('Prescription', newId + ' issued by ' + document.getElementById('rxVet').value);
  renderPrescriptions();
  closeModal('rxModal');
  showToast('success', 'Prescription ' + newId + ' issued successfully');
}

function addBlockchainEntry(type, detail) {
  const prev = BLOCKCHAIN[0].hash;
  const hash = Math.random().toString(16).slice(2, 10);
  BLOCKCHAIN.unshift({ block: BLOCKCHAIN[0].block + 1, hash, prev, time: 'Just now', type, detail });
  document.getElementById('bcBlocks').textContent = BLOCKCHAIN[0].block;
  document.getElementById('bcVerified').textContent = BLOCKCHAIN[0].block;
  document.getElementById('bcLast').textContent = 'Just now';
  renderBlockchain();
}

function viewRecord(id) { showToast('info', 'Viewing record ' + id); }

function exportReport() {
  let csv = 'ID,Date,Animal,Species,Drug,Dosage,Duration,Purpose,Status\n';
  AMU_RECORDS.forEach(r => { csv += `${r.id},${r.date},${r.animal},${r.species},${r.drug},${r.dosage},${r.duration},${r.purpose},${r.status}\n`; });
  const blob = new Blob([csv], { type: 'text/csv' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = 'amu_report_' + new Date().toISOString().slice(0, 10) + '.csv';
  a.click();
  showToast('success', 'Report exported as CSV');
}

// ===== MODALS =====
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }

// ===== TOASTS =====
function showToast(type, message) {
  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.innerHTML = `<span>${icons[type]}</span><p>${message}</p>`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.remove(), 300); }, 3500);
}
