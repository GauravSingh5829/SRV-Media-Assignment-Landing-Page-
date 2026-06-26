const enquiryForm = document.querySelector(".enquiry__card");
const formStatus = document.querySelector(".form-status");
const visitTrack = document.querySelector(".must-visit__track");
const visitControls = document.querySelectorAll("[data-scroll]");

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "Thank you. Our admissions team will contact you shortly.";
    enquiryForm.reset();
  });
}

const heroPauseBtn = document.getElementById("hero-pause-btn");
const heroCollage = document.querySelector(".hero__collage");

if (heroPauseBtn && heroCollage) {
  heroPauseBtn.addEventListener("click", () => {
    heroCollage.classList.toggle("is-paused");
    const isPaused = heroCollage.classList.contains("is-paused");
    heroPauseBtn.setAttribute("aria-label", isPaused ? "Play animations" : "Pause animations");
    heroPauseBtn.innerHTML = isPaused 
      ? '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>'
      : '<svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
  });
}

visitControls.forEach((button) => {
  button.addEventListener("click", () => {
    if (!visitTrack) return;

    const direction = button.dataset.scroll === "next" ? 1 : -1;
    const card = visitTrack.querySelector(".must-visit__card");
    const distance = card ? card.getBoundingClientRect().width + 16 : 400;

    visitTrack.scrollBy({
      left: direction * distance,
      behavior: "smooth",
    });
  });
});

const actionButtons = document.querySelectorAll(".action-button");
actionButtons.forEach((btn) => {
  btn.addEventListener("click", function (e) {
    this.classList.toggle("animate-fill");
  });
});

// Mobile layout adjustment: Move enquiry card below stats on mobile
const enquiryCard = document.querySelector(".enquiry__card");
const statsSection = document.querySelector(".stats");
const heroInner = document.querySelector(".hero__inner");

function adjustLayoutForMobile() {
  if (window.innerWidth <= 720) {
    if (statsSection && enquiryCard && enquiryCard.parentNode !== statsSection.parentNode) {
      statsSection.parentNode.insertBefore(enquiryCard, statsSection.nextSibling);
    }
  } else {
    if (heroInner && enquiryCard && enquiryCard.parentNode !== heroInner) {
      heroInner.appendChild(enquiryCard);
    }
  }
}

window.addEventListener("resize", adjustLayoutForMobile);
// Run immediately on load
window.addEventListener("load", adjustLayoutForMobile);
adjustLayoutForMobile();

// Auto-scroll mobile hero collage (Infinite playing marquee)
let marqueeCloned = false;
let firstClonePhoto = null;
let resetDistance = 0;
let animationFrameId = null;
let currentScrollX = 0;
let isUserInteracting = false;
let touchTimeout = null;

function calculateResetDistance() {
  if (!heroCollage || !firstClonePhoto) return;
  const rect = firstClonePhoto.getBoundingClientRect();
  const containerRect = heroCollage.getBoundingClientRect();
  resetDistance = rect.left - containerRect.left + heroCollage.scrollLeft;
}

function cloneElements() {
  if (marqueeCloned || !heroCollage) return;
  
  const cols = heroCollage.querySelectorAll('.hero__collage-col');
  cols.forEach(col => {
    const clone = col.cloneNode(true);
    clone.classList.add('hero__collage-col--clone');
    clone.setAttribute('aria-hidden', 'true');
    heroCollage.appendChild(clone);
  });
  
  marqueeCloned = true;
  
  const firstCloneCol = heroCollage.querySelector('.hero__collage-col--clone');
  if (firstCloneCol) {
    firstClonePhoto = firstCloneCol.querySelector('.hero__photo');
  }
}

function removeClones() {
  if (!marqueeCloned || !heroCollage) return;
  
  const clones = heroCollage.querySelectorAll('.hero__collage-col--clone');
  clones.forEach(clone => clone.remove());
  
  marqueeCloned = false;
  firstClonePhoto = null;
  resetDistance = 0;
}

function startMarquee() {
  if (animationFrameId || !heroCollage) return;
  
  currentScrollX = heroCollage.scrollLeft;
  
  function step() {
    if (window.innerWidth > 720) {
      animationFrameId = null;
      return;
    }
    
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!heroCollage.classList.contains("is-paused") && !isUserInteracting && !prefersReducedMotion) {
      currentScrollX += 0.8; // Speed of the marquee scroll (approx 48px/s)
      
      if (resetDistance > 0 && currentScrollX >= resetDistance) {
        currentScrollX -= resetDistance;
      }
      
      heroCollage.scrollLeft = currentScrollX;
    } else {
      currentScrollX = heroCollage.scrollLeft;
    }
    
    animationFrameId = requestAnimationFrame(step);
  }
  
  animationFrameId = requestAnimationFrame(step);
}

function stopMarquee() {
  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
}

function setupMobileMarquee() {
  if (window.innerWidth > 720) {
    removeClones();
    stopMarquee();
    return;
  }
  
  cloneElements();
  calculateResetDistance();
  startMarquee();
}

if (heroCollage) {
  // Listen for user interaction to temporarily pause auto-scroll
  heroCollage.addEventListener("mouseenter", () => {
    isUserInteracting = true;
  });
  heroCollage.addEventListener("mouseleave", () => {
    isUserInteracting = false;
  });
  heroCollage.addEventListener("touchstart", () => {
    isUserInteracting = true;
    if (touchTimeout) clearTimeout(touchTimeout);
  }, { passive: true });
  heroCollage.addEventListener("touchend", () => {
    touchTimeout = setTimeout(() => {
      isUserInteracting = false;
    }, 2000);
  }, { passive: true });

  // Handle manual wrapping when scrolling
  heroCollage.addEventListener("scroll", () => {
    if (isUserInteracting && resetDistance > 0) {
      const scrollLeft = heroCollage.scrollLeft;
      if (scrollLeft >= resetDistance) {
        heroCollage.scrollLeft = scrollLeft - resetDistance;
        currentScrollX = heroCollage.scrollLeft;
      } else if (scrollLeft <= 0) {
        heroCollage.scrollLeft = scrollLeft + resetDistance;
        currentScrollX = heroCollage.scrollLeft;
      } else {
        currentScrollX = scrollLeft;
      }
    }
  });

  // Setup onload and onresize
  window.addEventListener("load", () => {
    setupMobileMarquee();
    setTimeout(calculateResetDistance, 200);
    setTimeout(calculateResetDistance, 1000);
  });
  
  window.addEventListener("resize", () => {
    setupMobileMarquee();
    setTimeout(calculateResetDistance, 100);
  });

  // Attach load event to images inside the collage to recalculate resetDistance once loaded
  heroCollage.querySelectorAll("img").forEach(img => {
    img.addEventListener("load", calculateResetDistance);
  });

  // Run immediately
  setupMobileMarquee();
}

// Mobile slider pagination for "Choose the School That Fits You Best" section
const fitGrid = document.querySelector(".fit__grid");
const fitDotsContainer = document.getElementById("fit-dots");

if (fitGrid && fitDotsContainer) {
  const cards = fitGrid.querySelectorAll(".fit__card");
  const dotsCount = cards.length;
  const dots = [];

  // Generate dots dynamically
  for (let i = 0; i < dotsCount; i++) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "fit__dot" + (i === 0 ? " fit__dot--active" : "");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dot.setAttribute("aria-controls", `fit-card-${i + 1}`);
    dot.setAttribute("aria-current", i === 0 ? "true" : "false");
    fitDotsContainer.appendChild(dot);
    dots.push(dot);

    // Scroll to the card when clicked
    dot.addEventListener("click", () => {
      if (window.innerWidth <= 720) {
        const cardWidth = cards[i].offsetWidth;
        const gap = 16; // gap in px
        const targetScrollLeft = i * (cardWidth + gap);
        fitGrid.scrollTo({
          left: targetScrollLeft,
          behavior: "smooth"
        });
      }
    });
  }

  // Scroll listener to update active dot
  fitGrid.addEventListener("scroll", () => {
    if (window.innerWidth > 720) return;
    const scrollLeft = fitGrid.scrollLeft;
    const cardWidth = cards[0].offsetWidth;
    const gap = 16;
    const slideWidth = cardWidth + gap;
    
    // Find the closest slide index
    const activeIndex = Math.min(
      dotsCount - 1,
      Math.max(0, Math.round(scrollLeft / slideWidth))
    );

    // Update active class and ARIA state
    dots.forEach((dot, index) => {
      if (index === activeIndex) {
        dot.classList.add("fit__dot--active");
        dot.setAttribute("aria-current", "true");
      } else {
        dot.classList.remove("fit__dot--active");
        dot.setAttribute("aria-current", "false");
      }
    });
  });
}




