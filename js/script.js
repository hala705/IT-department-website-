/* =========================================================
   script.js — Shared behavior for every page
   Keep functions small and beginner-friendly.
   Empty fields are omitted — never show placeholder text.
   ========================================================= */

/* Filter state for the doctors page */
let doctorSearchText = "";
let doctorTitleFilter = "";
let doctorSpecFilter = "";

/* Courses page — default Level 2 */
let courseYear = 2;
let courseSemester = 1;
let courseSearchText = "";

/* Schedule page level selector */
let scheduleYear = 2;

/* News page */
let newsCategory = "";

document.addEventListener("DOMContentLoaded", function () {
  highlightActiveLink();
  setupHamburger();
  setupDarkMode();
  setupBackToTop();
  setupFadeIn();

  initHomePage();
  initDoctorsPage();
  initCoursesPage();
  initSchedulePage();
  initNewsPage();
  initContactPage();
  initAboutPage();
});

/* =========================================================
   SHARED UI HELPERS
   ========================================================= */

function highlightActiveLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-links a");

  links.forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

function setupHamburger() {
  const button = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");
  if (!button || !navLinks) return;

  button.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}

function setupDarkMode() {
  const toggle = document.querySelector("#darkModeToggle");
  const saved = localStorage.getItem("darkMode");

  if (saved === "on") {
    document.body.classList.add("dark-mode");
    updateDarkModeIcon(true);
  }

  if (!toggle) return;

  toggle.addEventListener("click", function () {
    toggleDarkMode();
  });
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark ? "on" : "off");
  updateDarkModeIcon(isDark);
}

function updateDarkModeIcon(isDark) {
  const icon = document.querySelector("#darkModeToggle i");
  if (!icon) return;
  icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
}

function setupBackToTop() {
  const button = document.querySelector("#backToTop");
  if (!button) return;

  window.addEventListener("scroll", function () {
    if (window.scrollY > 400) button.classList.add("show");
    else button.classList.remove("show");
  });

  button.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function setupFadeIn() {
  const items = document.querySelectorAll(".fade-in");
  if (!items.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach(function (item) {
    observer.observe(item);
  });
}

function getInitials(name) {
  const cleaned = name
    .replace("أ.د.م.", "")
    .replace("أ.م.د.", "")
    .replace("أ.د.", "")
    .replace("د.", "")
    .replace("أ.", "")
    .trim();
  const parts = cleaned.split(" ");
  if (parts.length >= 2) {
    return parts[0].charAt(0) + parts[1].charAt(0);
  }
  return cleaned.charAt(0) || "?";
}

function hasText(value) {
  return typeof value === "string" && value.trim() !== "";
}

function getBadgeClass(category) {
  if (category === "امتحانات") return "badge-exams";
  if (category === "إعلانات") return "badge-announce";
  if (category === "ندوات") return "badge-seminar";
  if (category === "مؤتمرات") return "badge-conf";
  return "badge-announce";
}

function getTodayArabic() {
  const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
  return days[new Date().getDay()];
}

/* Verified public schedule URL only (empty = no button) */
function getScheduleLink() {
  if (typeof SCHEDULE_URL === "string" && SCHEDULE_URL.trim() !== "") {
    return SCHEDULE_URL.trim();
  }
  return "";
}

/* =========================================================
   HOME PAGE
   ========================================================= */

function initHomePage() {
  const featured = document.querySelector("#featuredDoctors");
  const latest = document.querySelector("#latestNews");
  const counters = document.querySelector("#counters");
  const tuitionHome = document.querySelector("#homeTuition");

  if (featured) renderFeaturedDoctors();
  if (tuitionHome) renderTuitionBlock(tuitionHome);
  if (latest) renderLatestNews();
  if (counters) {
    prepareHomeCounters();
    setupCounters();
  }
}

function prepareHomeCounters() {
  const credits = document.querySelector("#counterCredits");
  const founded = document.querySelector("#counterFounded");
  const years = document.querySelector("#counterYears");
  const docs = document.querySelector("#counterDoctors");
  const yearsSince = new Date().getFullYear() - siteStats.foundedYear;

  if (credits) credits.setAttribute("data-target", String(siteStats.creditHours));
  if (founded) founded.setAttribute("data-target", String(siteStats.foundedYear));
  if (years) years.setAttribute("data-target", String(yearsSince));
  if (docs) docs.setAttribute("data-target", String(siteStats.doctors));
}

/* Featured: طارق first + highlighted, then up to 3 other real staff */
function renderFeaturedDoctors() {
  const container = document.querySelector("#featuredDoctors");
  if (!container) return;

  const realStaff = doctors.filter(function (d) {
    return !d.isDemo;
  });

  const featured = [];
  const first = realStaff.find(function (d) {
    return d.highlight;
  });
  if (first) featured.push(first);

  realStaff.forEach(function (d) {
    if (featured.length >= 4) return;
    if (first && d.id === first.id) return;
    featured.push(d);
  });

  let html = "";
  featured.forEach(function (doctor) {
    html += createDoctorCard(doctor, false);
  });
  container.innerHTML = html;
}

function renderLatestNews() {
  const container = document.querySelector("#latestNews");
  if (!container) return;

  const list = getSortedNews().slice(0, 3);
  let html = "";
  list.forEach(function (item) {
    html += createNewsCard(item);
  });
  container.innerHTML = html;
}

function setupCounters() {
  const section = document.querySelector("#counters");
  if (!section) return;
  let started = false;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !started) {
          started = true;
          animateCounters();
          observer.unobserve(section);
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(section);
}

function animateCounters() {
  const numbers = document.querySelectorAll(".counter-number");

  numbers.forEach(function (el) {
    const target = Number(el.getAttribute("data-target"));
    const duration = 1200;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      el.textContent = Math.floor(progress * target);
      if (progress < 1) requestAnimationFrame(update);
      else el.textContent = target;
    }

    requestAnimationFrame(update);
  });
}

/* =========================================================
   DOCTORS PAGE
   ========================================================= */

function initDoctorsPage() {
  const grid = document.querySelector("#doctorsGrid");
  if (!grid) return;

  fillSpecializationDropdown();
  setupDoctorFilters();
  setupDoctorModalEvents();
  renderDoctors(getOrderedDoctors());
}

function getOrderedDoctors() {
  return doctors.slice();
}

function fillSpecializationDropdown() {
  const wrap = document.querySelector("#specFilterWrap");
  const select = document.querySelector("#specFilter");
  if (!select) return;

  if (!SPECIALIZATIONS.length) {
    if (wrap) wrap.hidden = true;
    else select.hidden = true;
    return;
  }

  if (wrap) wrap.hidden = false;
  SPECIALIZATIONS.forEach(function (spec) {
    const option = document.createElement("option");
    option.value = spec;
    option.textContent = spec;
    select.appendChild(option);
  });
}

function setupDoctorFilters() {
  const searchInput = document.querySelector("#doctorSearch");
  const specSelect = document.querySelector("#specFilter");
  const titleButtons = document.querySelectorAll("#titleFilters .filter-btn");

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      doctorSearchText = searchInput.value.trim();
      applyDoctorFilters();
    });
  }

  if (specSelect) {
    specSelect.addEventListener("change", function () {
      doctorSpecFilter = specSelect.value;
      applyDoctorFilters();
    });
  }

  titleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      titleButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      doctorTitleFilter = btn.getAttribute("data-title") || "";
      applyDoctorFilters();
    });
  });
}

function applyDoctorFilters() {
  renderDoctors(filterDoctors());
}

function filterDoctors() {
  return getOrderedDoctors().filter(function (doctor) {
    const nameMatch =
      doctorSearchText === "" || doctor.name.includes(doctorSearchText);

    const titleMatch =
      doctorTitleFilter === "" || doctor.title === doctorTitleFilter;

    const specMatch =
      doctorSpecFilter === "" || doctor.specialization === doctorSpecFilter;

    return nameMatch && titleMatch && specMatch;
  });
}

function renderDoctors(list) {
  const grid = document.querySelector("#doctorsGrid");
  const empty = document.querySelector("#doctorsEmpty");
  const count = document.querySelector("#doctorsCount");
  if (!grid) return;

  if (count) count.textContent = "عدد النتائج: " + list.length;

  if (list.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    return;
  }

  if (empty) empty.hidden = true;

  let html = "";
  list.forEach(function (doctor) {
    html += createDoctorCard(doctor, true);
  });
  grid.innerHTML = html;

  grid.querySelectorAll("[data-doctor-id]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openModal(Number(btn.getAttribute("data-doctor-id")));
    });
  });
}

function createDoctorCard(doctor, withButton) {
  const buttonHtml = withButton
    ? `<button type="button" class="btn btn-blue btn-sm" data-doctor-id="${doctor.id}">عرض التفاصيل</button>`
    : `<a href="doctors.html" class="btn btn-blue btn-sm">عرض التفاصيل</a>`;

  const cardClass = doctor.highlight
    ? "card doctor-card doctor-card-featured"
    : "card doctor-card";

  const badgeHtml = hasText(doctor.badge)
    ? `<span class="staff-badge">${doctor.badge}</span>`
    : "";

  const titleHtml = hasText(doctor.title)
    ? `<p class="doctor-title">${doctor.title}</p>`
    : "";

  const summaryHtml = hasText(doctor.summary)
    ? `<p class="doctor-summary">${doctor.summary}</p>`
    : "";

  const demoHtml = doctor.isDemo
    ? `<span class="demo-tag">نموذج للعرض</span>`
    : "";

  return `
    <article class="${cardClass}">
      ${badgeHtml}
      ${createAvatarHtml(doctor)}
      <h3>${doctor.name}</h3>
      ${titleHtml}
      ${summaryHtml}
      ${demoHtml}
      ${buttonHtml}
    </article>
  `;
}

function createAvatarHtml(doctor) {
  if (hasText(doctor.photo)) {
    return `<div class="doctor-avatar"><img src="${doctor.photo}" alt="${doctor.name}"></div>`;
  }
  return `<div class="doctor-avatar">${getInitials(doctor.name)}</div>`;
}

/* Modal: show only fields that have real data */
function openModal(id) {
  const doctor = doctors.find(function (d) {
    return d.id === id;
  });
  if (!doctor) return;

  const overlay = document.querySelector("#doctorModal");
  const avatar = document.querySelector("#modalAvatar");
  const nameEl = document.querySelector("#modalName");
  const titleEl = document.querySelector("#modalTitle");
  const roleEl = document.querySelector("#modalRole");
  const coursesBlock = document.querySelector("#modalCoursesBlock");
  const coursesEl = document.querySelector("#modalCourses");

  // Hide optional blocks first
  document.querySelectorAll("[data-modal-field]").forEach(function (el) {
    el.hidden = true;
  });

  if (avatar) {
    avatar.innerHTML = hasText(doctor.photo)
      ? `<img src="${doctor.photo}" alt="${doctor.name}">`
      : getInitials(doctor.name);
  }

  if (nameEl) nameEl.textContent = doctor.name;

  if (titleEl && hasText(doctor.title)) {
    titleEl.textContent = doctor.title;
    titleEl.hidden = false;
  }

  if (roleEl && hasText(doctor.summary)) {
    roleEl.textContent = doctor.summary;
    const roleBlock = roleEl.closest("[data-modal-field]");
    if (roleBlock) roleBlock.hidden = false;
    else roleEl.hidden = false;
  }

  if (coursesBlock && coursesEl) {
    if (doctor.courses && doctor.courses.length) {
      coursesEl.innerHTML = doctor.courses
        .map(function (c) {
          return "<li>" + c + "</li>";
        })
        .join("");
      coursesBlock.hidden = false;
    } else {
      coursesBlock.hidden = true;
    }
  }

  if (overlay) {
    overlay.classList.add("open");
    document.body.style.overflow = "hidden";
  }
}

function closeModal() {
  const overlay = document.querySelector("#doctorModal");
  if (!overlay) return;
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

function setupDoctorModalEvents() {
  const overlay = document.querySelector("#doctorModal");
  const closeBtn = document.querySelector("#modalClose");
  if (!overlay) return;

  if (closeBtn) closeBtn.addEventListener("click", closeModal);

  overlay.addEventListener("click", function (event) {
    if (event.target === overlay) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closeModal();
  });
}

/* =========================================================
   COURSES PAGE
   ========================================================= */

function initCoursesPage() {
  if (!document.querySelector("#coursesList")) return;
  setupCourseFilters();
  renderCourses();
}

function setupCourseFilters() {
  const yearButtons = document.querySelectorAll("#yearTabs .tab-btn");
  const semesterButtons = document.querySelectorAll("#semesterTabs .tab-btn");
  const searchInput = document.querySelector("#courseSearch");

  yearButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      yearButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      courseYear = Number(btn.getAttribute("data-year"));
      renderCourses();
    });
  });

  semesterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      semesterButtons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      courseSemester = Number(btn.getAttribute("data-semester"));
      renderCourses();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      courseSearchText = searchInput.value.trim().toLowerCase();
      renderCourses();
    });
  }
}

function filterCourses() {
  return courses.filter(function (course) {
    const yearMatch = course.year === courseYear;
    const semesterMatch = course.semester === courseSemester;
    const searchMatch =
      courseSearchText === "" ||
      course.name.toLowerCase().includes(courseSearchText) ||
      course.code.toLowerCase().includes(courseSearchText);
    return yearMatch && semesterMatch && searchMatch;
  });
}

function renderCourses() {
  const container = document.querySelector("#coursesList");
  const empty = document.querySelector("#coursesEmpty");
  const emptyText = document.querySelector("#coursesEmptyText");
  const count = document.querySelector("#coursesCount");
  if (!container) return;

  const list = filterCourses();
  if (count) count.textContent = "عدد المقررات: " + list.length;

  if (list.length === 0) {
    container.innerHTML = "";
    if (empty) empty.hidden = false;
    if (emptyText) {
      emptyText.textContent = courseSearchText
        ? "لا توجد مقررات مطابقة لبحثك"
        : "لا توجد مقررات في هذا المستوى حالياً";
    }
    return;
  }

  if (empty) empty.hidden = true;

  let html = "";
  list.forEach(function (course) {
    const notes = hasText(course.notes)
      ? `<p class="course-meta">${course.notes}</p>`
      : "";
    const hall = hasText(course.hall)
      ? `<p class="course-meta"><i class="fa-solid fa-door-open"></i> ${course.hall}</p>`
      : "";
    const hours = course.hours
      ? `<div class="course-hours">${course.hours} ساعات</div>`
      : "";

    html += `
      <article class="card course-item">
        <div class="course-code">${course.code}</div>
        <div>
          <h3>${course.name}</h3>
          <p class="course-meta">
            <i class="fa-solid fa-chalkboard-user"></i>
            ${course.doctor}
          </p>
          ${hall}
          ${notes}
        </div>
        ${hours}
      </article>
    `;
  });

  container.innerHTML = html;
}

/* =========================================================
   SCHEDULE PAGE — level selector + office hours
   ========================================================= */

function initSchedulePage() {
  const scheduleBody = document.querySelector("#scheduleBody");
  const officeBody = document.querySelector("#officeHoursBody");
  if (!scheduleBody && !officeBody) return;

  setupScheduleLevelTabs();
  renderScheduleForLevel();
  if (officeBody) renderOfficeHoursTable();
}

function setupScheduleLevelTabs() {
  const buttons = document.querySelectorAll("#scheduleYearTabs .tab-btn");
  if (!buttons.length) return;

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      scheduleYear = Number(btn.getAttribute("data-year"));
      renderScheduleForLevel();
    });
  });
}

function renderScheduleForLevel() {
  const title = document.querySelector("#scheduleTitle");
  const subtitle = document.querySelector("#scheduleSubtitle");
  const noteBox = document.querySelector("#scheduleLabNote");
  const thead = document.querySelector("#scheduleHead");
  const tbody = document.querySelector("#scheduleBody");
  if (!tbody) return;

  if (title) {
    title.textContent = "جدول المحاضرات – المستوى " + toArabicLevel(scheduleYear);
  }

  if (scheduleYear === 2) {
    if (subtitle) {
      subtitle.textContent = "الفصل الدراسي الأول — من الأحد إلى الخميس";
    }
    if (noteBox) noteBox.hidden = false;
    renderLevel2ScheduleTable(thead, tbody);
  } else {
    if (subtitle) {
      subtitle.textContent = "قائمة المقررات والمحاضرين والقاعات (بدون مواعيد يومية متوفرة)";
    }
    if (noteBox) noteBox.hidden = true;
    renderCourseListAsSchedule(thead, tbody, scheduleYear);
  }
}

function toArabicLevel(n) {
  if (n === 1) return "الأول";
  if (n === 2) return "الثاني";
  if (n === 3) return "الثالث";
  if (n === 4) return "الرابع";
  return String(n);
}

function renderLevel2ScheduleTable(thead, tbody) {
  if (thead) {
    thead.innerHTML = `
      <tr>
        <th>اليوم</th>
        <th>الوقت</th>
        <th>المقرر</th>
        <th>المحاضر</th>
        <th>القاعة</th>
        <th>ملاحظات</th>
      </tr>`;
  }

  const today = getTodayArabic();
  const teachingDays = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس"];
  const rows = schedule.filter(function (row) {
    return row.year === 2;
  });

  let html = "";
  rows.forEach(function (row) {
    const isToday = teachingDays.indexOf(today) !== -1 && row.day === today;
    html += `
      <tr class="${isToday ? "today" : ""}">
        <td>${row.day || ""}</td>
        <td>${row.time || ""}</td>
        <td>${row.course || ""}</td>
        <td>${row.doctor || ""}</td>
        <td>${row.hall || ""}</td>
        <td>${row.notes || ""}</td>
      </tr>`;
  });
  tbody.innerHTML = html;
}

/* Levels without day/time: show course + lecturer + room only */
function renderCourseListAsSchedule(thead, tbody, year) {
  if (thead) {
    thead.innerHTML = `
      <tr>
        <th>المقرر</th>
        <th>الكود</th>
        <th>المحاضر</th>
        <th>القاعة</th>
        <th>ملاحظات</th>
      </tr>`;
  }

  const list = courses.filter(function (c) {
    return c.year === year && c.semester === 1;
  });

  if (!list.length) {
    tbody.innerHTML = `<tr><td colspan="5">لا توجد مقررات معروضة لهذا المستوى حالياً</td></tr>`;
    return;
  }

  let html = "";
  list.forEach(function (c) {
    html += `
      <tr>
        <td>${c.name}</td>
        <td>${c.code}</td>
        <td>${c.doctor || ""}</td>
        <td>${c.hall || ""}</td>
        <td>${c.notes || ""}</td>
      </tr>`;
  });
  tbody.innerHTML = html;
}

/*
  Office hours: show names (طارق first via doctors order).
  If day/time/location exist, show those columns; otherwise
  a single neutral contact note — no invented hours.
*/
function renderOfficeHoursTable() {
  const wrap = document.querySelector("#officeHoursWrap");
  const thead = document.querySelector("#officeHoursHead");
  const tbody = document.querySelector("#officeHoursBody");
  if (!tbody) return;

  const rows = officeHours.slice();
  const anyDetails = rows.some(function (r) {
    return hasText(r.day) || hasText(r.time) || hasText(r.office);
  });

  if (anyDetails) {
    if (thead) {
      thead.innerHTML = `
        <tr>
          <th>عضو هيئة التدريس</th>
          <th>اليوم</th>
          <th>الوقت</th>
          <th>المكتب</th>
        </tr>`;
    }
    let html = "";
    rows.forEach(function (row) {
      html += `
        <tr>
          <td>${row.doctor}</td>
          <td>${row.day || ""}</td>
          <td>${row.time || ""}</td>
          <td>${row.office || ""}</td>
        </tr>`;
    });
    tbody.innerHTML = html;
  } else {
    if (thead) {
      thead.innerHTML = `
        <tr>
          <th>عضو هيئة التدريس</th>
          <th>ملاحظات</th>
        </tr>`;
    }
    let html = "";
    rows.forEach(function (row) {
      html += `
        <tr>
          <td>${row.doctor}</td>
          <td>للتواصل مع عضو هيئة التدريس يرجى مراجعة قسم الحاسب</td>
        </tr>`;
    });
    tbody.innerHTML = html;
  }

  if (wrap) wrap.hidden = false;
}

/* =========================================================
   NEWS PAGE
   ========================================================= */

function initNewsPage() {
  const grid = document.querySelector("#newsGrid");
  const tuitionNews = document.querySelector("#newsTuition");
  if (tuitionNews) renderTuitionBlock(tuitionNews);
  if (!grid) return;

  setupNewsFilters();
  renderNews();
}

function setupNewsFilters() {
  const buttons = document.querySelectorAll("#newsFilters .filter-btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      buttons.forEach(function (b) {
        b.classList.remove("active");
      });
      btn.classList.add("active");
      newsCategory = btn.getAttribute("data-category") || "";
      renderNews();
    });
  });
}

function getSortedNews() {
  return news.slice().sort(function (a, b) {
    // Items without a date sort to the top (important announcements)
    if (!hasText(a.date) && hasText(b.date)) return -1;
    if (hasText(a.date) && !hasText(b.date)) return 1;
    if (!hasText(a.date) && !hasText(b.date)) return a.id - b.id;
    return b.date.localeCompare(a.date);
  });
}

function filterNews() {
  const sorted = getSortedNews();
  if (newsCategory === "") return sorted;
  return sorted.filter(function (item) {
    return item.category === newsCategory;
  });
}

function renderNews() {
  const grid = document.querySelector("#newsGrid");
  const empty = document.querySelector("#newsEmpty");
  const emptyText = document.querySelector("#newsEmptyText");
  const count = document.querySelector("#newsCount");
  if (!grid) return;

  const list = filterNews();
  if (count) count.textContent = "عدد الأخبار: " + list.length;

  if (list.length === 0) {
    grid.innerHTML = "";
    if (empty) empty.hidden = false;
    if (emptyText) {
      emptyText.textContent = "لا توجد أخبار في هذا التصنيف حالياً";
    }
    return;
  }

  if (empty) empty.hidden = true;

  let html = "";
  list.forEach(function (item) {
    html += createNewsCard(item);
  });
  grid.innerHTML = html;
}

function createNewsCard(item) {
  const badgeClass = getBadgeClass(item.category);
  const dateHtml = hasText(item.date)
    ? `<p class="news-date"><i class="fa-regular fa-calendar"></i> ${item.date}</p>`
    : "";

  // Prefer item.link; fall back to verified SCHEDULE_URL for midterm-style items
  let link = hasText(item.link) ? item.link : "";
  if (!link && item.category === "امتحانات") {
    link = getScheduleLink();
  }

  const linkHtml =
    hasText(link)
      ? `<a class="btn btn-blue btn-sm" href="${link}" target="_blank" rel="noopener">${item.linkLabel || "عرض الجدول"}</a>`
      : "";

  return `
    <article class="card news-card">
      <span class="badge ${badgeClass}">${item.category}</span>
      ${dateHtml}
      <h3>${item.title}</h3>
      <p>${item.text}</p>
      ${linkHtml}
    </article>
  `;
}

/* Tuition block: hide empty amount / deadline fields */
function renderTuitionBlock(container) {
  if (!container || typeof tuitionFees === "undefined") return;

  const amountHtml = hasText(tuitionFees.amount)
    ? `<p><strong>المبلغ:</strong> ${tuitionFees.amount}</p>`
    : "";
  const deadlineHtml = hasText(tuitionFees.deadline)
    ? `<p><strong>آخر موعد للسداد:</strong> ${tuitionFees.deadline}</p>`
    : "";
  const textHtml = hasText(tuitionFees.text)
    ? `<p>${tuitionFees.text}</p>`
    : "";

  container.innerHTML = `
    <article class="card tuition-card">
      <h3><i class="fa-solid fa-coins"></i> ${tuitionFees.title}</h3>
      ${amountHtml}
      ${deadlineHtml}
      ${textHtml}
    </article>
  `;
  container.hidden = false;
}

/* =========================================================
   ABOUT / CONTACT
   ========================================================= */

function initAboutPage() {
  const accordion = document.querySelector("#graduateAccordion");
  if (!accordion) return;
  setupAccordion(accordion);
}

function setupAccordion(root) {
  const buttons = root.querySelectorAll(".accordion-btn");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const item = btn.closest(".accordion-item");
      const isOpen = item.classList.contains("open");

      root.querySelectorAll(".accordion-item").forEach(function (el) {
        el.classList.remove("open");
        const b = el.querySelector(".accordion-btn");
        if (b) b.setAttribute("aria-expanded", "false");
      });

      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
}

function initContactPage() {
  const form = document.querySelector("#contactForm");
  if (!form) return;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    handleContactSubmit();
  });
}

function handleContactSubmit() {
  const nameGroup = document.querySelector("#contactName").closest(".form-group");
  const emailGroup = document.querySelector("#contactEmail").closest(".form-group");
  const subjectGroup = document.querySelector("#contactSubject").closest(".form-group");
  const messageGroup = document.querySelector("#contactMessage").closest(".form-group");

  const name = document.querySelector("#contactName").value.trim();
  const email = document.querySelector("#contactEmail").value.trim();
  const subject = document.querySelector("#contactSubject").value.trim();
  const message = document.querySelector("#contactMessage").value.trim();

  let isValid = true;
  clearFormError(nameGroup);
  clearFormError(emailGroup);
  clearFormError(subjectGroup);
  clearFormError(messageGroup);

  if (name === "") {
    showFormError(nameGroup);
    isValid = false;
  }
  if (email === "" || !isValidEmail(email)) {
    showFormError(emailGroup);
    isValid = false;
  }
  if (subject === "") {
    showFormError(subjectGroup);
    isValid = false;
  }
  if (message === "") {
    showFormError(messageGroup);
    isValid = false;
  }
  if (!isValid) return;

  document.querySelector("#contactForm").reset();
  const success = document.querySelector("#formSuccess");
  if (success) {
    success.classList.add("show");
    setTimeout(function () {
      success.classList.remove("show");
    }, 4000);
  }
}

function showFormError(group) {
  if (group) group.classList.add("has-error");
}

function clearFormError(group) {
  if (group) group.classList.remove("has-error");
}

function isValidEmail(email) {
  return email.includes("@") && email.includes(".");
}
