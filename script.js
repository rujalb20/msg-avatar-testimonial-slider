const testimonials = [
  {
    quote: "This platform completely transformed how our team collaborates every single day.",
    name: "Olivia Bennett",
    company: "Product Lead at Apex Studio",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/29.jpg"
  },
  {
    quote: "Onboarding took less than an afternoon, and our sprint velocity jumped within two weeks.",
    name: "Sophia Carter",
    company: "Engineering Manager at CloudScale",
    rating: 4.5,
    avatar: "https://randomuser.me/api/portraits/women/71.jpg"
  },
  {
    quote: "The reporting clarity alone saved our operations team over ten hours every week.",
    name: "Isabella Morgan",
    company: "Director of Operations at Northstar Labs",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/61.jpg"
  },
  {
    quote: "Clean design, reliable performance, and support that actually understands technical workflows.",
    name: "Ethan Brooks",
    company: "CTO at BrightPath Systems",
    rating: 4.5,
    avatar: "https://randomuser.me/api/portraits/men/95.jpg"
  },
  {
    quote: "We consolidated three separate tools into one workspace without losing a single feature.",
    name: "Ava Mitchell",
    company: "Head of Digital at Kinetic Media",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/91.jpg"
  },
  {
    quote: "Client handoffs used to be chaotic; now every stakeholder stays aligned effortlessly.",
    name: "Noah Williams",
    company: "Founder at Harbor Creative",
    rating: 4,
    avatar: "https://randomuser.me/api/portraits/men/71.jpg"
  },
  {
    quote: "Hands down the smartest workflow investment our company has made this year.",
    name: "Chloe Anderson",
    company: "VP of Strategy at Meridian Group",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/4.jpg"
  }
];
const quoteEl = document.getElementById("testimonial-quote");
const nameEl = document.getElementById("customer-name");
const companyEl = document.getElementById("customer-company");
const starRatingEl = document.getElementById("star-rating");
const quoteBoxEl = document.querySelector(".quote-box");
const customerInfoEl = document.querySelector(".customer-info");
const avatarNavEl = document.querySelector(".avatar-nav");
const avatarButtons = document.querySelectorAll(".avatar-btn");
let currentIndex = 0;
let autoplayTimer = null;
let hasUserInteracted = false;
let touchStartX = 0;
let isTouching = false;
let isTransitioning = false;
const AUTOPLAY_DELAY = 6000;
const FADE_DURATION = 280;
const SWIPE_THRESHOLD = 45;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
function displayTestimonial(index) {
  const item = testimonials[index];
  if (!item) return;
  if (quoteEl) quoteEl.textContent = item.quote;
  if (nameEl) nameEl.textContent = item.name;
  if (companyEl) companyEl.textContent = item.company;
  renderStars(item.rating);
  updateAccessibility(item, index);
}
function renderStars(rating) {
  if (!starRatingEl) return;
  const clampedRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const fullStars = Math.floor(clampedRating);
  const hasHalfStar = clampedRating % 1 >= 0.5;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
  starRatingEl.innerHTML = "";
  for (let i = 0; i < fullStars; i++) {
    const icon = document.createElement("i");
    icon.className = "fa-solid fa-star";
    icon.setAttribute("aria-hidden", "true");
    starRatingEl.appendChild(icon);
  }
  if (hasHalfStar) {
    const halfIcon = document.createElement("i");
    halfIcon.className = "fa-solid fa-star-half-stroke";
    halfIcon.setAttribute("aria-hidden", "true");
    starRatingEl.appendChild(halfIcon);
  }
  for (let i = 0; i < emptyStars; i++) {
    const emptyIcon = document.createElement("i");
    emptyIcon.className = "fa-regular fa-star";
    emptyIcon.setAttribute("aria-hidden", "true");
    starRatingEl.appendChild(emptyIcon);
  }
}
function updateActiveAvatar(index) {
  if (!avatarButtons.length) return;
  avatarButtons.forEach((btn, btnIndex) => {
    const isActive = btnIndex === index;
    const item = testimonials[btnIndex];
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
    if (item) {
      btn.setAttribute("aria-label", `View testimonial from ${item.name}`);
      const img = btn.querySelector("img");
      if (img) {
        if (img.getAttribute("src") !== item.avatar) {
          img.setAttribute("src", item.avatar);
        }
        img.setAttribute("alt", item.name);
      }
    }
    if (isActive && avatarNavEl && avatarNavEl.scrollWidth > avatarNavEl.clientWidth) {
      btn.scrollIntoView({
        behavior: prefersReducedMotion.matches ? "auto" : "smooth",
        block: "nearest",
        inline: "center"
      });
    }
  });
}
function animateTestimonialChange(nextIndex) {
  if (prefersReducedMotion.matches || !quoteEl || !customerInfoEl) {
    currentIndex = nextIndex;
    displayTestimonial(currentIndex);
    updateActiveAvatar(currentIndex);
    restartQuoteSvgAnimation();
    return;
  }
  isTransitioning = true;
  quoteEl.classList.add("fade-out");
  customerInfoEl.classList.add("fade-out");
  window.setTimeout(() => {
    currentIndex = nextIndex;
    displayTestimonial(currentIndex);
    updateActiveAvatar(currentIndex);
    restartQuoteSvgAnimation();
    quoteEl.classList.remove("fade-out");
    customerInfoEl.classList.remove("fade-out");
    quoteEl.classList.add("fade-in");
    customerInfoEl.classList.add("fade-in");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        quoteEl.classList.remove("fade-in");
        customerInfoEl.classList.remove("fade-in");
        isTransitioning = false;
      });
    });
  }, FADE_DURATION);
}
function restartQuoteSvgAnimation() {
  if (!quoteBoxEl) return;
  quoteBoxEl.classList.remove("animate");
  if (prefersReducedMotion.matches) return;
  void quoteBoxEl.offsetWidth;
  quoteBoxEl.classList.add("animate");
}
function goToTestimonial(targetIndex, isUserAction = false) {
  if (!testimonials.length) return;
  if (isUserAction) {
    stopAutoplayPermanently();
  }
  const normalizedIndex =
    ((targetIndex % testimonials.length) + testimonials.length) % testimonials.length;
  if (normalizedIndex === currentIndex || isTransitioning) return;
  animateTestimonialChange(normalizedIndex);
}
function showNextTestimonial(isUserAction = false) {
  goToTestimonial(currentIndex + 1, isUserAction);
}
function showPrevTestimonial(isUserAction = false) {
  goToTestimonial(currentIndex - 1, isUserAction);
}
function bindAvatarEvents() {
  if (!avatarButtons.length) return;
  avatarButtons.forEach((btn, fallbackIndex) => {
    btn.addEventListener("click", () => {
      const parsedIndex = Number(btn.dataset.index);
      const targetIndex = Number.isInteger(parsedIndex) ? parsedIndex : fallbackIndex;
      goToTestimonial(targetIndex, true);
    });
  });
}
function startAutoplay() {
  if (hasUserInteracted || autoplayTimer !== null || testimonials.length <= 1) {
    return;
  }
  autoplayTimer = window.setInterval(() => {
    showNextTestimonial(false);
  }, AUTOPLAY_DELAY);
}
function stopAutoplayPermanently() {
  hasUserInteracted = true;
  if (autoplayTimer !== null) {
    window.clearInterval(autoplayTimer);
    autoplayTimer = null;
  }
}
function bindKeyboardEvents() {
  document.addEventListener("keydown", (event) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    if (activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "SELECT") {
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showNextTestimonial(true);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrevTestimonial(true);
    }
  });
}
function bindTouchEvents() {
  if (!quoteBoxEl) return;
  quoteBoxEl.addEventListener(
    "touchstart",
    (event) => {
      if (event.changedTouches && event.changedTouches.length > 0) {
        touchStartX = event.changedTouches[0].clientX;
        isTouching = true;
      }
    },
    { passive: true }
  );
  quoteBoxEl.addEventListener(
    "touchend",
    (event) => {
      if (!isTouching || !event.changedTouches || event.changedTouches.length === 0) {
        isTouching = false;
        return;
      }
      isTouching = false;
      const touchEndX = event.changedTouches[0].clientX;
      const deltaX = touchEndX - touchStartX;

      if (Math.abs(deltaX) < SWIPE_THRESHOLD) return;
      if (deltaX < 0) {
        showNextTestimonial(true);
      } else {
        showPrevTestimonial(true);
      }
    },
    { passive: true }
  );
  quoteBoxEl.addEventListener(
    "touchcancel",
    () => {
      isTouching = false;
    },
    { passive: true }
  );
}
function updateAccessibility(item, index) {
  if (starRatingEl) {
    starRatingEl.setAttribute("aria-label", `Rated ${item.rating} out of 5 stars`);
  }
  if (quoteBoxEl) {
    quoteBoxEl.setAttribute(
      "aria-label",
      `Testimonial ${index + 1} of ${testimonials.length} from ${item.name}`
    );
  }
}
function initTestimonials() {
  if (!quoteEl || !nameEl || !companyEl || !starRatingEl) return;
  currentIndex = 0;
  displayTestimonial(currentIndex);
  updateActiveAvatar(currentIndex);
  restartQuoteSvgAnimation();
  bindAvatarEvents();
  bindKeyboardEvents();
  bindTouchEvents();
  startAutoplay();
}
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initTestimonials, { once: true });
} else {
  initTestimonials();
}
