const STORAGE_KEY = "admissionAttendanceDemo.v1";

const statusOptions = ["대기", "출석", "결시", "지각", "본인 확인 필요", "관리자 확인 완료"];

const seedData = {
  universities: [
    { id: "univ-hanbit", name: "한빛대학교", code: "HBU", campus: "서울캠퍼스", isActive: true },
    { id: "univ-daehan", name: "대한대학교", code: "DHU", campus: "수원캠퍼스", isActive: true }
  ],
  users: [
    {
      id: "user-001",
      loginId: "hanbit-admin",
      password: "demo1234",
      name: "김민지",
      email: "minji@hanbit.ac.kr",
      phone: "010-1200-1100",
      role: "대학 관리자",
      universities: ["univ-hanbit"],
      isActive: true,
      lastLogin: "2026-06-23 13:20"
    },
    {
      id: "user-002",
      loginId: "multi-admin",
      password: "demo1234",
      name: "이서준",
      email: "seojun@system.local",
      phone: "010-2200-2200",
      role: "시스템 관리자",
      universities: ["univ-hanbit", "univ-daehan"],
      isActive: true,
      lastLogin: "2026-06-23 12:48"
    },
    {
      id: "user-003",
      loginId: "operator",
      password: "demo1234",
      name: "박하린",
      email: "operator@hanbit.ac.kr",
      phone: "010-3300-3300",
      role: "고사 운영자",
      universities: ["univ-hanbit"],
      isActive: true,
      lastLogin: "2026-06-22 17:15"
    }
  ],
  admissions: [
    {
      id: "adm-001",
      universityId: "univ-hanbit",
      category: "모집단위",
      year: "2026",
      campus: "서울캠퍼스",
      period: "수시",
      admissionType: "학생부종합",
      unit: "컴퓨터공학부",
      major: "소프트웨어전공",
      quota: 42,
      isActive: true
    },
    {
      id: "adm-002",
      universityId: "univ-hanbit",
      category: "모집단위",
      year: "2026",
      campus: "서울캠퍼스",
      period: "수시",
      admissionType: "실기우수자",
      unit: "디자인학부",
      major: "시각디자인전공",
      quota: 28,
      isActive: true
    },
    {
      id: "adm-003",
      universityId: "univ-daehan",
      category: "모집단위",
      year: "2026",
      campus: "수원캠퍼스",
      period: "정시",
      admissionType: "일반전형",
      unit: "경영학과",
      major: "경영학",
      quota: 35,
      isActive: true
    }
  ],
  exams: [
    {
      id: "exam-001",
      universityId: "univ-hanbit",
      year: "2026",
      period: "수시",
      admissionType: "학생부종합",
      unit: "컴퓨터공학부",
      name: "학생부종합 면접 A조",
      date: "2026-10-18",
      startTime: "09:00",
      endTime: "12:00",
      examType: "면접",
      campus: "서울캠퍼스",
      isActive: true
    },
    {
      id: "exam-002",
      universityId: "univ-hanbit",
      year: "2026",
      period: "수시",
      admissionType: "실기우수자",
      unit: "디자인학부",
      name: "디자인 실기고사",
      date: "2026-10-20",
      startTime: "13:00",
      endTime: "17:00",
      examType: "실기",
      campus: "서울캠퍼스",
      isActive: true
    },
    {
      id: "exam-003",
      universityId: "univ-daehan",
      year: "2026",
      period: "정시",
      admissionType: "일반전형",
      unit: "경영학과",
      name: "정시 논술고사",
      date: "2026-12-14",
      startTime: "10:00",
      endTime: "11:30",
      examType: "논술",
      campus: "수원캠퍼스",
      isActive: true
    }
  ],
  rooms: [
    {
      id: "room-001",
      universityId: "univ-hanbit",
      examId: "exam-001",
      building: "인문관",
      floor: "3층",
      roomNo: "301",
      name: "면접 1고사장",
      capacity: 24,
      operator: "박하린",
      isActive: true
    },
    {
      id: "room-002",
      universityId: "univ-hanbit",
      examId: "exam-001",
      building: "인문관",
      floor: "3층",
      roomNo: "302",
      name: "면접 2고사장",
      capacity: 24,
      operator: "최유진",
      isActive: true
    },
    {
      id: "room-003",
      universityId: "univ-hanbit",
      examId: "exam-002",
      building: "예술관",
      floor: "2층",
      roomNo: "205",
      name: "실기 1고사장",
      capacity: 36,
      operator: "장도윤",
      isActive: true
    },
    {
      id: "room-004",
      universityId: "univ-daehan",
      examId: "exam-003",
      building: "본관",
      floor: "4층",
      roomNo: "401",
      name: "논술 1고사장",
      capacity: 40,
      operator: "윤서아",
      isActive: true
    }
  ],
  applicants: [
    {
      id: "app-001",
      universityId: "univ-hanbit",
      applicantNo: "H260001",
      name: "정우성",
      birth: "2007-03-12",
      year: "2026",
      period: "수시",
      admissionType: "학생부종합",
      unit: "컴퓨터공학부",
      examId: "exam-001",
      roomId: "room-001",
      status: "출석",
      note: ""
    },
    {
      id: "app-002",
      universityId: "univ-hanbit",
      applicantNo: "H260002",
      name: "이하은",
      birth: "2007-07-25",
      year: "2026",
      period: "수시",
      admissionType: "학생부종합",
      unit: "컴퓨터공학부",
      examId: "exam-001",
      roomId: "room-001",
      status: "대기",
      note: "신분증 확인 예정"
    },
    {
      id: "app-003",
      universityId: "univ-hanbit",
      applicantNo: "H260003",
      name: "문지호",
      birth: "2007-01-08",
      year: "2026",
      period: "수시",
      admissionType: "학생부종합",
      unit: "컴퓨터공학부",
      examId: "exam-001",
      roomId: "room-002",
      status: "지각",
      note: "도착 시간 확인"
    },
    {
      id: "app-004",
      universityId: "univ-hanbit",
      applicantNo: "H260004",
      name: "서예린",
      birth: "2007-11-02",
      year: "2026",
      period: "수시",
      admissionType: "실기우수자",
      unit: "디자인학부",
      examId: "exam-002",
      roomId: "room-003",
      status: "본인 확인 필요",
      note: "수험표 재확인"
    },
    {
      id: "app-005",
      universityId: "univ-hanbit",
      applicantNo: "H260005",
      name: "한도겸",
      birth: "2007-05-19",
      year: "2026",
      period: "수시",
      admissionType: "실기우수자",
      unit: "디자인학부",
      examId: "exam-002",
      roomId: "room-003",
      status: "결시",
      note: ""
    },
    {
      id: "app-006",
      universityId: "univ-daehan",
      applicantNo: "D260001",
      name: "김태윤",
      birth: "2007-09-21",
      year: "2026",
      period: "정시",
      admissionType: "일반전형",
      unit: "경영학과",
      examId: "exam-003",
      roomId: "room-004",
      status: "대기",
      note: ""
    },
    {
      id: "app-007",
      universityId: "univ-daehan",
      applicantNo: "D260002",
      name: "오수민",
      birth: "2007-04-17",
      year: "2026",
      period: "정시",
      admissionType: "일반전형",
      unit: "경영학과",
      examId: "exam-003",
      roomId: "room-004",
      status: "출석",
      note: ""
    }
  ],
  attendanceLogs: [
    {
      id: "log-001",
      universityId: "univ-hanbit",
      applicantNo: "H260001",
      applicantName: "정우성",
      from: "대기",
      to: "출석",
      reason: "고사장 입실 확인",
      changedBy: "박하린",
      changedAt: "2026-10-18 08:42"
    },
    {
      id: "log-002",
      universityId: "univ-hanbit",
      applicantNo: "H260003",
      applicantName: "문지호",
      from: "대기",
      to: "지각",
      reason: "입실 기준 시간 이후 도착",
      changedBy: "김민지",
      changedAt: "2026-10-18 09:07"
    }
  ],
  codes: [
    { id: "code-001", universityId: "common", category: "출결 상태", code: "WAIT", name: "대기", scope: "전체 공통", isActive: true },
    { id: "code-002", universityId: "common", category: "출결 상태", code: "PRESENT", name: "출석", scope: "전체 공통", isActive: true },
    { id: "code-003", universityId: "common", category: "고사 유형", code: "INTERVIEW", name: "면접", scope: "전체 공통", isActive: true },
    { id: "code-004", universityId: "univ-hanbit", category: "전형 유형", code: "HBU-PRACTICAL", name: "실기우수자", scope: "대학별", isActive: true }
  ]
};

const navItems = [
  { id: "dashboard", label: "대시보드", icon: "layout-dashboard" },
  { id: "admissions", label: "입시 기본 정보", icon: "database" },
  { id: "exams", label: "고사 관리", icon: "calendar-clock" },
  { id: "rooms", label: "고사장 관리", icon: "building-2" },
  { id: "applicants", label: "수험생 관리", icon: "users" },
  { id: "attendance", label: "출결 현황", icon: "clipboard-check" },
  { id: "accounts", label: "계정 관리", icon: "shield-check" },
  { id: "codes", label: "코드 관리", icon: "list-tree" }
];

const pageInfo = {
  dashboard: ["대시보드", "현재 대학 기준 입시 고사와 출결 요약"],
  admissions: ["입시 기본 정보", "학년도, 캠퍼스, 모집시기, 전형, 모집단위 관리"],
  exams: ["고사 관리", "실제 출결 체크 대상이 되는 고사 정보 관리"],
  rooms: ["고사장 관리", "고사별 장소, 수용 인원, 담당 운영자 관리"],
  applicants: ["수험생 관리", "수험번호, 지원 정보, 배정 고사장 관리"],
  attendance: ["출결 현황", "수험생별 출결 상태 확인과 변경 이력 관리"],
  accounts: ["계정 관리", "대학별 접근 계정과 역할 관리"],
  codes: ["코드 관리", "출결 상태, 전형, 고사 유형 등 기준 코드 관리"]
};

let data = loadData();

const state = {
  screen: "login",
  currentUserId: null,
  currentUniversityId: null,
  view: "dashboard",
  loginError: "",
  editing: {},
  filters: {
    admissions: {},
    exams: {},
    rooms: {},
    applicants: {},
    attendance: {},
    accounts: {},
    codes: {}
  },
  toast: ""
};

const app = document.querySelector("#app");

function loadData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return structuredClone(seedData);
  try {
    return JSON.parse(saved);
  } catch {
    return structuredClone(seedData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  data = structuredClone(seedData);
  saveData();
}

function uid(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function esc(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function icon(name) {
  return `<i class="icon" data-lucide="${name}" aria-hidden="true"></i>`;
}

function renderIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function currentUser() {
  return data.users.find((user) => user.id === state.currentUserId);
}

function currentUniversity() {
  return data.universities.find((university) => university.id === state.currentUniversityId);
}

function universitiesForUser(user = currentUser()) {
  if (!user) return [];
  return data.universities.filter((university) => user.universities.includes(university.id));
}

function scopedRows(collection) {
  return data[collection].filter((row) => row.universityId === state.currentUniversityId);
}

function scopedCodes() {
  return data.codes.filter((row) => row.universityId === "common" || row.universityId === state.currentUniversityId);
}

function examName(id) {
  return data.exams.find((exam) => exam.id === id)?.name ?? "-";
}

function roomName(id) {
  const room = data.rooms.find((item) => item.id === id);
  if (!room) return "-";
  return `${room.name} (${room.building} ${room.roomNo})`;
}

function activePill(isActive) {
  return `<span class="pill ${isActive ? "pill-active" : "pill-paused"}">${isActive ? "사용" : "중지"}</span>`;
}

function statusClass(status) {
  return {
    "대기": "status-wait",
    "출석": "status-present",
    "결시": "status-absent",
    "지각": "status-late",
    "본인 확인 필요": "status-check",
    "관리자 확인 완료": "status-done"
  }[status] ?? "status-wait";
}

function statusPill(status) {
  return `<span class="status ${statusClass(status)}">${esc(status)}</span>`;
}

function selectOptions(options, selected, placeholder = "") {
  const first = placeholder ? `<option value="">${esc(placeholder)}</option>` : "";
  return first + options.map((option) => `<option value="${esc(option)}" ${option === selected ? "selected" : ""}>${esc(option)}</option>`).join("");
}

function selectFromRows(rows, valueKey, labelFn, selected, placeholder = "") {
  const first = placeholder ? `<option value="">${esc(placeholder)}</option>` : "";
  return first + rows.map((row) => {
    const value = row[valueKey];
    return `<option value="${esc(value)}" ${value === selected ? "selected" : ""}>${esc(labelFn(row))}</option>`;
  }).join("");
}

function collectionUpsert(collection, record) {
  const index = data[collection].findIndex((row) => row.id === record.id);
  if (index >= 0) {
    data[collection][index] = { ...data[collection][index], ...record };
  } else {
    data[collection].unshift(record);
  }
  saveData();
}

function notify(message) {
  state.toast = message;
  render();
  window.setTimeout(() => {
    if (state.toast === message) {
      state.toast = "";
      render();
    }
  }, 1800);
}

function render(options = {}) {
  if (state.screen === "login") {
    app.innerHTML = renderLogin();
  } else if (state.screen === "university") {
    app.innerHTML = renderUniversitySelect();
  } else {
    app.innerHTML = renderAdmin();
  }
  renderIcons();
  if (options.focusSelector) {
    const focused = document.querySelector(options.focusSelector);
    if (focused) {
      focused.focus();
      if (typeof options.selectionStart === "number" && "setSelectionRange" in focused) {
        focused.setSelectionRange(options.selectionStart, options.selectionStart);
      }
    }
  }
}

function renderLogin() {
  return `
    <main class="login-shell">
      <section class="login-form-pane">
        <form class="login-form" data-form="login">
          <div class="brand">
            <div class="brand-mark">${icon("scan-line")}</div>
            <div>
              <h1 class="brand-title">입시 전자출결</h1>
              <p class="brand-subtitle">관리자 데모</p>
            </div>
          </div>
          <div class="field-stack">
            ${state.loginError ? `<div class="alert alert-error">${esc(state.loginError)}</div>` : ""}
            <div class="field">
              <label for="loginId">로그인 ID</label>
              <input id="loginId" name="loginId" autocomplete="username" value="hanbit-admin">
            </div>
            <div class="field">
              <label for="password">비밀번호</label>
              <input id="password" name="password" type="password" autocomplete="current-password" value="demo1234">
            </div>
            <button class="btn btn-primary" type="submit">${icon("log-in")}로그인</button>
            <button class="btn btn-ghost" type="button" data-action="reset-demo">${icon("rotate-ccw")}데모 초기화</button>
          </div>
        </form>
      </section>
      <section class="login-side">
        <div>
          <h2>공통 로그인에서 대학별 관리자 데이터로 연결</h2>
          <p>계정에 연결된 대학 권한을 기준으로 입시 정보, 고사, 고사장, 수험생, 출결 현황이 분리되어 표시됩니다.</p>
        </div>
        <div class="sample-account-grid">
          ${data.users.map((user) => `
            <button class="sample-account" type="button" data-action="fill-login" data-login="${esc(user.loginId)}">
              <strong>${esc(user.name)} · ${esc(user.role)}</strong>
              <span>${esc(user.loginId)} / demo1234</span>
              <span>${esc(universitiesForUser(user).map((item) => item.name).join(", "))}</span>
            </button>
          `).join("")}
        </div>
      </section>
    </main>
  `;
}

function renderUniversitySelect() {
  const user = currentUser();
  return `
    <main class="university-select-shell">
      <section class="university-panel">
        <div class="brand">
          <div class="brand-mark">${icon("school")}</div>
          <div>
            <h1 class="brand-title">대학 선택</h1>
            <p class="brand-subtitle">${esc(user.name)} · ${esc(user.role)}</p>
          </div>
        </div>
        <div class="university-grid">
          ${universitiesForUser(user).map((university) => `
            <button class="university-option" type="button" data-action="select-university" data-id="${esc(university.id)}">
              <strong>${esc(university.name)}</strong>
              <p class="page-meta">${esc(university.code)} · ${esc(university.campus)}</p>
              <span class="pill pill-active">접근 가능</span>
            </button>
          `).join("")}
        </div>
        <div class="btn-row" style="margin-top: 18px;">
          <button class="btn" type="button" data-action="logout">${icon("arrow-left")}로그인으로</button>
        </div>
      </section>
    </main>
  `;
}

function renderAdmin() {
  const user = currentUser();
  const university = currentUniversity();
  const [title, subtitle] = pageInfo[state.view];
  return `
    <main class="admin-shell">
      <aside class="sidebar">
        <div class="brand">
          <div class="brand-mark">${icon("scan-line")}</div>
          <div>
            <h1 class="brand-title">전자출결 관리자</h1>
            <p class="brand-subtitle">${esc(university.name)}</p>
          </div>
        </div>
        <nav class="nav" aria-label="관리자 메뉴">
          ${navItems.map((item) => `
            <button type="button" class="${state.view === item.id ? "active" : ""}" data-action="nav" data-view="${item.id}">
              ${icon(item.icon)}${esc(item.label)}
            </button>
          `).join("")}
        </nav>
        <div class="sidebar-footer">
          <span>${esc(user.name)} · ${esc(user.role)}</span>
          <span>university_id: ${esc(university.id)}</span>
        </div>
      </aside>
      <section class="main">
        <header class="topbar">
          <div class="topbar-left">
            <h2 class="page-title">${esc(title)}</h2>
            <p class="page-meta">${esc(subtitle)}</p>
          </div>
          <div class="topbar-actions">
            ${renderUniversitySwitcher(user)}
            <button class="btn btn-icon" type="button" data-action="reset-demo" title="데모 초기화" aria-label="데모 초기화">${icon("rotate-ccw")}</button>
            <button class="btn btn-icon" type="button" data-action="logout" title="로그아웃" aria-label="로그아웃">${icon("log-out")}</button>
          </div>
        </header>
        <div class="content">
          ${renderView()}
        </div>
      </section>
    </main>
    ${state.toast ? `<div class="toast">${esc(state.toast)}</div>` : ""}
  `;
}

function renderUniversitySwitcher(user) {
  const universities = universitiesForUser(user);
  if (universities.length <= 1) {
    return `<span class="pill pill-active">${esc(currentUniversity().name)}</span>`;
  }
  return `
    <select data-action="switch-university" aria-label="현재 대학">
      ${universities.map((university) => `
        <option value="${esc(university.id)}" ${university.id === state.currentUniversityId ? "selected" : ""}>${esc(university.name)}</option>
      `).join("")}
    </select>
  `;
}

function renderView() {
  return {
    dashboard: renderDashboard,
    admissions: renderAdmissions,
    exams: renderExams,
    rooms: renderRooms,
    applicants: renderApplicants,
    attendance: renderAttendance,
    accounts: renderAccounts,
    codes: renderCodes
  }[state.view]();
}

function renderDashboard() {
  const exams = scopedRows("exams");
  const rooms = scopedRows("rooms");
  const applicants = scopedRows("applicants");
  const logs = scopedRows("attendanceLogs").slice(0, 6);
  const present = applicants.filter((item) => item.status === "출석" || item.status === "관리자 확인 완료").length;
  const needsCheck = applicants.filter((item) => item.status === "본인 확인 필요").length;
  const progress = applicants.length ? Math.round((present / applicants.length) * 100) : 0;
  const byStatus = statusOptions.map((status) => ({
    status,
    count: applicants.filter((item) => item.status === status).length
  }));

  return `
    <div class="metrics">
      ${metric("등록 고사", exams.length, "사용 중 고사 기준", "calendar-days")}
      ${metric("고사장", rooms.length, "배정 가능 장소", "building-2")}
      ${metric("수험생", applicants.length, "현재 대학 데이터", "users")}
      ${metric("출결 진행률", `${progress}%`, `확인 필요 ${needsCheck}건`, "activity")}
    </div>
    <div class="grid-2">
      <section class="section">
        <div class="section-header">
          <div>
            <h3 class="section-title">고사별 출결 현황</h3>
            <p class="section-subtitle">현재 선택 대학 기준</p>
          </div>
          <button class="btn" type="button" data-action="nav" data-view="attendance">${icon("clipboard-check")}출결 현황</button>
        </div>
        <div class="section-body table-wrap">
          <table>
            <thead>
              <tr>
                <th>고사명</th>
                <th>일시</th>
                <th>전형</th>
                <th>모집단위</th>
                <th>인원</th>
                <th>진행률</th>
              </tr>
            </thead>
            <tbody>
              ${exams.map((exam) => {
                const rows = applicants.filter((item) => item.examId === exam.id);
                const done = rows.filter((item) => item.status !== "대기").length;
                const percent = rows.length ? Math.round((done / rows.length) * 100) : 0;
                return `
                  <tr>
                    <td>${esc(exam.name)}</td>
                    <td>${esc(exam.date)} ${esc(exam.startTime)}</td>
                    <td>${esc(exam.admissionType)}</td>
                    <td>${esc(exam.unit)}</td>
                    <td>${rows.length}</td>
                    <td>
                      <div class="progress" aria-label="진행률 ${percent}%"><span style="width: ${percent}%"></span></div>
                    </td>
                  </tr>
                `;
              }).join("") || `<tr><td colspan="6" class="empty">등록된 고사가 없습니다.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
      <section class="section">
        <div class="section-header">
          <div>
            <h3 class="section-title">상태 요약</h3>
            <p class="section-subtitle">출결 코드 기준</p>
          </div>
        </div>
        <div class="section-body">
          <table>
            <thead>
              <tr>
                <th>상태</th>
                <th>건수</th>
              </tr>
            </thead>
            <tbody>
              ${byStatus.map((row) => `
                <tr>
                  <td>${statusPill(row.status)}</td>
                  <td>${row.count}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">최근 출결 변경 이력</h3>
          <p class="section-subtitle">개인정보 접근 및 상태 변경 감사 로그</p>
        </div>
      </div>
      <div class="section-body table-wrap">
        ${renderLogTable(logs)}
      </div>
    </section>
  `;
}

function metric(label, value, note, iconName) {
  return `
    <div class="metric">
      <div class="metric-label"><span>${esc(label)}</span>${icon(iconName)}</div>
      <div class="metric-value">${esc(value)}</div>
      <div class="metric-note">${esc(note)}</div>
    </div>
  `;
}

function renderAdmissions() {
  const filter = state.filters.admissions;
  const rows = applySearch(scopedRows("admissions"), filter.search, ["category", "year", "campus", "period", "admissionType", "unit", "major"]);
  const editing = data.admissions.find((row) => row.id === state.editing.admissions);
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">${editing ? "입시 정보 수정" : "입시 정보 등록"}</h3>
          <p class="section-subtitle">현재 대학: ${esc(currentUniversity().name)}</p>
        </div>
      </div>
      <div class="section-body">
        <form class="form-grid" data-form="admission">
          <input type="hidden" name="id" value="${esc(editing?.id ?? "")}">
          ${field("category", "구분", input("category", editing?.category ?? "모집단위"))}
          ${field("year", "학년도", input("year", editing?.year ?? "2026"))}
          ${field("campus", "캠퍼스", input("campus", editing?.campus ?? currentUniversity().campus))}
          ${field("period", "모집시기", select("period", ["수시", "정시", "추가"], editing?.period ?? "수시"))}
          ${field("admissionType", "전형", input("admissionType", editing?.admissionType ?? ""))}
          ${field("unit", "모집단위", input("unit", editing?.unit ?? ""))}
          ${field("major", "전공/학과", input("major", editing?.major ?? ""))}
          ${field("quota", "모집 인원", input("quota", editing?.quota ?? "", "number"))}
          <label class="checkbox-field"><input type="checkbox" name="isActive" ${editing?.isActive === false ? "" : "checked"}> 사용</label>
          <div class="btn-row full">
            <button class="btn btn-primary" type="submit">${icon("save")}저장</button>
            ${editing ? `<button class="btn" type="button" data-action="cancel-edit" data-collection="admissions">${icon("x")}취소</button>` : ""}
          </div>
        </form>
      </div>
    </section>
    <section class="section">
      ${listHeader("입시 기본 정보 목록", "admissions", rows.length)}
      <div class="section-body">
        ${filterBar("admissions", "학년도, 전형, 모집단위 검색")}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>구분</th>
                <th>학년도</th>
                <th>캠퍼스</th>
                <th>모집시기</th>
                <th>전형</th>
                <th>모집단위</th>
                <th>전공/학과</th>
                <th>인원</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${esc(row.category)}</td>
                  <td>${esc(row.year)}</td>
                  <td>${esc(row.campus)}</td>
                  <td>${esc(row.period)}</td>
                  <td>${esc(row.admissionType)}</td>
                  <td>${esc(row.unit)}</td>
                  <td>${esc(row.major)}</td>
                  <td>${esc(row.quota)}</td>
                  <td>${activePill(row.isActive)}</td>
                  <td>${rowActions("admissions", row.id)}</td>
                </tr>
              `).join("") || emptyRow(10)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderExams() {
  const filter = state.filters.exams;
  const rows = applySearch(scopedRows("exams"), filter.search, ["year", "period", "admissionType", "unit", "name", "examType", "campus"]);
  const editing = data.exams.find((row) => row.id === state.editing.exams);
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">${editing ? "고사 수정" : "고사 등록"}</h3>
          <p class="section-subtitle">입시 기본 정보와 연결되는 출결 체크 단위</p>
        </div>
      </div>
      <div class="section-body">
        <form class="form-grid" data-form="exam">
          <input type="hidden" name="id" value="${esc(editing?.id ?? "")}">
          ${field("year", "학년도", input("year", editing?.year ?? "2026"))}
          ${field("period", "모집시기", select("period", ["수시", "정시", "추가"], editing?.period ?? "수시"))}
          ${field("admissionType", "전형", input("admissionType", editing?.admissionType ?? ""))}
          ${field("unit", "모집단위", input("unit", editing?.unit ?? ""))}
          ${field("name", "고사명", input("name", editing?.name ?? ""), "wide")}
          ${field("date", "고사일", input("date", editing?.date ?? "2026-10-18", "date"))}
          ${field("startTime", "시작", input("startTime", editing?.startTime ?? "09:00", "time"))}
          ${field("endTime", "종료", input("endTime", editing?.endTime ?? "12:00", "time"))}
          ${field("examType", "고사 유형", select("examType", ["면접", "실기", "논술", "필기", "기타"], editing?.examType ?? "면접"))}
          ${field("campus", "캠퍼스", input("campus", editing?.campus ?? currentUniversity().campus))}
          <label class="checkbox-field"><input type="checkbox" name="isActive" ${editing?.isActive === false ? "" : "checked"}> 사용</label>
          <div class="btn-row full">
            <button class="btn btn-primary" type="submit">${icon("save")}저장</button>
            ${editing ? `<button class="btn" type="button" data-action="cancel-edit" data-collection="exams">${icon("x")}취소</button>` : ""}
          </div>
        </form>
      </div>
    </section>
    <section class="section">
      ${listHeader("고사 목록", "exams", rows.length)}
      <div class="section-body">
        ${filterBar("exams", "고사명, 전형, 모집단위 검색")}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>고사명</th>
                <th>일자</th>
                <th>시간</th>
                <th>모집시기</th>
                <th>전형</th>
                <th>모집단위</th>
                <th>유형</th>
                <th>캠퍼스</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${esc(row.name)}</td>
                  <td>${esc(row.date)}</td>
                  <td>${esc(row.startTime)}-${esc(row.endTime)}</td>
                  <td>${esc(row.period)}</td>
                  <td>${esc(row.admissionType)}</td>
                  <td>${esc(row.unit)}</td>
                  <td>${esc(row.examType)}</td>
                  <td>${esc(row.campus)}</td>
                  <td>${activePill(row.isActive)}</td>
                  <td>${rowActions("exams", row.id)}</td>
                </tr>
              `).join("") || emptyRow(10)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderRooms() {
  const filter = state.filters.rooms;
  const exams = scopedRows("exams");
  const rows = applySearch(scopedRows("rooms"), filter.search, ["building", "floor", "roomNo", "name", "operator"]);
  const editing = data.rooms.find((row) => row.id === state.editing.rooms);
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">${editing ? "고사장 수정" : "고사장 등록"}</h3>
          <p class="section-subtitle">고사별 출결 체크 장소와 담당 운영자</p>
        </div>
      </div>
      <div class="section-body">
        <form class="form-grid" data-form="room">
          <input type="hidden" name="id" value="${esc(editing?.id ?? "")}">
          ${field("examId", "고사", `<select name="examId" required>${selectFromRows(exams, "id", (exam) => exam.name, editing?.examId ?? "", "고사 선택")}</select>`, "wide")}
          ${field("building", "건물명", input("building", editing?.building ?? ""))}
          ${field("floor", "층", input("floor", editing?.floor ?? ""))}
          ${field("roomNo", "호실", input("roomNo", editing?.roomNo ?? ""))}
          ${field("name", "고사장명", input("name", editing?.name ?? ""))}
          ${field("capacity", "수용 인원", input("capacity", editing?.capacity ?? "", "number"))}
          ${field("operator", "담당 운영자", input("operator", editing?.operator ?? ""))}
          <label class="checkbox-field"><input type="checkbox" name="isActive" ${editing?.isActive === false ? "" : "checked"}> 사용</label>
          <div class="btn-row full">
            <button class="btn btn-primary" type="submit">${icon("save")}저장</button>
            ${editing ? `<button class="btn" type="button" data-action="cancel-edit" data-collection="rooms">${icon("x")}취소</button>` : ""}
          </div>
        </form>
      </div>
    </section>
    <section class="section">
      ${listHeader("고사장 목록", "rooms", rows.length)}
      <div class="section-body">
        ${filterBar("rooms", "건물, 고사장, 담당자 검색")}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>고사</th>
                <th>고사장</th>
                <th>건물</th>
                <th>층</th>
                <th>호실</th>
                <th>수용</th>
                <th>담당자</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${esc(examName(row.examId))}</td>
                  <td>${esc(row.name)}</td>
                  <td>${esc(row.building)}</td>
                  <td>${esc(row.floor)}</td>
                  <td>${esc(row.roomNo)}</td>
                  <td>${esc(row.capacity)}</td>
                  <td>${esc(row.operator)}</td>
                  <td>${activePill(row.isActive)}</td>
                  <td>${rowActions("rooms", row.id)}</td>
                </tr>
              `).join("") || emptyRow(9)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderApplicants() {
  const filter = state.filters.applicants;
  const exams = scopedRows("exams");
  const rooms = scopedRows("rooms");
  const rows = applySearch(scopedRows("applicants"), filter.search, ["applicantNo", "name", "period", "admissionType", "unit", "status", "note"]);
  const editing = data.applicants.find((row) => row.id === state.editing.applicants);
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">${editing ? "수험생 수정" : "수험생 등록"}</h3>
          <p class="section-subtitle">고사 및 고사장 배정 데이터</p>
        </div>
      </div>
      <div class="section-body">
        <form class="form-grid" data-form="applicant">
          <input type="hidden" name="id" value="${esc(editing?.id ?? "")}">
          ${field("applicantNo", "수험번호", input("applicantNo", editing?.applicantNo ?? ""))}
          ${field("name", "성명", input("name", editing?.name ?? ""))}
          ${field("birth", "생년월일", input("birth", editing?.birth ?? "2007-01-01", "date"))}
          ${field("year", "학년도", input("year", editing?.year ?? "2026"))}
          ${field("period", "모집시기", select("period", ["수시", "정시", "추가"], editing?.period ?? "수시"))}
          ${field("admissionType", "전형", input("admissionType", editing?.admissionType ?? ""))}
          ${field("unit", "모집단위", input("unit", editing?.unit ?? ""))}
          ${field("examId", "배정 고사", `<select name="examId" required>${selectFromRows(exams, "id", (exam) => exam.name, editing?.examId ?? "", "고사 선택")}</select>`)}
          ${field("roomId", "배정 고사장", `<select name="roomId" required>${selectFromRows(rooms, "id", (room) => roomName(room.id), editing?.roomId ?? "", "고사장 선택")}</select>`)}
          ${field("status", "출결 상태", select("status", statusOptions, editing?.status ?? "대기"))}
          ${field("note", "비고", input("note", editing?.note ?? "", "text", false), "wide")}
          <div class="btn-row full">
            <button class="btn btn-primary" type="submit">${icon("save")}저장</button>
            ${editing ? `<button class="btn" type="button" data-action="cancel-edit" data-collection="applicants">${icon("x")}취소</button>` : ""}
          </div>
        </form>
      </div>
    </section>
    <section class="section">
      ${listHeader("수험생 목록", "applicants", rows.length)}
      <div class="section-body">
        ${filterBar("applicants", "수험번호, 성명, 전형 검색")}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>수험번호</th>
                <th>성명</th>
                <th>생년월일</th>
                <th>모집시기</th>
                <th>전형</th>
                <th>모집단위</th>
                <th>고사</th>
                <th>고사장</th>
                <th>출결</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${esc(row.applicantNo)}</td>
                  <td>${esc(row.name)}</td>
                  <td>${esc(row.birth)}</td>
                  <td>${esc(row.period)}</td>
                  <td>${esc(row.admissionType)}</td>
                  <td>${esc(row.unit)}</td>
                  <td>${esc(examName(row.examId))}</td>
                  <td>${esc(roomName(row.roomId))}</td>
                  <td>${statusPill(row.status)}</td>
                  <td>${rowActions("applicants", row.id, false)}</td>
                </tr>
              `).join("") || emptyRow(10)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderAttendance() {
  const filter = state.filters.attendance;
  const exams = scopedRows("exams");
  const rooms = scopedRows("rooms");
  let rows = scopedRows("applicants");
  if (filter.examId) rows = rows.filter((row) => row.examId === filter.examId);
  if (filter.roomId) rows = rows.filter((row) => row.roomId === filter.roomId);
  if (filter.status) rows = rows.filter((row) => row.status === filter.status);
  rows = applySearch(rows, filter.search, ["applicantNo", "name", "admissionType", "unit", "status", "note"]);
  const logs = scopedRows("attendanceLogs");
  const counts = statusOptions.map((status) => ({
    status,
    count: rows.filter((row) => row.status === status).length
  }));

  return `
    <div class="metrics">
      ${counts.slice(0, 4).map((row) => metric(row.status, row.count, "필터 결과 기준", "badge-check")).join("")}
    </div>
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">출결 필터</h3>
          <p class="section-subtitle">학년도, 전형, 고사, 고사장 기준 확장 가능</p>
        </div>
        <button class="btn" type="button" data-action="export" data-export="attendance">${icon("download")}CSV</button>
      </div>
      <div class="section-body">
        <div class="filters">
          <div class="field">
            <label>고사</label>
            <select data-filter-scope="attendance" data-filter="examId">
              ${selectFromRows(exams, "id", (exam) => exam.name, filter.examId ?? "", "전체")}
            </select>
          </div>
          <div class="field">
            <label>고사장</label>
            <select data-filter-scope="attendance" data-filter="roomId">
              ${selectFromRows(rooms, "id", (room) => roomName(room.id), filter.roomId ?? "", "전체")}
            </select>
          </div>
          <div class="field">
            <label>출결 상태</label>
            <select data-filter-scope="attendance" data-filter="status">
              ${selectOptions(statusOptions, filter.status ?? "", "전체")}
            </select>
          </div>
          <div class="field wide">
            <label>검색</label>
            <input data-filter-scope="attendance" data-filter="search" value="${esc(filter.search ?? "")}" placeholder="수험번호, 성명, 모집단위 검색">
          </div>
        </div>
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">수험생별 출결 상태</h3>
          <p class="section-subtitle">상태 변경 시 이력이 즉시 추가됩니다.</p>
        </div>
      </div>
      <div class="section-body table-wrap">
        <table>
          <thead>
            <tr>
              <th>수험번호</th>
              <th>성명</th>
              <th>전형</th>
              <th>모집단위</th>
              <th>고사</th>
              <th>고사장</th>
              <th>현재 상태</th>
              <th>변경</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((row) => `
              <tr>
                <td>${esc(row.applicantNo)}</td>
                <td>${esc(row.name)}</td>
                <td>${esc(row.admissionType)}</td>
                <td>${esc(row.unit)}</td>
                <td>${esc(examName(row.examId))}</td>
                <td>${esc(roomName(row.roomId))}</td>
                <td>${statusPill(row.status)}</td>
                <td>
                  <div class="attendance-control">
                    <select id="status-${esc(row.id)}">${selectOptions(statusOptions, row.status)}</select>
                    <input id="reason-${esc(row.id)}" placeholder="변경 사유">
                    <button class="btn btn-icon" type="button" title="적용" aria-label="적용" data-action="update-attendance" data-id="${esc(row.id)}">${icon("check")}</button>
                  </div>
                </td>
              </tr>
            `).join("") || emptyRow(8)}
          </tbody>
        </table>
      </div>
    </section>
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">출결 변경 이력</h3>
          <p class="section-subtitle">감사 로그 예시</p>
        </div>
      </div>
      <div class="section-body table-wrap">
        ${renderLogTable(logs)}
      </div>
    </section>
  `;
}

function renderAccounts() {
  const filter = state.filters.accounts;
  const rows = applySearch(data.users.filter((user) => user.universities.includes(state.currentUniversityId)), filter.search, ["loginId", "name", "email", "phone", "role"]);
  const editing = data.users.find((row) => row.id === state.editing.accounts);
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">${editing ? "계정 수정" : "계정 등록"}</h3>
          <p class="section-subtitle">등록 계정은 현재 대학 권한을 가집니다.</p>
        </div>
      </div>
      <div class="section-body">
        <form class="form-grid" data-form="account">
          <input type="hidden" name="id" value="${esc(editing?.id ?? "")}">
          ${field("loginId", "로그인 ID", input("loginId", editing?.loginId ?? ""))}
          ${field("name", "이름", input("name", editing?.name ?? ""))}
          ${field("email", "이메일", input("email", editing?.email ?? "", "email"))}
          ${field("phone", "휴대폰 번호", input("phone", editing?.phone ?? ""))}
          ${field("role", "역할", select("role", ["시스템 관리자", "대학 관리자", "고사 운영자"], editing?.role ?? "대학 관리자"))}
          <label class="checkbox-field"><input type="checkbox" name="isActive" ${editing?.isActive === false ? "" : "checked"}> 사용</label>
          <div class="btn-row full">
            <button class="btn btn-primary" type="submit">${icon("save")}저장</button>
            ${editing ? `<button class="btn" type="button" data-action="cancel-edit" data-collection="accounts">${icon("x")}취소</button>` : ""}
          </div>
        </form>
      </div>
    </section>
    <section class="section">
      ${listHeader("계정 목록", "accounts", rows.length)}
      <div class="section-body">
        ${filterBar("accounts", "로그인 ID, 이름, 역할 검색")}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>로그인 ID</th>
                <th>이름</th>
                <th>이메일</th>
                <th>휴대폰</th>
                <th>역할</th>
                <th>연결 대학</th>
                <th>마지막 로그인</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${esc(row.loginId)}</td>
                  <td>${esc(row.name)}</td>
                  <td>${esc(row.email)}</td>
                  <td>${esc(row.phone)}</td>
                  <td>${esc(row.role)}</td>
                  <td>${esc(row.universities.map((id) => data.universities.find((item) => item.id === id)?.name).filter(Boolean).join(", "))}</td>
                  <td>${esc(row.lastLogin ?? "-")}</td>
                  <td>${activePill(row.isActive)}</td>
                  <td>${rowActions("accounts", row.id)}</td>
                </tr>
              `).join("") || emptyRow(9)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function renderCodes() {
  const filter = state.filters.codes;
  const rows = applySearch(scopedCodes(), filter.search, ["category", "code", "name", "scope"]);
  const editing = data.codes.find((row) => row.id === state.editing.codes);
  return `
    <section class="section">
      <div class="section-header">
        <div>
          <h3 class="section-title">${editing ? "코드 수정" : "코드 등록"}</h3>
          <p class="section-subtitle">전체 공통 코드와 대학별 코드를 함께 조회합니다.</p>
        </div>
      </div>
      <div class="section-body">
        <form class="form-grid" data-form="code">
          <input type="hidden" name="id" value="${esc(editing?.id ?? "")}">
          ${field("category", "분류", input("category", editing?.category ?? ""))}
          ${field("code", "코드", input("code", editing?.code ?? ""))}
          ${field("name", "코드명", input("name", editing?.name ?? ""))}
          ${field("scope", "범위", select("scope", ["대학별", "전체 공통"], editing?.scope ?? "대학별"))}
          <label class="checkbox-field"><input type="checkbox" name="isActive" ${editing?.isActive === false ? "" : "checked"}> 사용</label>
          <div class="btn-row full">
            <button class="btn btn-primary" type="submit">${icon("save")}저장</button>
            ${editing ? `<button class="btn" type="button" data-action="cancel-edit" data-collection="codes">${icon("x")}취소</button>` : ""}
          </div>
        </form>
      </div>
    </section>
    <section class="section">
      ${listHeader("코드 목록", "codes", rows.length)}
      <div class="section-body">
        ${filterBar("codes", "분류, 코드, 코드명 검색")}
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>분류</th>
                <th>코드</th>
                <th>코드명</th>
                <th>범위</th>
                <th>대학 구분</th>
                <th>상태</th>
                <th>관리</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((row) => `
                <tr>
                  <td>${esc(row.category)}</td>
                  <td>${esc(row.code)}</td>
                  <td>${esc(row.name)}</td>
                  <td>${esc(row.scope)}</td>
                  <td>${esc(row.universityId === "common" ? "common" : currentUniversity().id)}</td>
                  <td>${activePill(row.isActive)}</td>
                  <td>${rowActions("codes", row.id)}</td>
                </tr>
              `).join("") || emptyRow(7)}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;
}

function field(name, label, control, extraClass = "") {
  return `
    <div class="field ${extraClass}">
      <label for="${esc(name)}">${esc(label)}</label>
      ${control}
    </div>
  `;
}

function input(name, value = "", type = "text", required = true) {
  return `<input id="${esc(name)}" name="${esc(name)}" type="${esc(type)}" value="${esc(value)}" ${required ? "required" : ""}>`;
}

function select(name, options, selected) {
  return `<select id="${esc(name)}" name="${esc(name)}" required>${selectOptions(options, selected)}</select>`;
}

function filterBar(scope, placeholder) {
  const value = state.filters[scope]?.search ?? "";
  return `
    <div class="filters compact" style="margin-bottom: 12px;">
      <div class="field" style="grid-column: span 2;">
        <label>검색</label>
        <input data-filter-scope="${esc(scope)}" data-filter="search" value="${esc(value)}" placeholder="${esc(placeholder)}">
      </div>
    </div>
  `;
}

function listHeader(title, exportType, count) {
  return `
    <div class="section-header">
      <div>
        <h3 class="section-title">${esc(title)}</h3>
        <p class="section-subtitle">${count}건</p>
      </div>
      <button class="btn" type="button" data-action="export" data-export="${esc(exportType)}">${icon("download")}CSV</button>
    </div>
  `;
}

function rowActions(collection, id, canToggle = true) {
  return `
    <div class="row-actions">
      <button class="btn btn-icon" type="button" title="수정" aria-label="수정" data-action="edit-row" data-collection="${esc(collection)}" data-id="${esc(id)}">${icon("pencil")}</button>
      ${canToggle ? `<button class="btn btn-icon" type="button" title="사용 여부 변경" aria-label="사용 여부 변경" data-action="toggle-active" data-collection="${esc(collection)}" data-id="${esc(id)}">${icon("power")}</button>` : ""}
    </div>
  `;
}

function emptyRow(colspan) {
  return `<tr><td colspan="${colspan}" class="empty">표시할 데이터가 없습니다.</td></tr>`;
}

function applySearch(rows, keyword, keys) {
  const query = (keyword ?? "").trim().toLowerCase();
  if (!query) return rows;
  return rows.filter((row) => keys.some((key) => String(row[key] ?? "").toLowerCase().includes(query)));
}

function renderLogTable(logs) {
  return `
    <table>
      <thead>
        <tr>
          <th>일시</th>
          <th>수험번호</th>
          <th>성명</th>
          <th>변경 전</th>
          <th>변경 후</th>
          <th>사유</th>
          <th>변경자</th>
        </tr>
      </thead>
      <tbody>
        ${logs.map((log) => `
          <tr>
            <td>${esc(log.changedAt)}</td>
            <td>${esc(log.applicantNo)}</td>
            <td>${esc(log.applicantName)}</td>
            <td>${statusPill(log.from)}</td>
            <td>${statusPill(log.to)}</td>
            <td>${esc(log.reason)}</td>
            <td>${esc(log.changedBy)}</td>
          </tr>
        `).join("") || emptyRow(7)}
      </tbody>
    </table>
  `;
}

function handleLogin(form) {
  const formData = new FormData(form);
  const loginId = formData.get("loginId")?.trim();
  const password = formData.get("password")?.trim();
  const user = data.users.find((item) => item.loginId === loginId && item.password === password);
  if (!user) {
    state.loginError = "로그인 ID 또는 비밀번호를 확인하세요.";
    render();
    return;
  }
  if (!user.isActive) {
    state.loginError = "비활성 계정입니다.";
    render();
    return;
  }
  const availableUniversities = universitiesForUser(user);
  if (!availableUniversities.length) {
    state.loginError = "연결된 대학 권한이 없습니다.";
    render();
    return;
  }
  user.lastLogin = "2026-06-23 13:50";
  saveData();
  state.currentUserId = user.id;
  state.loginError = "";
  if (availableUniversities.length === 1) {
    enterAdmin(availableUniversities[0].id);
  } else {
    state.screen = "university";
    render();
  }
}

function enterAdmin(universityId) {
  state.currentUniversityId = universityId;
  state.screen = "admin";
  state.view = "dashboard";
  state.editing = {};
  render();
}

function formValue(form, key) {
  return new FormData(form).get(key)?.toString().trim() ?? "";
}

function handleRecordForm(type, form) {
  if (type === "admission") {
    const id = formValue(form, "id") || uid("adm");
    collectionUpsert("admissions", {
      id,
      universityId: state.currentUniversityId,
      category: formValue(form, "category"),
      year: formValue(form, "year"),
      campus: formValue(form, "campus"),
      period: formValue(form, "period"),
      admissionType: formValue(form, "admissionType"),
      unit: formValue(form, "unit"),
      major: formValue(form, "major"),
      quota: Number(formValue(form, "quota") || 0),
      isActive: new FormData(form).has("isActive")
    });
    state.editing.admissions = null;
    state.view = "admissions";
    notify("입시 기본 정보가 저장되었습니다.");
    return;
  }

  if (type === "exam") {
    const id = formValue(form, "id") || uid("exam");
    collectionUpsert("exams", {
      id,
      universityId: state.currentUniversityId,
      year: formValue(form, "year"),
      period: formValue(form, "period"),
      admissionType: formValue(form, "admissionType"),
      unit: formValue(form, "unit"),
      name: formValue(form, "name"),
      date: formValue(form, "date"),
      startTime: formValue(form, "startTime"),
      endTime: formValue(form, "endTime"),
      examType: formValue(form, "examType"),
      campus: formValue(form, "campus"),
      isActive: new FormData(form).has("isActive")
    });
    state.editing.exams = null;
    state.view = "exams";
    notify("고사 정보가 저장되었습니다.");
    return;
  }

  if (type === "room") {
    const id = formValue(form, "id") || uid("room");
    collectionUpsert("rooms", {
      id,
      universityId: state.currentUniversityId,
      examId: formValue(form, "examId"),
      building: formValue(form, "building"),
      floor: formValue(form, "floor"),
      roomNo: formValue(form, "roomNo"),
      name: formValue(form, "name"),
      capacity: Number(formValue(form, "capacity") || 0),
      operator: formValue(form, "operator"),
      isActive: new FormData(form).has("isActive")
    });
    state.editing.rooms = null;
    state.view = "rooms";
    notify("고사장 정보가 저장되었습니다.");
    return;
  }

  if (type === "applicant") {
    const id = formValue(form, "id") || uid("app");
    collectionUpsert("applicants", {
      id,
      universityId: state.currentUniversityId,
      applicantNo: formValue(form, "applicantNo"),
      name: formValue(form, "name"),
      birth: formValue(form, "birth"),
      year: formValue(form, "year"),
      period: formValue(form, "period"),
      admissionType: formValue(form, "admissionType"),
      unit: formValue(form, "unit"),
      examId: formValue(form, "examId"),
      roomId: formValue(form, "roomId"),
      status: formValue(form, "status"),
      note: formValue(form, "note")
    });
    state.editing.applicants = null;
    state.view = "applicants";
    notify("수험생 정보가 저장되었습니다.");
    return;
  }

  if (type === "account") {
    const id = formValue(form, "id") || uid("user");
    const existing = data.users.find((user) => user.id === id);
    collectionUpsert("users", {
      id,
      loginId: formValue(form, "loginId"),
      password: existing?.password ?? "demo1234",
      name: formValue(form, "name"),
      email: formValue(form, "email"),
      phone: formValue(form, "phone"),
      role: formValue(form, "role"),
      universities: Array.from(new Set([...(existing?.universities ?? []), state.currentUniversityId])),
      isActive: new FormData(form).has("isActive"),
      lastLogin: existing?.lastLogin ?? "-"
    });
    state.editing.accounts = null;
    state.view = "accounts";
    notify("계정 정보가 저장되었습니다.");
    return;
  }

  if (type === "code") {
    const scope = formValue(form, "scope");
    const id = formValue(form, "id") || uid("code");
    collectionUpsert("codes", {
      id,
      universityId: scope === "전체 공통" ? "common" : state.currentUniversityId,
      category: formValue(form, "category"),
      code: formValue(form, "code"),
      name: formValue(form, "name"),
      scope,
      isActive: new FormData(form).has("isActive")
    });
    state.editing.codes = null;
    state.view = "codes";
    notify("코드 정보가 저장되었습니다.");
  }
}

function updateAttendance(applicantId) {
  const applicant = data.applicants.find((item) => item.id === applicantId && item.universityId === state.currentUniversityId);
  if (!applicant) return;
  const nextStatus = document.querySelector(`#status-${CSS.escape(applicantId)}`)?.value;
  const reason = document.querySelector(`#reason-${CSS.escape(applicantId)}`)?.value.trim() || "관리자 수동 변경";
  if (!nextStatus || nextStatus === applicant.status) {
    notify("변경할 출결 상태를 선택하세요.");
    return;
  }
  const previousStatus = applicant.status;
  applicant.status = nextStatus;
  data.attendanceLogs.unshift({
    id: uid("log"),
    universityId: state.currentUniversityId,
    applicantNo: applicant.applicantNo,
    applicantName: applicant.name,
    from: previousStatus,
    to: nextStatus,
    reason,
    changedBy: currentUser().name,
    changedAt: "2026-06-23 13:50"
  });
  saveData();
  notify("출결 상태가 변경되었습니다.");
}

function exportRows(type) {
  let rows = [];
  let filename = `${type}.csv`;
  if (type === "attendance") {
    rows = scopedRows("applicants").map((row) => ({
      university_id: row.universityId,
      applicant_no: row.applicantNo,
      name: row.name,
      admission_type: row.admissionType,
      unit: row.unit,
      exam: examName(row.examId),
      room: roomName(row.roomId),
      status: row.status,
      note: row.note
    }));
  } else if (type === "accounts") {
    rows = data.users
      .filter((user) => user.universities.includes(state.currentUniversityId))
      .map(({ password, ...user }) => user);
  } else if (type === "codes") {
    rows = scopedCodes();
  } else {
    rows = scopedRows(type);
  }
  downloadCsv(filename, rows);
  notify("CSV 다운로드를 시작했습니다.");
}

function downloadCsv(filename, rows) {
  if (!rows.length) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(","),
    ...rows.map((row) => headers.map((key) => csvValue(row[key])).join(","))
  ].join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

function csvValue(value) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

document.addEventListener("submit", (event) => {
  const form = event.target.closest("form");
  if (!form) return;
  event.preventDefault();
  const type = form.dataset.form;
  if (type === "login") {
    handleLogin(form);
  } else {
    handleRecordForm(type, form);
  }
});

document.addEventListener("click", (event) => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;

  if (action === "fill-login") {
    document.querySelector("#loginId").value = target.dataset.login;
    document.querySelector("#password").value = "demo1234";
    return;
  }

  if (action === "select-university") {
    enterAdmin(target.dataset.id);
    return;
  }

  if (action === "logout") {
    state.screen = "login";
    state.currentUserId = null;
    state.currentUniversityId = null;
    state.loginError = "";
    render();
    return;
  }

  if (action === "reset-demo") {
    resetData();
    state.editing = {};
    state.filters = {
      admissions: {},
      exams: {},
      rooms: {},
      applicants: {},
      attendance: {},
      accounts: {},
      codes: {}
    };
    notify("데모 데이터가 초기화되었습니다.");
    return;
  }

  if (action === "nav") {
    state.view = target.dataset.view;
    state.editing = {};
    render();
    return;
  }

  if (action === "edit-row") {
    state.editing[target.dataset.collection] = target.dataset.id;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (action === "cancel-edit") {
    state.editing[target.dataset.collection] = null;
    render();
    return;
  }

  if (action === "toggle-active") {
    const collection = target.dataset.collection === "accounts" ? "users" : target.dataset.collection;
    const row = data[collection].find((item) => item.id === target.dataset.id);
    if (row && "isActive" in row) {
      row.isActive = !row.isActive;
      saveData();
      notify("사용 여부가 변경되었습니다.");
    }
    return;
  }

  if (action === "update-attendance") {
    updateAttendance(target.dataset.id);
    return;
  }

  if (action === "export") {
    exportRows(target.dataset.export);
  }
});

document.addEventListener("change", (event) => {
  const target = event.target;
  if (target.matches("[data-action='switch-university']")) {
    state.currentUniversityId = target.value;
    state.view = "dashboard";
    state.editing = {};
    render();
    return;
  }

  if (target.matches("[data-filter]")) {
    const scope = target.dataset.filterScope;
    const key = target.dataset.filter;
    state.filters[scope][key] = target.value;
    render();
  }
});

document.addEventListener("input", (event) => {
  const target = event.target;
  if (!target.matches("[data-filter]")) return;
  const scope = target.dataset.filterScope;
  const key = target.dataset.filter;
  const selectionStart = target.selectionStart;
  state.filters[scope][key] = target.value;
  render({
    focusSelector: `[data-filter-scope="${CSS.escape(scope)}"][data-filter="${CSS.escape(key)}"]`,
    selectionStart
  });
});

render();
