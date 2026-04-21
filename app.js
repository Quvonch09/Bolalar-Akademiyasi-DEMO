
// State & Mock Data
const state = {
    currentRole: 'student',
    currentView: 'dashboard',
    user: { id: 1, name: "Ozodbek Mahramov", coins: 450, avatar: "OM", role: "O'quvchi" },
    
    // Global Data
    stats: {
        totalRevenue: 125000000,
        monthlyGrowth: 15,
        globalAttendance: 96,
        totalStudents: 154,
        totalTeachers: 12
    },
    
    students: [
        { id: 1, name: "Shahlo Davlatova", coins: 640, score: 5.0, group: "3D-2", phone: "+998 99 888 77 66", attendance: 98, balance: 1200000 },
        { id: 2, name: "Alibek Jumaev", coins: 512, score: 4.9, group: "Robot-1", phone: "+998 93 444 55 66", attendance: 94, balance: 0 },
        { id: 3, name: "Ozodbek Mahramov", coins: 450, score: 4.8, group: "Robot-1", phone: "+998 90 123 45 67", attendance: 92, balance: 650000 },
        { id: 4, name: "Doston Akromov", coins: 420, score: 4.7, group: "3D-2", phone: "+998 90 111 22 33", attendance: 88, balance: 0 },
        { id: 5, name: "Zuhra Karimova", coins: 410, score: 4.6, group: "English-1", phone: "+998 91 555 66 77", attendance: 100, balance: 0 }
    ],
    
    teachers: [
        { id: 101, name: "Asadbek Toshpulatov", subject: "Robototexnika", groups: 4, performance: 9.8, avatar: "AT", salary: 5000000 },
        { id: 102, name: "Komilova Shaxnoza", subject: "3D Modellashtirish", groups: 3, performance: 9.5, avatar: "SK", salary: 4500000 },
        { id: 103, name: "Murodov Rustam", subject: "Ingliz tili", groups: 5, performance: 9.2, avatar: "RM", salary: 4000000 }
    ],

    grades: [
        { subject: "Robototexnika 2.0", teacher: "Asadbek Toshpulatov", value: 5, date: "2026-04-01", coins: 50 },
        { subject: "3D Modellashtirish", teacher: "Komilova Shaxnoza", value: 4.5, date: "2026-03-28", coins: 45 },
        { subject: "Ingliz tili (Starter)", teacher: "Murodov Rustam", value: 5, date: "2026-03-25", coins: 50 },
        { subject: "Logika va Matematika", teacher: "Sattorov Azamat", value: 4, date: "2026-03-20", coins: 40 }
    ],

    schedule: [
        { day: 'Dushanba', lessons: [{ time: '15:30', name: 'Robototexnika', room: '301' }] },
        { day: 'Seshanba', lessons: [{ time: '16:00', name: 'Matematika', room: '204' }] },
        { day: 'Chorshanba', lessons: [{ time: '15:30', name: 'Robototexnika', room: '301' }] },
        { day: 'Payshanba', lessons: [{ time: '16:00', name: 'Ingliz tili', room: '102' }] },
        { day: 'Juma', lessons: [{ time: '15:30', name: 'Proyekt ishi', room: 'Lab' }] }
    ],

    payments: [
        { date: '2026-03-10', purpose: 'Mart oyi - Robototexnika', amount: '650,000 UZS', method: 'Click', status: 'To\'langan' },
        { date: '2026-02-12', purpose: 'Fevral oyi - Robototexnika', amount: '650,000 UZS', method: 'Payme', status: 'To\'langan' }
    ],

    messages: [
        { id: 1, sender: 'Asadbek Toshpulatov', text: 'Salom Ozodbek. Vazifani yubordingizmi?', type: 'received', time: '10:15', role: 'teacher' },
        { id: 2, sender: 'Ozodbek Mahramov', text: 'Ha ustoz, hozir yubordim.', type: 'sent', time: '10:20', role: 'student' },
        { id: 3, sender: 'Admin', text: 'Eslatma: Shanba kuni barcha kurslar uchun musobaqa bo\'ladi.', type: 'received', time: '09:00', role: 'admin' }
    ],

    lessons: [
        { title: 'Arduino asoslari - Kirish', teacher: 'Asadbek T.', duration: '15:20', image: '🤖', category: 'Robototexnika' },
        { title: '3D Printerda ishlash', teacher: 'Komilova Sh.', duration: '12:45', image: '🖨️', category: '3D Modellashtirish' },
        { title: 'Logika va Mantiq #4', teacher: 'Sattorov A.', duration: '18:10', image: '🧠', category: 'Logika' }
    ],

    auction: [
        { name: "Samsung Galaxy Tab S9", price: 5000, img: "📱", stock: 1 },
        { name: "Logitech G502 Mouse", price: 1200, img: "🖱️", stock: 5 },
        { name: "Sony WH-1000XM5", price: 4000, img: "🎧", stock: 2 }
    ],

    attendanceData: [
        { group: "Robot-1", total: 12, present: 10, late: 1, absent: 1 },
        { group: "3D-2", total: 15, present: 15, late: 0, absent: 0 },
        { group: "English-1", total: 10, present: 8, late: 1, absent: 1 }
    ],
    
    financeTransactions: [
        { id: 101, type: 'income', category: 'To\'lov', amount: 650000, date: '2024-04-12', status: 'completed', user: 'Ozodbek Mahramov' },
        { id: 102, type: 'income', category: 'To\'lov', amount: 650000, date: '2024-04-11', status: 'completed', user: 'Shahlo Davlatova' },
        { id: 103, type: 'expense', category: 'Oylik', amount: 5000000, date: '2024-04-10', status: 'completed', user: 'Asadbek Toshpulatov' },
        { id: 104, type: 'expense', category: 'Kantselyariya', amount: 1200000, date: '2024-04-09', status: 'completed', user: 'Admin' },
    ]
};

// --- NAVIGATION CONFIGS ---
const roleNavs = {
    student: [
        { id: 'dashboard', icon: 'layout-dashboard', text: 'Dashboard' },
        { id: 'grades', icon: 'graduation-cap', text: 'Baholar' },
        { id: 'schedule', icon: 'calendar', text: 'Dars Reja' },
        { id: 'online', icon: 'video', text: 'Onlayn Darslar' },
        { id: 'communication', icon: 'message-square', text: 'Muloqot', badge: 2 },
        { id: 'rating', icon: 'trophy', text: 'Reyting' },
        { id: 'payments', icon: 'credit-card', text: 'To\'lovlar' },
        { id: 'auction', icon: 'shopping-bag', text: 'Auction' }
    ],
    teacher: [
        { id: 'dashboard', icon: 'layout-dashboard', text: 'Dashboard' },
        { id: 'statistics', icon: 'bar-chart-2', text: 'Statistika' },
        { id: 'grades', icon: 'graduation-cap', text: 'Baholar' },
        { id: 'schedule', icon: 'calendar', text: 'Dars Reja' },
        { id: 'attendance', icon: 'calendar-check', text: 'Davomat' },
        { id: 'communication', icon: 'message-square', text: 'Muloqot', badge: 5 },
        { id: 'rating', icon: 'award', text: 'Reyting' }
    ],
    admin: [
        { id: 'dashboard', icon: 'layout-dashboard', text: 'Dashboard' },
        { id: 'statistics', icon: 'bar-chart-2', text: 'Statistika' },
        { id: 'finance', icon: 'wallet', text: 'Moliya' },
        { id: 'users', icon: 'users', text: 'Foydalanuvchilar' },
        { id: 'attendance', icon: 'calendar-check', text: 'Davomat' },
        { id: 'rating', icon: 'trophy', text: 'Reyting' },
        { id: 'communication', icon: 'megaphone', text: 'Muloqot' }
    ]
};

// --- CORE LOGIC ---
function init() {
    renderSidebar();
    updateUserProfile();
    navigateTo('dashboard');
    initTheme();
}

function renderSidebar() {
    const nav = document.getElementById('main-nav');
    const items = roleNavs[state.currentRole];
    nav.innerHTML = items.map(item => `
        <a href="#" class="nav-item ${state.currentView === item.id ? 'active' : ''}" 
           onclick="navigateTo('${item.id}', event)">
            <i data-lucide="${item.icon}"></i>
            <span>${item.text}</span>
            ${item.badge ? `<span class="badge">${item.badge}</span>` : ''}
        </a>
    `).join('');
    lucide.createIcons();
}

function navigateTo(viewId, event) {
    if (event) event.preventDefault();
    state.currentView = viewId;
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    const activeNav = document.querySelector(`.nav-item[onclick*="'${viewId}'"]`);
    if (activeNav) activeNav.classList.add('active');
    const navText = roleNavs[state.currentRole].find(n => n.id === viewId)?.text || 'Dashboard';
    document.getElementById('page-title').innerText = navText;
    renderContent();
}

function renderContent() {
    const container = document.getElementById('view-content');
    const { currentRole, currentView } = state;
    
    // Check for fixed/special renderers
    const rendererName = `${currentRole}_${currentView}`;
    if (typeof window[rendererName] === 'function') {
        window[rendererName](container);
    } else {
        // Fallback to generic shared renderers (Baholar, Schedule, etc.)
        switch(currentView) {
            case 'grades': renderGrades(container); break;
            case 'schedule': renderSchedule(container); break;
            case 'payments': renderPayments(container); break;
            case 'users': renderUsers(container, 'students'); break;
            default:
                container.innerHTML = `<div class="card"><h3>Tez kunda...</h3><p>${currentRole} - ${currentView} sahifasi ishlab chiqilmoqda.</p></div>`;
        }
    }
    lucide.createIcons();
}

function updateUserProfile() {
    const roleMapping = {
        student: { name: "Ozodbek Mahramov", r: "O'quvchi", avatar: "OM" },
        teacher: { name: "Asadbek Toshpulatov", r: "O'qituvchi", avatar: "AT" },
        admin: { name: "Akademiya Admin", r: "Administrator", avatar: "AD" }
    };
    const profile = roleMapping[state.currentRole];
    document.getElementById('sidebar-name').innerText = profile.name;
    document.getElementById('sidebar-role').innerText = profile.r;
    document.getElementById('sidebar-avatar').innerText = profile.avatar;
    document.getElementById('user-coins').innerText = state.user.coins;
    document.getElementById('header-coins').style.display = state.currentRole === 'student' ? 'flex' : 'none';
}

window.switchRole = function(role) {
    state.currentRole = role;
    state.currentView = 'dashboard';
    renderSidebar();
    updateUserProfile();
    navigateTo('dashboard');
};

// --- SHARED RENDERERS (Restored Original Pages) ---

function renderGrades(container) {
    container.innerHTML = `
        ${state.currentRole === 'teacher' ? `
            <div class="card">
                <h3>Baho qo'shish</h3>
                <div style="display: flex; gap: 12px; margin-top: 16px;">
                    <select id="grade-student" style="flex: 1; padding: 10px; border-radius: 8px; border: 1px solid var(--border);">
                        ${state.students.map(s => `<option value="${s.id}">${s.name}</option>`).join('')}
                    </select>
                    <input type="number" id="grade-val" placeholder="Baho" style="width: 80px; padding: 10px; border-radius: 8px; border: 1px solid var(--border);">
                    <button class="btn btn-primary" onclick="alert('Baho saqlandi!')">Saqlash</button>
                </div>
            </div>
        ` : ''}
        <div class="card">
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Fan</th><th>O'qituvchi</th><th>Oxirgi Baho</th><th>Sana</th><th>Olingan Koin</th></tr></thead>
                    <tbody>
                        ${state.grades.map(g => `
                            <tr>
                                <td><strong>${g.subject}</strong></td>
                                <td>${g.teacher}</td>
                                <td><span class="status-pill present">${g.value} / 5</span></td>
                                <td>${g.date}</td>
                                <td style="color: var(--primary); font-weight: 700;">+${g.coins} <i data-lucide="coins" style="width: 14px;"></i></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderSchedule(container) {
    container.innerHTML = `
        <div class="card">
            <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 16px;">
                ${state.schedule.map(s => `
                    <div>
                        <h4 style="margin-bottom: 16px; color: var(--text-muted);">${s.day}</h4>
                        ${s.lessons.map(l => `
                            <div style="padding: 12px; background: var(--primary-light); border-radius: 12px; margin-bottom: 12px; border: 1px solid var(--primary);">
                                <strong style="display: block; font-size: 0.9rem;">${l.name}</strong>
                                <small style="color: var(--primary-dark); font-weight: 500;">${l.time} • ${l.room}-xona</small>
                            </div>
                        `).join('')}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderPayments(container) {
    container.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card green"><div class="stat-icon green"><i data-lucide="wallet"></i></div><div class="stat-details"><h3>Hisob</h3><p class="stat-value">650,000 UZS</p></div></div>
            <div class="stat-card orange"><div class="stat-icon orange"><i data-lucide="calendar"></i></div><div class="stat-details"><h3>Keyingi to'lov</h3><p class="stat-value">15-Aprel</p></div></div>
        </div>
        <div class="card">
            <h3>To'lov Tarixi</h3>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Sana</th><th>Maqsadi</th><th>Summa</th><th>Usul</th><th>Check</th></tr></thead>
                    <tbody>
                        ${state.payments.map(p => `
                            <tr>
                                <td>${p.date}</td>
                                <td>${p.purpose}</td>
                                <td><strong>${p.amount}</strong></td>
                                <td>${p.method}</td>
                                <td><i data-lucide="file-text" style="color: var(--primary); cursor: pointer;"></i></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

function renderUsers(container, type) {
    container.innerHTML = `
        <div class="tabs-container">
            <button class="tab-button ${type==='students'?'active':''}" onclick="renderUsers(document.getElementById('view-content'), 'students')">O'quvchilar</button>
            <button class="tab-button ${type==='teachers'?'active':''}" onclick="renderUsers(document.getElementById('view-content'), 'teachers')">O'qituvchilar</button>
        </div>
        <div class="card">
            <div class="table-wrap">
                ${type === 'students' ? `
                    <table>
                        <thead><tr><th>ID</th><th>Ism</th><th>Guruh</th><th>Telefon</th><th>Qarz</th><th>Amallar</th></tr></thead>
                        <tbody>
                            ${state.students.map(s => `
                                <tr><td>#100${s.id}</td><td><strong>${s.name}</strong></td><td>${s.group}</td><td>${s.phone}</td><td style="color: red;">${s.balance.toLocaleString()} UZS</td><td><button class="btn-icon"><i data-lucide="edit-3"></i></button></td></tr>
                            `).join('')}
                        </tbody>
                    </table>
                ` : `
                    <table>
                        <thead><tr><th>ID</th><th>Ism</th><th>Soha</th><th>Guruhlar</th><th>Oylik</th><th>Amallar</th></tr></thead>
                        <tbody>
                            ${state.teachers.map(t => `
                                <tr><td>#200${t.id}</td><td><strong>${t.name}</strong></td><td>${t.subject}</td><td>${t.groups} ta</td><td><strong>${t.salary.toLocaleString()} UZS</strong></td><td><button class="btn-icon"><i data-lucide="edit-3"></i></button></td></tr>
                            `).join('')}
                        </tbody>
                    </table>
                `}
            </div>
        </div>
    `;
    lucide.createIcons();
}

// --- FIXED RENDERERS (Your required improvements) ---

window.student_dashboard = (cont) => {
    cont.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card purple"><div class="stat-icon purple"><i data-lucide="award"></i></div><div class="stat-details"><h3>O'rtacha Baho</h3><p class="stat-value">4.8</p></div></div>
            <div class="stat-card green"><div class="stat-icon green"><i data-lucide="check-circle"></i></div><div class="stat-details"><h3>Davomat</h3><p class="stat-value">92%</p></div></div>
            <div class="stat-card orange"><div class="stat-icon orange"><i data-lucide="trophy"></i></div><div class="stat-details"><h3>Reyting</h3><p class="stat-value">#3</p></div></div>
        </div>
        <div class="dashboard-grid">
            <div class="card next-lesson">
                <h3>Keyingi Dars</h3>
                <div class="lesson-info">
                    <div class="lesson-main"><h4>Robototexnika Foundation</h4><p>Bugun, 15:30 - Xona 301</p></div>
                    <div class="teacher-tag"><div class="s-avatar">AT</div><span>Asadbek Toshpulatov</span></div>
                </div>
                <button class="btn btn-primary" style="background: white; color: var(--primary-dark)">Darsga kirish</button>
            </div>
            <div class="card">
                <h3>Vazifalar</h3>
                <div style="margin-top: 20px; display: flex; flex-direction: column; gap: 12px;">
                    <div style="display: flex; gap: 10px; align-items: center;"><i data-lucide="circle" style="width: 16px; color: var(--primary)"></i> <span>Arduino LED blink vazifasi</span></div>
                    <div style="display: flex; gap: 10px; align-items: center;"><i data-lucide="circle" style="width: 16px; color: var(--text-muted)"></i> <span style="color: var(--text-muted)">3D Model: Mashina g'ildiragi</span></div>
                </div>
            </div>
        </div>
    `;
};

window.student_online = (cont) => {
    cont.innerHTML = `
        <div class="online-grid">
            ${state.lessons.map(l => `
                <div class="lesson-card">
                    <div class="lesson-thumb">
                        <span style="font-size: 3rem">${l.image}</span>
                        <div class="lesson-tag">${l.category}</div>
                        <div class="play-overlay"><i data-lucide="play" fill="white"></i></div>
                    </div>
                    <div class="lesson-body">
                        <h4>${l.title}</h4>
                        <div class="lesson-meta"><span>${l.teacher}</span> <span>${l.duration}</span></div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
};

window.student_communication = (cont) => renderChat(cont, "Ustoz - Asadbek T.");
window.student_rating = (cont) => renderRating(cont, "O'quvchilar Reytingi");
window.student_auction = (cont) => {
    cont.innerHTML = `
        <div class="auction-banner">
            <h2>Haftalik Auction</h2>
            <p>To'plagan coinlaringizga haqiqiy sovg'alar oling!</p>
            <div class="auction-timer"><i data-lucide="clock"></i> <span>04 kun : 12:45:02</span></div>
        </div>
        <div class="auction-grid">
            ${state.auction.map(item => `
                <div class="auction-card">
                    <div class="auction-head">${item.img}</div>
                    <div class="auction-body">
                        <h4>${item.name}</h4>
                        <div class="price-box"><i data-lucide="coins"></i> <span>${item.price}</span></div>
                        <button class="btn btn-primary btn-bid">Savdoda qatnashish</button>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
};

window.teacher_dashboard = (cont) => {
    cont.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card purple"><div class="stat-icon purple"><i data-lucide="users"></i></div><div class="stat-details"><h3>Guruhlar</h3><p class="stat-value">4 ta</p></div></div>
            <div class="stat-card green"><div class="stat-icon green"><i data-lucide="check-circle"></i></div><div class="stat-details"><h3>O'rtacha KPI</h3><p class="stat-value">9.8</p></div></div>
            <div class="stat-card orange"><div class="stat-icon orange"><i data-lucide="message-square"></i></div><div class="stat-details"><h3>Xabarlar</h3><p class="stat-value">12 ta</p></div></div>
        </div>
        <div class="card">
            <h3>Bugungi Dars Jadvali</h3>
            <div class="table-wrap" style="margin-top: 20px;">
                <table>
                    <thead><tr><th>Vaqt</th><th>Guruh</th><th>Mavzu</th><th>Xona</th><th>Amallar</th></tr></thead>
                    <tbody>
                        <tr><td>15:30</td><td>Robot-1</td><td>Servo motorlar boshqaruvi</td><td>301</td><td><button class="btn btn-primary btn-sm">Davomat</button></td></tr>
                        <tr><td>17:00</td><td>Robot-3</td><td>Datchiklar bilan ishlash</td><td>Lab 1</td><td><button class="btn btn-primary btn-sm">Davomat</button></td></tr>
                    </tbody>
                </table>
            </div>
        </div>
    `;
};

window.teacher_attendance = (cont) => {
    cont.innerHTML = `
        <div class="tabs-container">
            <button class="tab-button active">Robot-1 (15:30)</button>
            <button class="tab-button">Robot-3 (17:00)</button>
        </div>
        <div class="card">
            <div style="display: flex; justify-content: space-between; margin-bottom: 24px;">
                <h3>Robot-1 Davomat | 14-Aprel</h3>
                <button class="btn btn-primary">Hammani belgilash</button>
            </div>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>O'quvchi</th><th>Keldi</th><th>Kechikdi</th><th>Kelmadi</th></tr></thead>
                    <tbody>
                        ${state.students.filter(s => s.group === 'Robot-1').map(s => `
                            <tr>
                                <td><strong>${s.name}</strong></td>
                                <td><input type="radio" name="att-${s.id}" checked></td>
                                <td><input type="radio" name="att-${s.id}"></td>
                                <td><input type="radio" name="att-${s.id}"></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
            <button class="btn btn-primary" style="margin-top: 24px;">Saqlash</button>
        </div>
    `;
};

window.teacher_communication = (cont) => renderChat(cont, "O'quvchi - Alibek J.");
window.teacher_rating = (cont) => renderRating(cont, "Mening O'quvchilarim Reytingi");

window.admin_dashboard = (cont) => {
    cont.innerHTML = `
        <div class="stats-grid">
            <div class="stat-card green"><div class="stat-icon green"><i data-lucide="wallet"></i></div><div class="stat-details"><h3>Kirim (Mart)</h3><p class="stat-value">125.0M</p></div></div>
            <div class="stat-card purple"><div class="stat-icon purple"><i data-lucide="users"></i></div><div class="stat-details"><h3>O'quvchilar</h3><p class="stat-value">154 ta</p></div></div>
            <div class="stat-card orange"><div class="stat-icon orange"><i data-lucide="trending-up"></i></div><div class="stat-details"><h3>O'sish</h3><p class="stat-value">+15%</p></div></div>
        </div>
        <div class="dashboard-grid" style="grid-template-columns: 1fr 1fr;">
            <div class="card">
                <h3>Oylik Kirim Grafigi</h3>
                <div style="height: 200px; display: flex; align-items: flex-end; gap: 12px; padding: 20px 0;">
                    ${[30, 45, 60, 40, 75, 90].map(h => `<div style="flex: 1; height: ${h}%; background: linear-gradient(to top, var(--primary), var(--secondary)); border-radius: 4px;"></div>`).join('')}
                </div>
                <div style="display: flex; justify-content: space-between; color: var(--text-muted); font-size: 0.8rem;">
                    <span>Okt</span><span>Noy</span><span>Dek</span><span>Yan</span><span>Fev</span><span>Mar</span>
                </div>
            </div>
            <div class="card">
                <h3>Yangi Talabalar</h3>
                <div style="margin-top: 20px; display: flex; flex-direction: column; gap: 16px;">
                    ${state.students.slice(0, 3).map(s => `
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div style="display: flex; gap: 10px; align-items: center;"><div class="avatar" style="width: 32px; height: 32px; font-size: 0.7rem;">${s.name.split(' ').map(n=>n[0]).join('')}</div><div><strong>${s.name}</strong><br><small>${s.group}</small></div></div>
                            <span class="status-pill present" style="font-size: 0.6rem;">To'langan</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
};

window.admin_finance = (cont) => {
    cont.innerHTML = `
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 24px;">
                <h3>Tranzaksiyalar Tarixi</h3>
                <div style="display: flex; gap: 10px;">
                    <button class="btn btn-primary" style="background: #22c55e;">+ Kirim</button>
                    <button class="btn btn-primary" style="background: #ef4444;">- Chiqim</button>
                </div>
            </div>
            <div class="table-wrap">
                <table>
                    <thead><tr><th>Sana</th><th>O'quvchi</th><th>Maqsadi</th><th>Summa</th><th>Tur</th></tr></thead>
                    <tbody>
                        ${state.financeTransactions.map(t => `
                            <tr>
                                <td>${t.date}</td>
                                <td>${t.user}</td>
                                <td>${t.category}</td>
                                <td style="color: ${t.type==='expense'?'#ef4444':'#22c55e'}; font-weight: 700;">${t.type==='expense'?'-':''}${t.amount.toLocaleString()} UZS</td>
                                <td><span class="status-pill ${t.type==='income'?'present':'absent'}">${t.type}</span></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
};

window.admin_attendance = (cont) => {
    cont.innerHTML = `
        <div class="card">
            <h3>Umumiy Davomat Analitikasi</h3>
            <div class="table-wrap" style="margin-top: 24px;">
                <table>
                    <thead><tr><th>Guruh</th><th>O'quvchilar</th><th>Bugun Keldi</th><th>Kelmadi</th><th>Foiz</th></tr></thead>
                    <tbody>
                        ${state.attendanceData.map(d => `
                            <tr>
                                <td><strong>${d.group}</strong></td>
                                <td>${d.total}</td>
                                <td style="color: #22c55e; font-weight: 700;">${d.present}</td>
                                <td style="color: #ef4444; font-weight: 700;">${d.absent}</td>
                                <td>
                                    <div style="display: flex; align-items: center; gap: 10px;">
                                        <div style="flex: 1; height: 8px; background: #f1f5f9; border-radius: 10px; overflow: hidden;"><div style="width: ${(d.present/d.total*100)}%; height: 100%; background: var(--primary);"></div></div>
                                        <span>${Math.round(d.present/d.total*100)}%</span>
                                    </div>
                                </td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
};

// --- STATISTICS SECTION (RE-IMPLEMENTED ROBUSTLY) ---

window.admin_statistics = (cont) => {
    if (!state.statsSubView) state.statsSubView = 'general';
    
    // Clear sub-content first to avoid ID conflicts
    cont.innerHTML = `
        <div class="stats-container">
            <div class="stats-tabs">
                <div class="stats-tab ${state.statsSubView === 'general' ? 'active' : ''}" onclick="window.switchStatsView('general')">Umumiy</div>
                <div class="stats-tab ${state.statsSubView === 'students' ? 'active' : ''}" onclick="window.switchStatsView('students')">O'quvchilar</div>
                <div class="stats-tab ${state.statsSubView === 'finance' ? 'active' : ''}" onclick="window.switchStatsView('finance')">Moliya</div>
                <div class="stats-tab ${state.statsSubView === 'groups' ? 'active' : ''}" onclick="window.switchStatsView('groups')">Guruhlar</div>
            </div>
            <div id="stats-render-target"></div>
        </div>
    `;

    const target = document.getElementById('stats-render-target');
    switch(state.statsSubView) {
        case 'students': renderStudentsView(target); break;
        case 'finance': renderFinanceView(target); break;
        case 'groups': renderGroupsView(target); break;
        default: renderGeneralView(target);
    }
    lucide.createIcons();
};

window.switchStatsView = function(view) {
    state.statsSubView = view;
    renderContent();
};

function renderGeneralView(cont) {
    cont.innerHTML = `
        <div class="stats-hero-grid">
            <div class="stat-card green"><div class="stat-icon green"><i data-lucide="users"></i></div><div class="stat-details"><h3>Jami O'quvchilar</h3><p class="stat-value">1,402</p><small style="color: var(--primary)">+12%</small></div></div>
            <div class="stat-card purple"><div class="stat-icon purple"><i data-lucide="award"></i></div><div class="stat-details"><h3>O'qituvchilar</h3><p class="stat-value">127</p><small style="color: var(--secondary)">98% KPI</small></div></div>
            <div class="stat-card orange"><div class="stat-icon orange"><i data-lucide="layout"></i></div><div class="stat-details"><h3>Guruhlar</h3><p class="stat-value">45 ta</p><small style="color: var(--accent)">Aktiv</small></div></div>
        </div>
        <div class="metrics-row" style="margin-top:24px">
            <div class="chart-card"><h3>Ro'yxatdan o'tish dinamikasi</h3><div class="chart-container"><canvas id="genGrowthChart"></canvas></div></div>
            <div class="chart-card"><h3>Yo'nalishlar kesimida</h3><div class="chart-container"><canvas id="genSubjectChart"></canvas></div></div>
        </div>
    `;
    setTimeout(() => {
        try {
            new Chart(document.getElementById('genGrowthChart'), {
                type: 'line',
                data: { labels: ['Yan', 'Fev', 'Mar', 'Apr', 'May', 'Iyun'], datasets: [{ label: 'O\'quvchilar', data: [800, 950, 1100, 1250, 1380, 1402], borderColor: '#22c55e', fill: true, backgroundColor: 'rgba(34,197,94,0.1)', tension: 0.4 }] },
                options: { responsive: true, maintainAspectRatio: false }
            });
            new Chart(document.getElementById('genSubjectChart'), {
                type: 'doughnut',
                data: { labels: ['Robot.', '3D', 'Ingliz', 'Math'], datasets: [{ data: [35, 25, 30, 10], backgroundColor: ['#22c55e', '#6366f1', '#f59e0b', '#ec4899'] }] },
                options: { responsive: true, maintainAspectRatio: false, cutout: '75%' }
            });
        } catch(e) { console.error(e); }
    }, 100);
}

function renderStudentsView(cont) {
    cont.innerHTML = `
        <div class="metrics-row">
            <div class="chart-card">
                <h3>O'quvchilar jinsi</h3>
                <div class="gender-box" style="margin: 20px 0;">
                    <div class="gender-item"><div class="gender-icon male"><i data-lucide="user"></i></div><div class="gender-details"><h4>O'g'il</h4><p>60%</p></div></div>
                    <div class="gender-item"><div class="gender-icon female"><i data-lucide="user"></i></div><div class="gender-details"><h4>Qiz</h4><p>40%</p></div></div>
                </div>
                <div class="chart-container" style="height: 180px;"><canvas id="stuAgeChart"></canvas></div>
            </div>
            <div class="chart-card"><h3>O'quvchilar harakati</h3><div class="chart-container"><canvas id="stuRetentChart"></canvas></div></div>
        </div>
    `;
    setTimeout(() => {
        try {
            new Chart(document.getElementById('stuAgeChart'), { type: 'bar', data: { labels: ['7-10', '11-14', '15-18'], datasets: [{ data: [45, 120, 80], backgroundColor: '#6366f1' }] }, options: { responsive: true, maintainAspectRatio: false } });
            new Chart(document.getElementById('stuRetentChart'), { type: 'line', data: { labels: ['Yan', 'Fev', 'Mar', 'Apr'], datasets: [{ label: 'Retention', data: [98, 95, 96, 97], borderColor: '#f59e0b', tension: 0.3 }] }, options: { responsive: true, maintainAspectRatio: false } });
        } catch(e) { console.error(e); }
    }, 100);
}

function renderFinanceView(cont) {
    cont.innerHTML = `
        <div class="stats-hero-grid">
            <div class="stat-card grad-card blue"><div class="stat-details"><h3>Umumiy Kirim</h3><p class="stat-value">1.4B UZS</p></div></div>
            <div class="stat-card grad-card green"><div class="stat-details"><h3>Mart Foyda</h3><p class="stat-value">92M UZS</p></div></div>
        </div>
        <div class="chart-card" style="margin-top:24px">
            <h3>Kirim va Chiqim (Mln UZS)</h3>
            <div class="chart-container"><canvas id="finFlowChart"></canvas></div>
        </div>
    `;
    setTimeout(() => {
        try {
            new Chart(document.getElementById('finFlowChart'), { type: 'bar', data: { labels: ['Okt', 'Noy', 'Dek', 'Yan', 'Fev', 'Mar'], datasets: [{ label: 'Kirim', data: [120, 140, 160, 150, 190, 220], backgroundColor: '#22c55e' },{ label: 'Chiqim', data: [70, 80, 95, 85, 100, 110], backgroundColor: '#ef4444' }] }, options: { responsive: true, maintainAspectRatio: false } });
        } catch(e) { console.error(e); }
    }, 100);
}

function renderGroupsView(cont) {
    cont.innerHTML = `
        <div class="metrics-row">
            <div class="chart-card"><h3>Guruhlar to'laligi</h3><div class="chart-container"><canvas id="grpSatChart"></canvas></div></div>
            <div class="chart-card"><h3>Guruhlar samaradorligi</h3><div class="chart-container"><canvas id="grpEffChart"></canvas></div></div>
        </div>
    `;
    setTimeout(() => {
        try {
            new Chart(document.getElementById('grpSatChart'), { type: 'polarArea', data: { labels: ['R-1', 'R-2', '3D-1', 'E-1'], datasets: [{ data: [90, 85, 100, 70], backgroundColor: ['#22c55e','#6366f1','#f59e0b','#ec4899'] }] }, options: { responsive: true, maintainAspectRatio: false } });
            new Chart(document.getElementById('grpEffChart'), { type: 'bar', data: { labels: ['R-1', 'R-2', '3D-1', 'E-1'], datasets: [{ label: 'KPI', data: [9.8, 9.2, 9.5, 8.8], backgroundColor: '#6366f1' }] }, options: { responsive: true, maintainAspectRatio: false } });
        } catch(e) { console.error(e); }
    }, 100);
}

window.teacher_statistics = window.admin_statistics;
window.admin_rating = (cont) => renderRating(cont, "Akademiya Umumiy Reytingi");
window.admin_communication = (cont) => renderChat(cont, "Global Hub - Announcements");

// --- REUSABLE COMPONENTS ---

function renderChat(container, activeName) {
    container.innerHTML = `
        <div class="improved-chat">
            <div class="chat-sidebar">
                <div class="chat-header-small"><h3>Chatlar</h3><button class="btn-icon"><i data-lucide="plus"></i></button></div>
                <div class="chat-search"><div class="chat-search-wrap"><i data-lucide="search"></i><input type="text" placeholder="Qidiruv..."></div></div>
                <div class="chat-list">
                    <div class="chat-item active"><div class="avatar">AT</div><div class="chat-info"><h4>${activeName}</h4><p>Vazifani yubordingizmi?</p></div><span class="badge">2</span></div>
                    <div class="chat-item"><div class="avatar">AD</div><div class="chat-info"><h4>Admin</h4><p>Yangi darslar qo'shildi.</p></div></div>
                </div>
            </div>
            <div class="chat-main">
                <div class="chat-top"><div style="display: flex; align-items: center; gap: 12px;"><div class="avatar">AT</div><div><h4 style="font-size: 1rem">${activeName}</h4><small style="color: var(--primary)">online</small></div></div> <div style="display: flex; gap: 10px;"><i data-lucide="phone"></i><i data-lucide="video"></i><i data-lucide="more-vertical"></i></div></div>
                <div class="chat-messages">
                    <div class="message received"><p>Salom! Bugun darsga vaqtida kela olasizmi?</p><div class="time">10:05 AM</div></div>
                    <div class="message sent"><p>Salom ustoz, ha albatta. 15:30 da boraman.</p><div class="time">10:12 AM</div></div>
                    <div class="message received"><p>Yaxshi, Robototexnika Foundation guruhida kutyapman. Vazifangizni olib kelishni unutmang.</p><div class="time">10:15 AM</div></div>
                </div>
                <div class="chat-footer">
                    <button class="btn-icon"><i data-lucide="paperclip"></i></button>
                    <div class="chat-input-wrap"><input type="text" placeholder="Xabar yozing..."><i data-lucide="smile"></i></div>
                    <button class="btn-send"><i data-lucide="send"></i></button>
                </div>
            </div>
        </div>
    `;
}

function renderRating(container, title) {
    container.innerHTML = `
        <div class="rating-top">
            <div class="rating-top-card second"><div class="avatar">AJ</div><h4>Alibek Jumaev</h4><div class="points">512 <i data-lucide="coins"></i></div><div class="status-pill late" style="font-size: 0.6rem; margin-top: 10px;">2-o'rin</div></div>
            <div class="rating-top-card first"><div class="crown"><i data-lucide="crown"></i></div><div class="avatar">SD</div><h4>Shahlo Davlatova</h4><div class="points">640 <i data-lucide="coins"></i></div><div class="status-pill present" style="font-size: 0.6rem; margin-top: 10px;">1-o'rin</div></div>
            <div class="rating-top-card third"><div class="avatar">OM</div><h4>Ozodbek Mahramov</h4><div class="points">450 <i data-lucide="coins"></i></div><div class="status-pill late" style="font-size: 0.6rem; margin-top: 10px;">3-o'rin</div></div>
        </div>
        <div class="card">
            <h3>${title}</h3>
            <div class="table-wrap" style="margin-top: 24px;">
                <table>
                    <thead><tr><th>#</th><th>O'quvchi</th><th>Guruh</th><th>Koinlar</th><th>Davomat</th></tr></thead>
                    <tbody>
                        ${state.students.map((s, i) => `<tr><td>${i+1}</td><td><div style="display: flex; align-items: center; gap: 10px;"><div class="avatar" style="width: 28px; height: 28px; font-size: 0.6rem;">${s.name.split(' ').map(n=>n[0]).join('')}</div><strong>${s.name}</strong></div></td><td>${s.group}</td><td style="color: var(--primary); font-weight: 800;">${s.coins}</td><td>${s.attendance}%</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>
    `;
}

// --- UTILS ---
function initTheme() {
    const toggle = document.getElementById('theme-toggle');
    toggle.addEventListener('click', () => {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
        toggle.innerHTML = isDark ? '<i data-lucide="moon"></i>' : '<i data-lucide="sun"></i>';
        lucide.createIcons();
    });
}

init();
