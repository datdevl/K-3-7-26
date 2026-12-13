/**
 * StudyNotes - Layout kiểu BKTin (header, sidebar, rightbar, footer)
 */

const NAV_TOP = [
    { id: "home", href: BASE_PATH + "index.html", icon: "fa-house", label: "Trang chủ" },
    { id: "documents", href: PAGE_PATH + "documents.html", icon: "fa-file-lines", label: "Tài liệu" },
    { id: "subjects", href: PAGE_PATH + "subjects.html", icon: "fa-book", label: "Môn học" },
    { id: "premium", href: PAGE_PATH + "documents.html?filter=premium", icon: "fa-crown", label: "Tài liệu VIP" },
    { id: "upload", href: PAGE_PATH + "upload.html", icon: "fa-cloud-arrow-up", label: "Đăng tải" },
    { id: "favorites", href: PAGE_PATH + "favorites.html", icon: "fa-bookmark", label: "Yêu thích" },
    { id: "notes", href: PAGE_PATH + "note.html", icon: "fa-pen-to-square", label: "Ghi chú" }
];

/**
 * Logo chính — dùng logo.png trên toàn site
 * @param {string} href
 * @param {"header"|"auth"|"admin"|"footer"} variant
 */
function renderBrandLink(href, variant) {
    const v = variant || "header";
    const logo = (typeof STUDYNOTES_CONFIG !== "undefined" && STUDYNOTES_CONFIG.LOGO) || "logo.png";
    const alt = (typeof STUDYNOTES_CONFIG !== "undefined" && STUDYNOTES_CONFIG.SITE_NAME) || "StudyNotes";
    const home = href || (BASE_PATH + "index.html");
    return `<a href="${home}" class="site-brand site-brand--${v}" aria-label="${alt}">
        <div class="d-flex align-items-center"><img src="${logo}" alt="${alt}" class="site-brand__img me-2" width="48" height="48"><span class="fw-bold fs-4 studynotes-gradient-text" style="font-family: 'Poppins', sans-serif; letter-spacing: 0.5px; margin-bottom: 0; line-height: 1;">StudyNotes</span></div>
    </a>`;
}

const NAV_SIDEBAR = [
    { id: "documents", href: PAGE_PATH + "documents.html", icon: "fa-file-lines", label: "Kho tài liệu" },
    { id: "subjects", href: PAGE_PATH + "subjects.html", icon: "fa-book", label: "Môn học" },
    { id: "premium", href: PAGE_PATH + "documents.html?filter=premium", icon: "fa-crown", label: "Tài liệu trả phí" },
    { id: "upload", href: PAGE_PATH + "upload.html", icon: "fa-upload", label: "Đóng góp TL" },
    { id: "favorites", href: PAGE_PATH + "favorites.html", icon: "fa-heart", label: "Yêu thích" },
    { id: "notes", href: PAGE_PATH + "note.html", icon: "fa-pen-to-square", label: "Ghi chú cá nhân" },
    { id: "profile", href: PAGE_PATH + "profile.html", icon: "fa-user", label: "Hồ sơ cá nhân" },
    { divider: true },
    { id: "leaderboard", href: PAGE_PATH + "leaderboard.html", icon: "fa-trophy", label: "Bảng xếp hạng" },
    { id: "wallet", href: PAGE_PATH + "profile.html#nap-xu", icon: "fa-coins", label: "Nạp xu" }
];

function renderHeader(activePage) {
    const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    const logged = user && user.id;

    let topLinks = "";
    for (let i = 0; i < NAV_TOP.length; i++) {
        const n = NAV_TOP[i];
        const active = n.id === activePage ? " active" : "";
        topLinks += `<li class="nav-item"><a class="nav-link nav-top-link${active}" href="${n.href}"><i class="fa-solid ${n.icon}"></i>${n.label}</a></li>`;
    }

    const userBlock = logged
        ? `<span class="coin-badge-header d-none d-md-inline-flex" id="header-xu-badge"><i class="fa-solid fa-coins"></i><span id="header-xu-val">${user.so_xu || 0}</span> Xu</span>
           <a href="${PAGE_PATH}favorites.html" class="header-icon-btn" title="Yêu thích"><i class="fa-solid fa-bookmark"></i></a>
           <a href="${PAGE_PATH}profile.html" title="Hồ sơ"><img src="${user.anh_dai_dien || STUDYNOTES_CONFIG.DEFAULT_AVATARS[0]}" class="user-avatar-sm" id="header-avatar" alt=""></a>`
        : `<a href="${PAGE_PATH}login.html" class="btn btn-primary btn-sm rounded-pill px-3">Đăng nhập</a>
           <a href="${PAGE_PATH}register.html" class="btn btn-outline-primary btn-sm rounded-pill px-3 ms-1">Đăng ký</a>`;

    return `
    <header class="app-header">
        <nav class="navbar navbar-expand-lg py-2">
            <div class="container-fluid px-3 px-lg-4">
                ${renderBrandLink(BASE_PATH + "index.html", "header")}
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#topNav"><span class="navbar-toggler-icon"></span></button>
                <div class="collapse navbar-collapse" id="topNav">
                    <ul class="navbar-nav mx-auto">${topLinks}</ul>
                    <div class="d-flex align-items-center gap-2">${userBlock}
                        <a href="${PAGE_PATH}admin.html" class="header-icon-btn d-none d-md-inline-flex" title="Admin"><i class="fa-solid fa-gear"></i></a>
                    </div>
                </div>
            </div>
        </nav>
    </header>`;
}

function renderSidebar(activePage) {
    let html = '<nav class="sidebar-panel">';
    for (let i = 0; i < NAV_SIDEBAR.length; i++) {
        const item = NAV_SIDEBAR[i];
        if (item.divider) {
            html += '<div class="sidebar-divider"></div>';
            continue;
        }
        const active = item.id === activePage ? " active" : "";
        html += `<a href="${item.href}" class="sidebar-link${active}" data-nav="${item.id}"><i class="fa-solid ${item.icon}"></i>${item.label}</a>`;
    }
    html += `<div class="sidebar-social">
        <a href="https://www.facebook.com/datdevl" target="_blank" rel="noopener" title="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
        <a href="#" title="Zalo"><i class="fa-solid fa-comment"></i></a>
        <a href="#" title="YouTube"><i class="fa-brands fa-youtube"></i></a>
    </div></nav>`;
    return html;
}

function renderRightbar() {
    return `
    <aside class="app-rightbar-inner">
        <div class="countdown-box">
            <div class="widget-title text-white mb-2" style="font-size:.85rem" id="exam-title">Đếm ngược kỳ thi</div>
            <div class="countdown-grid" id="exam-countdown">
                <div class="countdown-item"><span class="num" id="cd-days">0</span><span class="lbl">Ngày</span></div>
                <div class="countdown-item"><span class="num" id="cd-hours">00</span><span class="lbl">Giờ</span></div>
                <div class="countdown-item"><span class="num" id="cd-mins">00</span><span class="lbl">Phút</span></div>
                <div class="countdown-item"><span class="num" id="cd-secs">00</span><span class="lbl">Giây</span></div>
            </div>
        </div>
        <div class="widget-box">
            <div class="widget-title"><i class="fa-solid fa-trophy text-warning me-1"></i> Bảng xếp hạng</div>
            <ul class="nav nav-pills nav-fill mb-2" id="lb-tabs">
                <li class="nav-item"><button class="nav-link active py-1 small" data-lb="week">Tuần</button></li>
                <li class="nav-item"><button class="nav-link py-1 small" data-lb="month">Tháng</button></li>
            </ul>
            <div id="leaderboard-list"><div class="text-center py-3"><div class="spinner-border spinner-border-sm text-primary"></div></div></div>
        </div>
        <div class="widget-consult">
            <div class="fw-bold mb-2">Nhận tư vấn miễn phí</div>
            <input type="text" class="form-control form-control-sm" id="consult-name" placeholder="Họ tên">
            <input type="tel" class="form-control form-control-sm" id="consult-phone" placeholder="Số điện thoại">
            <button type="button" class="btn btn-light btn-sm mt-1" id="btn-consult">Gửi yêu cầu</button>
        </div>
        <div class="lecturer-rail">
            <div class="lecturer-track" id="lecturer-track">
                ${renderLecturerCard("https://scontent.fhan3-1.fna.fbcdn.net/v/t39.30808-6/544828771_24235895536096060_1163072788702630779_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x2048&ctp=s2048x2048&_nc_cat=105&ccb=1-7&_nc_sid=a5f93a&_nc_eui2=AeHgh7CktVJgcBbBsIPm0zRpksMOWwQeP3qSww5bBB4_egaN8OiFtgLA2QMRVHmbEqtYoaSfNT8_rX0PSj9wzgHF&_nc_ohc=pt01xOqhhskQ7kNvwG_c6nz&_nc_oc=AdqRWo4tDrt5XGhLc78jRWvtfOm2Aage0Ylcf58QXEQpq4JT0Ao7AMT_Y8fG_Te6E7d-g0nu0s4zFcpNJiKdyEsm&_nc_zt=23&_nc_ht=scontent.fhan3-1.fna&_nc_gid=8c5sXxwZKBNj8NXi2jvb4g&_nc_ss=7b2a8&oh=00_AQDTtVehVj5X0hl3AE1L-DcA1jHS0nN1ajjX2K9RDWht5g&oe=6A4F398B","Thầy Lê Văn Phong","Giảng viên Khoa CNTT","Chuyên ngành: Khoa học dữ liệu")}
                ${renderLecturerCard("https://scontent.fhan3-1.fna.fbcdn.net/v/t39.30808-1/616166985_2632255180473473_947613393094388330_n.jpg?stp=c0.18.1365.1365a_dst-jpg_tt6&cstp=mx1365x1365&ctp=s200x200&_nc_cat=105&ccb=1-7&_nc_sid=1d2534&_nc_eui2=AeE0FrMJDEufitx8sn-a6Aqbho0IVnihgKKGjQhWeKGAoiBtTXkJrMAzYTLVIwdBhVjW_StgL0IlAfTHDFMThsUQ&_nc_ohc=qKO8Fht-KHQQ7kNvwFPSGv9&_nc_oc=AdqPSRlaxKjFdcMi81KTjZWAMK_iKiFCAFN8TvioZ-SYUvq40DhSJsCmVTqOYp03mmrofpWFU3MR3QgYeqm773sN&_nc_zt=24&_nc_ht=scontent.fhan3-1.fna&_nc_gid=Oz4NwCXjuLe9KfF4qLlfsA&_nc_ss=7b2a8&oh=00_AQBWr1HKKvbjtrcGLc3uCa0ym3mVC659xEdyWVX_EdKBpw&oe=6A4F3919","Thầy Nguyễn Thế Huy Hoàng","Giảng viên Bộ môn CSDL","Chuyên ngành: Cơ sở dữ liệu")}
                ${renderLecturerCard("https://scontent.fhan3-1.fna.fbcdn.net/v/t39.30808-1/730464092_2818387495210975_6427694464975536420_n.jpg?stp=dst-jpg_tt6&cstp=mx1304x1304&ctp=s200x200&_nc_cat=111&ccb=1-7&_nc_sid=e99d92&_nc_eui2=AeG5AiAv6-kDTgJYI5-Hyh6Yi8UU6VdKYnqLxRTpV0piegTKUhVwmr9lTo9mVK_DCcHDun80uNVFDyG7_LBF9ZYl&_nc_ohc=7dEIndhnWBYQ7kNvwGlWejH&_nc_oc=AdrUI8_4sghsvDZnycgH3fPMfoW1SXFJNNfbmzC3ZQVHW3jhDOgOBuBnmNpBg6cytpjwO1eyYwWmt1RU2_e__6cF&_nc_zt=24&_nc_ht=scontent.fhan3-1.fna&_nc_gid=jKt4Sh7Hq2zpeoFBTIYk3Q&_nc_ss=7b2a8&oh=00_AQBCe1qzCwVAr5Z2kAkEPifN-2oAAlCHlpYVnfkmp_onqA&oe=6A4F2EFC","Thầy Trần Hải Anh","Giảng viên Bộ môn KT&HDHMT","Chuyên ngành: AI ứng dụng")}
            </div>
        </div>
    </aside>`;
}

function renderLecturerCard(img, name, role, major) {
    return `<div class="lecturer-mini-card">
        <img src="${img}" alt="${escapeHtml(name)}">
        <div class="lecturer-info">
            <div class="name">${escapeHtml(name)}</div>
            <div class="meta">${escapeHtml(role)}</div>
            <div class="meta">${escapeHtml(major)}</div>
        </div>
    </div>`;
}

function renderFooter() {
    return `
    <footer class="site-footer">
        <div class="container">
            <div class="row g-4">
                <div class="col-md-3">
                    <h6>LIÊN HỆ</h6>
                    <p class="small mb-1 opacity-75">StudyNotes - DNU</p>
                    <p class="small mb-1 opacity-75">Số 1 Phố Xốm, Hà Đông, Hà Nội</p>
                    <a href="mailto:studynotes@dnu.edu.vn">studynotes@dnu.edu.vn</a>
                </div>
                <div class="col-md-3">
                    <h6>THÔNG TIN</h6>
                    <a href="${PAGE_PATH}about.html">Giới thiệu</a>
                    <a href="${PAGE_PATH}documents.html">Kho tài liệu</a>
                    <a href="${PAGE_PATH}upload.html">Đăng tải</a>
                </div>
                <div class="col-md-3">
                    <h6>TÀI KHOẢN</h6>
                    <a href="${PAGE_PATH}login.html">Đăng nhập</a>
                    <a href="${PAGE_PATH}register.html">Đăng ký</a>
                    <a href="${PAGE_PATH}profile.html">Hồ sơ &amp; Xu</a>
                </div>
                <div class="col-md-3">
                    ${renderBrandLink(BASE_PATH + "index.html", "footer")}
                    <p class="small opacity-75 mt-2">Nền tảng chia sẻ tài liệu học tập trực tuyến cho sinh viên Đại Nam.</p>
                </div>
            </div>
            <hr class="border-light opacity-25 my-3">
            <p class="small text-center mb-0 opacity-75">© Bản quyền thuộc về StudyNotes — Nhóm 11 FIT-DNU</p>
        </div>
    </footer>
    <button type="button" class="floating-chat" title="Hỗ trợ" onclick="toggleSupportChat()"><i class="fa-solid fa-comments"></i></button>
    <div class="support-chat-box d-none" id="support-chat-box">
        <div class="support-chat-header">Hỗ trợ StudyNotes <button class="btn-close btn-close-white btn-sm" type="button" onclick="toggleSupportChat()"></button></div>
        <div class="support-chat-body" id="support-chat-body">
            <div class="chat-msg bot">Xin chào! Bạn cần hỗ trợ gì về tài liệu?</div>
        </div>
        <div class="support-chat-input">
            <input type="text" id="support-chat-input" class="form-control form-control-sm" placeholder="Nhập câu hỏi...">
            <button type="button" class="btn btn-primary btn-sm" id="support-chat-send">Gửi</button>
        </div>
    </div>`;
}

function initLayout(activePage, options) {
    const opts = options || {};
    const headerEl = document.getElementById("app-header");
    const sidebarEl = document.getElementById("app-sidebar");
    const rightbarEl = document.getElementById("app-rightbar");
    const footerEl = document.getElementById("app-footer");

    if (headerEl) headerEl.innerHTML = renderHeader(activePage);
    if (sidebarEl && opts.sidebar !== false) sidebarEl.innerHTML = renderSidebar(activePage);
    if (rightbarEl && opts.rightbar !== false) rightbarEl.innerHTML = renderRightbar();
    if (footerEl) footerEl.innerHTML = renderFooter();

    initCountdown();
    loadLeaderboard();
    bindConsultForm();
    initActivityTicker();
}

function updateHeaderUserUI() {
    const user = getCurrentUser();
    const xuEl = document.getElementById("header-xu-val");
    const avEl = document.getElementById("header-avatar");
    if (xuEl && user) xuEl.textContent = user.so_xu || 0;
    if (avEl && user) avEl.src = user.anh_dai_dien || STUDYNOTES_CONFIG.DEFAULT_AVATARS[0];
}

function initCountdown() {
    const settings = getExamCountdownSettings();
    const titleEl = document.getElementById("exam-title");
    if (titleEl) titleEl.textContent = settings.title;
    const target = new Date(settings.targetDate).getTime();
    function tick() {
        const now = Date.now();
        let diff = Math.max(0, target - now);
        const d = Math.floor(diff / 86400000);
        diff -= d * 86400000;
        const h = Math.floor(diff / 3600000);
        diff -= h * 3600000;
        const m = Math.floor(diff / 60000);
        diff -= m * 60000;
        const s = Math.floor(diff / 1000);
        const set = function (id, v) {
            const el = document.getElementById(id);
            if (el) el.textContent = String(v).padStart(id === "cd-days" ? 1 : 2, "0");
        };
        set("cd-days", d);
        set("cd-hours", h);
        set("cd-mins", m);
        set("cd-secs", s);
    }
    tick();
    setInterval(tick, 1000);
}

function loadLeaderboard() {
    const container = document.getElementById("leaderboard-list");
    if (!container) return;

    const localUsers = typeof getLocalUsers === "function" ? getLocalUsers() : [];
    const apiUsers = api.getAllUsers().catch(function () { return []; });
    Promise.all([Promise.resolve(localUsers), apiUsers])
        .then(function (res) {
            const merged = res[0].slice();
            const apiList = res[1] || [];
            apiList.forEach(function (u) {
                if (!u.email || /^email\s*\d+$/i.test(u.email)) return;
                const exists = merged.some(function (m) {
                    return (m.email || "").toLowerCase() === (u.email || "").toLowerCase();
                });
                if (!exists) merged.push(normalizeApiUser(u));
            });
            renderLeaderboardByMode("week", merged, container);
            bindLeaderboardTabs(merged, container);
        })
        .catch(function () {
            container.innerHTML = '<p class="small text-muted">Đang cập nhật...</p>';
        });
}

function renderLeaderboardByMode(mode, users, container) {
    const list = users.slice().sort(function (a, b) {
        const aVal = mode === "month" ? (Number(a.so_xu) || 0) : (Number(a.diem_tich_luy) || Number(a.so_xu) || 0);
        const bVal = mode === "month" ? (Number(b.so_xu) || 0) : (Number(b.diem_tich_luy) || Number(b.so_xu) || 0);
        return bVal - aVal;
    });
    const top = list.slice(0, 5);
    if (top.length === 0) {
        container.innerHTML = '<p class="small text-muted mb-0">Chưa có dữ liệu</p>';
        return;
    }
    let html = "";
    for (let i = 0; i < top.length; i++) {
        const u = top[i];
        const av = u.anh_dai_dien || STUDYNOTES_CONFIG.DEFAULT_AVATARS[i % 6];
        const score = mode === "month" ? (Number(u.so_xu) || 0) : (Number(u.diem_tich_luy) || Number(u.so_xu) || 0);
        html += `<div class="leaderboard-item">
            <span class="leaderboard-rank">${i + 1}</span>
            <img src="${av}" class="leaderboard-avatar" alt="">
            <div class="flex-grow-1 min-width-0">
                <div class="fw-semibold text-truncate">${escapeHtml(u.ho_ten || "SV")}</div>
                <div class="text-muted" style="font-size:.7rem">${escapeHtml(u.truong_hoc || "DNU")}</div>
            </div>
            <span class="fw-bold text-primary">${score}</span>
        </div>`;
    }
    container.innerHTML = html;
}

function bindLeaderboardTabs(users, container) {
    const tabs = document.querySelectorAll("#lb-tabs [data-lb]");
    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            tabs.forEach(function (t) { t.classList.remove("active"); });
            tab.classList.add("active");
            renderLeaderboardByMode(tab.getAttribute("data-lb"), users, container);
        });
    });
}

function getExamCountdownSettings() {
    try {
        const raw = localStorage.getItem("studynotes_exam_settings");
        const cfg = JSON.parse(raw || "{}");
        return {
            title: cfg.title || "Đếm ngược kỳ thi",
            targetDate: cfg.targetDate || STUDYNOTES_CONFIG.EXAM_COUNTDOWN
        };
    } catch (e) {
        return { title: "Đếm ngược kỳ thi", targetDate: STUDYNOTES_CONFIG.EXAM_COUNTDOWN };
    }
}

function toggleSupportChat() {
    const box = document.getElementById("support-chat-box");
    if (!box) return;
    box.classList.toggle("d-none");
    if (!box.classList.contains("d-none")) {
        renderChatForCurrentUser();
    }
}

function getCurrentChatUserKey() {
    const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    if (user && user.id) return String(user.id);
    return "guest";
}

function getChatStore() {
    try {
        const all = JSON.parse(localStorage.getItem("studynotes_chat_threads") || "{}");
        return all && typeof all === "object" ? all : {};
    } catch (e) {
        return {};
    }
}

function saveChatStore(store) {
    localStorage.setItem("studynotes_chat_threads", JSON.stringify(store || {}));
}

function appendChatMessage(userKey, sender, text) {
    const store = getChatStore();
    if (!store[userKey]) store[userKey] = [];
    store[userKey].push({
        id: "msg-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        sender: sender,
        text: text,
        createdAt: new Date().toISOString()
    });
    saveChatStore(store);
}

function renderChatForCurrentUser() {
    const body = document.getElementById("support-chat-body");
    if (!body) return;
    const userKey = getCurrentChatUserKey();
    const store = getChatStore();
    const msgs = store[userKey] || [];
    if (!msgs.length) {
        body.innerHTML = '<div class="chat-msg bot">Xin chào! Bạn cần hỗ trợ gì về tài liệu?</div>';
        return;
    }
    body.innerHTML = msgs.map(function (m) {
        return '<div class="chat-msg ' + (m.sender === "user" ? "user" : "bot") + '">' + escapeHtml(m.text) + "</div>";
    }).join("");
    body.scrollTop = body.scrollHeight;
}

document.addEventListener("click", function (e) {
    if (e.target && e.target.id === "support-chat-send") {
        const input = document.getElementById("support-chat-input");
        const body = document.getElementById("support-chat-body");
        const text = input && input.value ? input.value.trim() : "";
        if (!text || !body) return;
        const userKey = getCurrentChatUserKey();
        appendChatMessage(userKey, "user", text);
        input.value = "";
        renderChatForCurrentUser();
        showToast("Đã gửi tin nhắn tới admin", "success");
    }
});

document.addEventListener("DOMContentLoaded", function () {
    renderChatForCurrentUser();
});

function bindConsultForm() {
    const btn = document.getElementById("btn-consult");
    if (!btn) return;
    btn.addEventListener("click", function () {
        const name = (document.getElementById("consult-name") || {}).value || "";
        const phone = (document.getElementById("consult-phone") || {}).value || "";
        if (!name.trim() || !phone.trim()) {
            showToast("Vui lòng nhập họ tên và SĐT", "error");
            return;
        }
        showToast("Đã gửi yêu cầu tư vấn!", "success");
    });
}

function getActivityFeed() {
    try {
        const raw = localStorage.getItem("studynotes_activity_feed");
        const arr = JSON.parse(raw || "[]");
        return Array.isArray(arr) ? arr : [];
    } catch (e) {
        return [];
    }
}

function saveActivityFeed(feed) {
    localStorage.setItem("studynotes_activity_feed", JSON.stringify(feed || []));
}

function publishUserActivity(action, target) {
    const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
    if (!user || !user.id) return;
    const feed = getActivityFeed();
    feed.push({
        id: "act-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
        user_id: String(user.id),
        user_name: user.ho_ten || user.ten_dang_nhap || user.email || "Người dùng",
        avatar: user.anh_dai_dien || (STUDYNOTES_CONFIG.DEFAULT_AVATARS || [])[0] || "",
        action: action,
        target: target || "",
        created_at: new Date().toISOString()
    });
    const clipped = feed.slice(-120);
    saveActivityFeed(clipped);
}

function initActivityTicker() {
    if (window.__activityTickerBound) return;
    window.__activityTickerBound = true;

    if (!sessionStorage.getItem("studynotes_activity_last_seen")) {
        sessionStorage.setItem("studynotes_activity_last_seen", "0");
    }

    const poll = function () {
        const feed = getActivityFeed();
        if (!feed.length) return;
        const lastSeen = Number(sessionStorage.getItem("studynotes_activity_last_seen") || "0");
        const next = feed.find(function (item) {
            return new Date(item.created_at).getTime() > lastSeen;
        });
        if (!next) return;
        showActivityToast(next);
        sessionStorage.setItem("studynotes_activity_last_seen", String(new Date(next.created_at).getTime()));
    };

    poll();
    setInterval(poll, 4000);
    window.addEventListener("storage", function (e) {
        if (e.key === "studynotes_activity_feed") poll();
    });
}

function showActivityToast(item) {
    let container = document.getElementById("activity-feed-container");
    if (!container) {
        container = document.createElement("div");
        container.id = "activity-feed-container";
        container.className = "activity-feed-container";
        document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "activity-toast";
    toast.innerHTML = '<img src="' + escapeHtml(item.avatar || "") + '" alt=""><div class="activity-toast-content"><div class="activity-toast-user">' + escapeHtml(item.user_name || "Người dùng") + '</div><div class="activity-toast-text">' + escapeHtml(item.action || "đã thao tác") + (item.target ? ": " + escapeHtml(item.target) : "") + "</div></div>";
    container.appendChild(toast);
    setTimeout(function () {
        toast.classList.add("hide");
        setTimeout(function () { toast.remove(); }, 320);
    }, 3600);
}

window.initLayout = initLayout;
window.updateHeaderUserUI = updateHeaderUserUI;
window.renderHeader = renderHeader;
window.renderBrandLink = renderBrandLink;
window.toggleSupportChat = toggleSupportChat;
window.publishUserActivity = publishUserActivity;
