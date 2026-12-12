// Cursor Glow Effect Everywhere on Screen
const cursorGlow = document.getElementById('cursorGlow');

document.addEventListener('mousemove', (e) => {
  if (!cursorGlow) return;
  cursorGlow.style.left = `${e.clientX}px`;
  cursorGlow.style.top = `${e.clientY}px`;
});

// Single "Tap to Open" Cover Screen before Entering the Website
const welcomeCover = document.getElementById('welcomeCover');
const tapToOpenCover = document.getElementById('tapToOpenCover');
const mainApp = document.getElementById('mainApp');

function openWebsite() {
  welcomeCover.classList.add('fade-out');
  setTimeout(() => {
    welcomeCover.classList.add('hidden');
    mainApp.classList.remove('hidden');
  }, 350);
}

tapToOpenCover.addEventListener('click', openWebsite);
tapToOpenCover.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openWebsite();
  }
});

// Navigation Tabs (Specific View vs All)
const navTabs = document.querySelectorAll('.nav-tab');
const homeSection = document.getElementById('section-home');
const scheduleSection = document.getElementById('section-schedule');
const faqSection = document.getElementById('section-faq');
const notifySection = document.getElementById('section-notify');

function switchView(view) {
  navTabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.view === view);
  });

  if (view === 'home') {
    homeSection.classList.remove('hidden');
    scheduleSection.classList.add('hidden');
    faqSection.classList.add('hidden');
    notifySection.classList.add('hidden');
  } else if (view === 'schedule') {
    homeSection.classList.add('hidden');
    scheduleSection.classList.remove('hidden');
    faqSection.classList.add('hidden');
    notifySection.classList.add('hidden');
  } else if (view === 'faq') {
    homeSection.classList.add('hidden');
    scheduleSection.classList.add('hidden');
    faqSection.classList.remove('hidden');
    notifySection.classList.add('hidden');
  } else if (view === 'notify') {
    homeSection.classList.add('hidden');
    scheduleSection.classList.add('hidden');
    faqSection.classList.add('hidden');
    notifySection.classList.remove('hidden');
  } else if (view === 'all') {
    homeSection.classList.remove('hidden');
    scheduleSection.classList.remove('hidden');
    faqSection.classList.remove('hidden');
    notifySection.classList.remove('hidden');
  }
}

navTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    switchView(tab.dataset.view);
  });
});

// Schedule Filter (All Sessions, Morning, Afternoon)
const filterButtons = document.querySelectorAll('.filter-btn');
const scheduleItems = document.querySelectorAll('.schedule-item');

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    scheduleItems.forEach((item) => {
      if (filter === 'all' || item.dataset.time === filter) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
});

// Register Name & Email for Event Change Notifications
const STORAGE_KEY = 'eventhub_subscribers_v1';
const notifyForm = document.getElementById('notifyForm');
const nameInput = document.getElementById('attendeeName');
const emailInput = document.getElementById('attendeeEmail');
const notifyStatus = document.getElementById('notifyStatus');
const subscriberList = document.getElementById('subscriberList');
const subscriberCount = document.getElementById('subscriberCount');
const previewAlertBtn = document.getElementById('previewAlertBtn');
const alertPreviewBox = document.getElementById('alertPreviewBox');
const alertPreviewText = document.getElementById('alertPreviewText');

function getSubscribers() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveSubscribers(list) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
}

function renderSubscribers() {
  const subscribers = getSubscribers();
  subscriberCount.textContent = String(subscribers.length);
  subscriberList.innerHTML = '';

  if (subscribers.length === 0) {
    subscriberList.innerHTML = '<li class="subscriber-item">No registered emails yet — be the first to sign up for updates!</li>';
    return;
  }

  subscribers.forEach((sub) => {
    const li = document.createElement('li');
    li.className = 'subscriber-item';
    li.innerHTML = `<span><strong>${escapeHtml(sub.name)}</strong></span><span>${escapeHtml(sub.email)}</span>`;
    subscriberList.appendChild(li);
  });
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

notifyForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim().toLowerCase();

  if (!name || !email) return;

  const subscribers = getSubscribers();
  const alreadyExists = subscribers.some((item) => item.email === email);

  if (alreadyExists) {
    notifyStatus.textContent = `🌸 ${email} is already registered for event change alerts!`;
    notifyStatus.classList.remove('hidden');
    return;
  }

  subscribers.push({ name, email });
  saveSubscribers(subscribers);
  renderSubscribers();

  notifyStatus.textContent = `🎀 Thank you, ${name}! We registered ${email} to notify you if any event details change.`;
  notifyStatus.classList.remove('hidden');
  notifyForm.reset();
});

previewAlertBtn.addEventListener('click', () => {
  const subscribers = getSubscribers();
  const recipients = subscribers.length > 0
    ? subscribers.map((s) => s.email).join(', ')
    : 'your registered email address';

  alertPreviewText.textContent = `Event Update Notice: Any schedule, time, or venue change for the Annual Youth & Community Showcase 2026 will be sent to ${recipients}.`;
  alertPreviewBox.classList.remove('hidden');
});

// Slideshow Mode
const slides = [
  {
    emoji: '🎀',
    title: 'Annual Youth & Community Showcase 2026',
    content: 'December 16, 2026 • Barangay Covered Court & Community Stage'
  },
  {
    emoji: '🌅',
    title: 'Morning Sessions (8:00 AM – 12:00 PM)',
    content: 'Opening Parade, Welcome Remarks, and Creative Arts & Tech Booth Exhibits.'
  },
  {
    emoji: '🎤',
    title: 'Afternoon Sessions (1:30 PM – 5:00 PM)',
    content: 'Youth Talent Showcase, Cultural Performances, and Awarding Ceremony.'
  },
  {
    emoji: '🔔',
    title: 'Stay Updated on Changes',
    content: 'Register your Name & Email under Get Notified so you receive alerts if anything changes.'
  }
];

let currentSlide = 0;
const modal = document.getElementById('slideshowModal');
const slideCounter = document.getElementById('slideCounter');
const slideEmoji = document.getElementById('slideEmoji');
const slideTitle = document.getElementById('slideTitle');
const slideContent = document.getElementById('slideContent');

function renderSlide() {
  const slide = slides[currentSlide];
  slideCounter.textContent = `Slide ${currentSlide + 1} of ${slides.length}`;
  slideEmoji.textContent = slide.emoji;
  slideTitle.textContent = slide.title;
  slideContent.textContent = slide.content;
}

document.getElementById('openSlideshowBtn').addEventListener('click', () => {
  currentSlide = 0;
  renderSlide();
  modal.classList.remove('hidden');
});

document.getElementById('closeSlideshowBtn').addEventListener('click', () => {
  modal.classList.add('hidden');
});

document.getElementById('prevSlideBtn').addEventListener('click', () => {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  renderSlide();
});

document.getElementById('nextSlideBtn').addEventListener('click', () => {
  currentSlide = (currentSlide + 1) % slides.length;
  renderSlide();
});

// Initial setup
renderSubscribers();
switchView('home');