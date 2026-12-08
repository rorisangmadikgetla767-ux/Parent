const TEACHER_STORAGE_KEY = 'parentPlatformTeacherProfile';

const DEFAULT_TEACHER = {
  fullName: 'Mr. LM',
  role: 'Senior Phase & FET Educator',
  staffId: 'TCH-2026-041',
  email: 'l.senye@parentplatform.edu.za',
  phone: '+27 72 458 9102',
  department: 'Mathematics & Physical Sciences',
  campus: 'Bloemfontein High School'
};

function getTeacherProfile() {
  const saved = localStorage.getItem(TEACHER_STORAGE_KEY);
  if (saved) {
    return { ...DEFAULT_TEACHER, ...JSON.parse(saved) };
  }
  localStorage.setItem(TEACHER_STORAGE_KEY, JSON.stringify(DEFAULT_TEACHER));
  return DEFAULT_TEACHER;
}

function getTeacherInitials(name) {
  const cleaned = name.replace(/^(Mr\.|Mrs\.|Ms\.|Miss|Dr\.|Prof\.)\s*/i, '').trim();
  const parts = cleaned.split(/\s+/);
  return (
    parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'TP'
  );
}

function applyTeacherInfo() {
  const teacher = getTeacherProfile();

  // Populate any text elements tagged with data-teacher="..."
  document.querySelectorAll('[data-teacher="name"]').forEach((el) => {
    el.textContent = teacher.fullName;
  });

  document.querySelectorAll('[data-teacher="welcome"]').forEach((el) => {
    el.textContent = `Welcome back, ${teacher.fullName}`;
  });

  document.querySelectorAll('[data-teacher="role"]').forEach((el) => {
    el.textContent = `${teacher.role} • Staff ID: ${teacher.staffId}`;
  });

  document.querySelectorAll('[data-teacher="department"]').forEach((el) => {
    el.textContent = teacher.department;
  });

  document.querySelectorAll('[data-teacher="initials"]').forEach((el) => {
    el.textContent = getTeacherInitials(teacher.fullName);
  });

  // Auto-fill form inputs tagged with data-teacher-input="..."
  document.querySelectorAll('[data-teacher-input="name"]').forEach((input) => {
    input.value = teacher.fullName;
  });

  document.querySelectorAll('[data-teacher-input="email"]').forEach((input) => {
    input.value = teacher.email;
  });

  document.querySelectorAll('[data-teacher-input="phone"]').forEach((input) => {
    input.value = teacher.phone;
  });

  document.querySelectorAll('[data-teacher-input="department"]').forEach((input) => {
    input.value = teacher.department;
  });
}

document.addEventListener('DOMContentLoaded', function () {
  applyTeacherInfo();

  if (typeof setGreetingAndDate === 'function') {
    setGreetingAndDate();
  }
  if (typeof syncDashboardStats === 'function') {
    syncDashboardStats();
  }

  // Mobile dropdown menu toggle
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const sidebarMenu = document.getElementById('sidebarMenu');

  if (mobileMenuBtn && sidebarMenu) {
    mobileMenuBtn.addEventListener('click', function () {
      const isOpen = sidebarMenu.classList.toggle('open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileMenuBtn.textContent = isOpen ? '✕ Close' : '☰ Menu';
    });
  }
});