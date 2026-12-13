/**
 * StudyNotes - Lớp dữ liệu: chuẩn hóa MockAPI, seed demo, môn học local
 */
const DATA_KEYS = {
    subjects: "studynotes_mon_hoc",
    seeded: "studynotes_demo_seeded_v2",
    localUsers: "studynotes_local_users",
    localDocuments: "studynotes_local_documents",
    examSettings: "studynotes_exam_settings",
    reports: "studynotes_reports"
};

function isJunkDocument(doc) {
    if (!doc) return true;
    const title = String(doc.tieu_de || doc.ten_tai_lieu || "").trim();
    if (!title) return true;
    return false;
}

function normalizeLoaiTaiLieu(raw) {
    const s = String(raw || "").trim();
    const map = { "1": "Đề thi", "2": "Slide bài giảng", "3": "Ghi chép", "4": "Tài liệu tham khảo" };
    if (map[s]) return map[s];
    if (STUDYNOTES_CONFIG.DOC_TYPES.indexOf(s) >= 0) return s;
    if (/^loai_tai_lieu/i.test(s)) return "Tài liệu tham khảo";
    if (s === "Slide") return "Slide bài giảng";
    if (s === "Đề thi" || s.indexOf("Đề") >= 0) return "Đề thi";
    return s || "Tài liệu tham khảo";
}

function normalizeDocument(doc) {
    let title = doc.tieu_de || doc.ten_tai_lieu || "";
    let loai = doc.loai_tai_lieu || "";
    let subjectId = Number(doc.id_mon_hoc) || 1;
    let author = doc.nguoi_dang || "";

    const idNum = parseInt(doc.id) || Math.floor(Math.random() * 1000);

    // Logic random cho dữ liệu MockAPI (khi tên là ten_tai_lieu 1, 2...)
    if (/^ten_tai_lieu\s*\d*$/i.test(title)) {
        const docTypes = STUDYNOTES_CONFIG.DOC_TYPES;
        loai = docTypes[idNum % docTypes.length];

        // Random id_mon_hoc từ 1 đến 6 (các môn học mặc định trong seed)
        subjectId = (idNum % 6) + 1;
        const subjectNames = {
            1: "Cấu trúc dữ liệu & Giải thuật",
            2: "Giải tích 1",
            3: "Đại số tuyến tính",
            4: "Lập trình hướng đối tượng",
            5: "Cơ sở dữ liệu",
            6: "Triết học Mác-Lênin"
        };
        const randomTitles = [
            "Đề thi cuối kỳ", "Slide bài giảng", "Ghi chép trên lớp",
            "Bài tập lớn", "Tài liệu ôn thi trắc nghiệm", "Tổng hợp lý thuyết"
        ];
        const randomName = randomTitles[idNum % randomTitles.length];
        title = `${loai === "Đề thi" ? "Đề thi" : randomName} ${subjectNames[subjectId]}`;
    }

    if (/^nguoi_dang\s*\d*$/i.test(author) || !author) {
        const randomAuthors = ["Sinh viên DNU", "Nguyễn Văn A", "Trần Thị B", "Lê Văn C", "Phạm Thị D", "Hoàng Văn E"];
        author = randomAuthors[idNum % randomAuthors.length];
    }

    const titleForImage = title || "Tài liệu học tập";

    // Sinh ảnh theo từ khoá tên môn học bằng Pollinations AI
    let coverImage = doc.anh_bia;
    if (!coverImage || coverImage.includes("fakercloud") || coverImage.includes("cloudflare") || coverImage === "anh_bia 1" || /^anh_bia\s*\d*$/.test(coverImage)) {
        // Encode URL prompt an toàn, thêm tỉ lệ 16:9 để vừa khung ảnh thiết kế
        const prompt = encodeURIComponent(`Education background related to ${titleForImage}, modern minimal flat vector style design for university students`);
        coverImage = `https://image.pollinations.ai/prompt/${prompt}?width=600&height=340&nologo=true`;
    }

    const statusRaw = String(doc.trang_thai || STUDYNOTES_CONFIG.DOC_STATUS.APPROVED).toLowerCase();
    const status = statusRaw === "pending" ? STUDYNOTES_CONFIG.DOC_STATUS.PENDING : STUDYNOTES_CONFIG.DOC_STATUS.APPROVED;

    // Deterministic random VIP status: ~20% of documents will be VIP (costing 50, 100, or 200 xu)
    let giaXu = doc.gia_xu != null ? Number(doc.gia_xu) : 0;
    if (doc.gia_xu == null || doc.gia_xu === "") {
        const isVip = (idNum % 5) === 0; // 1 in 5 chance to be VIP
        if (isVip) {
            const vipPrices = [50, 100, 200];
            giaXu = vipPrices[idNum % vipPrices.length];
        } else {
            giaXu = 0;
        }
    }

    return {
        ...doc,
        id: doc.id,
        tieu_de: titleForImage,
        id_mon_hoc: subjectId,
        loai_tai_lieu: normalizeLoaiTaiLieu(loai),
        nguoi_dang: author,
        duong_dan_file: doc.duong_dan_file || "https://drive.google.com/",
        anh_bia: coverImage,
        so_luot_xem: Number(doc.so_luot_xem) || ((idNum * 13) % 450) + 50,
        so_luot_tai: Number(doc.so_luot_tai) || ((idNum * 7) % 190) + 10,
        diem_danh_gia: Number(doc.diem_danh_gia) || (((idNum * 3) % 16) / 10 + 3.5).toFixed(1),
        tu_khoa: doc.tu_khoa || "",
        nam_hoc: doc.nam_hoc || "2024-2025",
        mo_ta: doc.mo_ta || "",
        gia_xu: giaXu,
        trang_thai: status,
        ngay_tao: doc.ngay_tao || new Date().toISOString().split("T")[0]
    };
}

function getLocalDocuments() {
    try {
        const raw = localStorage.getItem(DATA_KEYS.localDocuments);
        const arr = JSON.parse(raw || "[]");
        return Array.isArray(arr) ? arr.map(normalizeDocument) : [];
    } catch (e) {
        return [];
    }
}

function saveLocalDocuments(list) {
    localStorage.setItem(DATA_KEYS.localDocuments, JSON.stringify(list || []));
}

function upsertLocalDocument(doc) {
    const list = getLocalDocuments();
    const id = String(doc.id);
    const idx = list.findIndex(function (item) {
        return String(item.id) === id;
    });
    if (idx >= 0) list[idx] = normalizeDocument({ ...list[idx], ...doc });
    else list.push(normalizeDocument(doc));
    saveLocalDocuments(list);
}

function deleteLocalDocumentById(id) {
    const list = getLocalDocuments().filter(function (item) {
        return String(item.id) !== String(id);
    });
    saveLocalDocuments(list);
}

function getLocalSubjects() {
    try {
        const raw = localStorage.getItem(DATA_KEYS.subjects);
        if (raw) {
            const arr = JSON.parse(raw);
            if (Array.isArray(arr) && arr.length) return arr;
        }
    } catch (e) {}
    localStorage.setItem(DATA_KEYS.subjects, JSON.stringify(SEED_SUBJECTS));
    return SEED_SUBJECTS.slice();
}

function saveLocalSubjects(list) {
    localStorage.setItem(DATA_KEYS.subjects, JSON.stringify(list));
}

function getSubjectNameFromCache(subjects, idMon) {
    const found = subjects.find(function (s) {
        return String(s.id) === String(idMon);
    });
    return found ? found.ten_mon_hoc : "Môn học";
}

function getLocalUsers() {
    try {
        const raw = localStorage.getItem(DATA_KEYS.localUsers);
        const arr = JSON.parse(raw || "[]");
        return Array.isArray(arr) ? arr : [];
    } catch (e) {
        return [];
    }
}

function saveLocalUsers(users) {
    localStorage.setItem(DATA_KEYS.localUsers, JSON.stringify(users));
}

function upsertLocalUserByIdentity(id, payload) {
    const users = getLocalUsers();
    const payloadEmail = String(payload.email || "").toLowerCase().trim();
    let idx = users.findIndex(function (u) {
        return String(u.id) === String(id);
    });
    if (idx < 0 && payloadEmail) {
        idx = users.findIndex(function (u) {
            return String(u.email || "").toLowerCase().trim() === payloadEmail;
        });
    }
    if (idx >= 0) {
        users[idx] = { ...users[idx], ...payload };
    } else if (payloadEmail) {
        users.push({ id: String(id), ...payload });
    }
    saveLocalUsers(users);
    return idx >= 0 ? users[idx] : users[users.length - 1];
}

function ensureDemoLocalUsers() {
    let users = getLocalUsers();
    let changed = false;
    SEED_DEMO_USERS.forEach(function (demo) {
        const exists = users.some(function (u) {
            return (u.email || "").toLowerCase() === demo.email.toLowerCase();
        });
        if (!exists) {
            users.push({ ...demo, id: "local-demo-" + demo.email });
            changed = true;
        }
    });
    if (changed || users.length === 0) {
        if (users.length === 0) {
            users = SEED_DEMO_USERS.map(function (d, i) {
                return { ...d, id: "local-" + (i + 1) };
            });
        }
        saveLocalUsers(users);
    }
    return users;
}

function seedDocumentsToApi() {
    if (localStorage.getItem(DATA_KEYS.seeded) === "done") {
        return Promise.resolve();
    }
    const posts = SEED_DOCUMENTS.map(function (doc) {
        return api.createDocument(doc);
    });
    return Promise.all(posts)
        .then(function () {
            localStorage.setItem(DATA_KEYS.seeded, "done");
        })
        .catch(function (err) {
            console.warn("Seed API:", err);
            return Promise.resolve();
        });
}

function dedupeDocumentsByTitleAndImage(list) {
    const seen = {};
    const result = [];
    for (let i = 0; i < list.length; i++) {
        // Đã bỏ gọi normalizeDocument ở đây để tránh gọi lại hàm random 2 lần khiến dữ liệu bị trùng lặp hoặc sai lệch id
        const d = list[i];

        // Sử dụng ID để dedupe thay vì tiêu đề (vì tiêu đề giờ đã bị random)
        const key = String(d.id || d.tieu_de || Math.random());
        if (seen[key]) continue;
        seen[key] = true;
        result.push(d);
    }
    return result;
}

function fetchAndNormalizeDocuments() {
    return api.getAllDocuments()
        .then(function (docs) {
            const apiList = (docs || []).map(normalizeDocument).filter(function (d) {
                return !isJunkDocument(d);
            });
            const localList = getLocalDocuments();
            let mergedList = dedupeDocumentsByTitleAndImage(apiList.concat(localList));

            // Trả về toàn bộ danh sách, không còn giới hạn
            return mergedList;
        })
        .catch(function () {
            return dedupeDocumentsByTitleAndImage(SEED_DOCUMENTS.map(normalizeDocument).concat(getLocalDocuments()));
        });
}

function getAllSubjectsData() {
    return Promise.resolve(getLocalSubjects());
}

function getAllDocumentsData() {
    return fetchAndNormalizeDocuments();
}

function findUserByEmailData(email) {
    const em = (email || "").toLowerCase().trim();
    ensureDemoLocalUsers();

    const local = getLocalUsers().find(function (u) {
        return (u.email || "").toLowerCase() === em;
    });
    if (local) return Promise.resolve(local);

    return api.getAllUsers()
        .then(function (users) {
            const list = users || [];
            for (let i = 0; i < list.length; i++) {
                const u = list[i];
                const mail = (u.email || "").toLowerCase();
                if (mail === em) {
                    return normalizeApiUser(u);
                }
            }
            return null;
        })
        .catch(function () {
            return null;
        });
}

function normalizeApiUser(u) {
    const pass = u.mat_khau || u.thong_tin || "";
    return {
        id: u.id,
        ho_ten: u.ho_ten && !/^ho_ten\s*\d+$/i.test(u.ho_ten) ? u.ho_ten : "Sinh viên",
        email: u.email,
        mat_khau: typeof pass === "string" && !/^thong_tin\s*\d+$/i.test(pass) ? pass : "",
        anh_dai_dien: u.anh_dai_dien || STUDYNOTES_CONFIG.DEFAULT_AVATARS[0],
        so_xu: Number(u.so_xu) || Number(u.diem_tich_luy) || 0,
        diem_tich_luy: Number(u.diem_tich_luy) || 0,
        truong_hoc: u.truong_hoc || "Đại học Đại Nam",
        ten_dang_nhap: u.ten_dang_nhap || (u.email || "").split("@")[0],
        so_dien_thoai: u.so_dien_thoai || ""
    };
}

function registerUserData(payload) {
    ensureDemoLocalUsers();
    const users = getLocalUsers();
    const exists = users.some(function (u) {
        return (u.email || "").toLowerCase() === payload.email.toLowerCase();
    });
    if (exists) return Promise.reject(new Error("exists"));

    const newUser = {
        id: "local-" + Date.now(),
        ho_ten: payload.ho_ten,
        email: payload.email,
        mat_khau: payload.mat_khau,
        truong_hoc: payload.truong_hoc || "Đại học Đại Nam",
        anh_dai_dien: payload.anh_dai_dien || STUDYNOTES_CONFIG.DEFAULT_AVATARS[0],
        so_xu: payload.so_xu != null ? payload.so_xu : STUDYNOTES_CONFIG.NEW_USER_XU,
        diem_tich_luy: 0,
        ten_dang_nhap: payload.ten_dang_nhap || payload.email.split("@")[0],
        so_dien_thoai: ""
    };
    users.push(newUser);
    saveLocalUsers(users);

    return api.createUser({
        ho_ten: newUser.ho_ten,
        email: newUser.email,
        mat_khau: newUser.mat_khau,
        thong_tin: newUser.mat_khau,
        anh_dai_dien: newUser.anh_dai_dien,
        so_xu: newUser.so_xu,
        diem_tich_luy: 0,
        truong_hoc: newUser.truong_hoc,
        ten_dang_nhap: newUser.ten_dang_nhap
    }).then(function (apiUser) {
        if (apiUser && apiUser.id) {
            newUser.id = apiUser.id;
            saveLocalUsers(users);
        }
        return newUser;
    }).catch(function () {
        return newUser;
    });
}

function updateUserData(id, payload) {
    const localSaved = upsertLocalUserByIdentity(id, payload);
    if (String(id).indexOf("local") === 0) {
        return Promise.resolve(localSaved || payload);
    }
    return api.updateUser(id, payload).catch(function () {
        return localSaved || payload;
    });
}

function createLocalSubject(data) {
    const list = getLocalSubjects();
    const id = String(Date.now());
    const item = { ...data, id: id };
    list.push(item);
    saveLocalSubjects(list);
    return Promise.resolve(item);
}

function updateLocalSubject(id, data) {
    const list = getLocalSubjects();
    const idx = list.findIndex(function (s) {
        return String(s.id) === String(id);
    });
    if (idx >= 0) {
        list[idx] = { ...list[idx], ...data, id: list[idx].id };
        saveLocalSubjects(list);
        return Promise.resolve(list[idx]);
    }
    return Promise.reject(new Error("not found"));
}

function deleteLocalSubject(id) {
    let list = getLocalSubjects();
    list = list.filter(function (s) {
        return String(s.id) !== String(id);
    });
    saveLocalSubjects(list);
    return Promise.resolve();
}

function initStudyNotesData() {
    getLocalSubjects();
    ensureDemoLocalUsers();
    return seedDocumentsToApi();
}

window.getAllSubjectsData = getAllSubjectsData;
window.getAllDocumentsData = getAllDocumentsData;
window.findUserByEmailData = findUserByEmailData;
window.registerUserData = registerUserData;
window.updateUserData = updateUserData;
window.getSubjectNameFromCache = getSubjectNameFromCache;
window.normalizeDocument = normalizeDocument;
window.initStudyNotesData = initStudyNotesData;
window.getLocalSubjects = getLocalSubjects;
window.getLocalUsers = getLocalUsers;
window.normalizeApiUser = normalizeApiUser;
window.createLocalSubject = createLocalSubject;
window.updateLocalSubject = updateLocalSubject;
window.deleteLocalSubject = deleteLocalSubject;
window.getLocalDocuments = getLocalDocuments;
window.saveLocalDocuments = saveLocalDocuments;
window.upsertLocalDocument = upsertLocalDocument;
window.deleteLocalDocumentById = deleteLocalDocumentById;
