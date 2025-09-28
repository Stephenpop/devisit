// Global Variables
let currentUser = null;
const bookings = JSON.parse(localStorage.getItem("bookings")) || [];
const inquiries = JSON.parse(localStorage.getItem("inquiries")) || [];

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initializeApp();
});

function initializeApp() {
  // Initialize navigation
  initializeNavigation();

  // Initialize sliders
  initializeSliders();

  // Initialize forms
  initializeForms();

  // Initialize animations
  initializeAnimations();

  // Initialize gallery
  initializeGallery();

  // Load user data
  loadUserData();
}

// Navigation Functions
function initializeNavigation() {
  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
      navToggle.classList.toggle("active");
    });
  }

  // Close mobile menu when clicking on links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navMenu && navToggle) {
        navMenu.classList.remove("active");
        navToggle.classList.remove("active");
      }
    });
  });

  // Navbar scroll effect
  const navbar = document.getElementById("navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        navbar.style.background = "rgba(255, 255, 255, 0.95)";
        navbar.style.backdropFilter = "blur(10px)";
      } else {
        navbar.style.background = "#ffffff";
        navbar.style.backdropFilter = "none";
      }
    });
  }
}

// Slider Initialization
function initializeSliders() {
  if (typeof Swiper === "undefined") {
    return; // Skip slider initialization if Swiper is not loaded
  }

  // Hero Slider
  const heroSwiper = document.querySelector(".hero-swiper");
  if (heroSwiper) {
    try {
      new Swiper(".hero-swiper", {
        loop: true,
        autoplay: {
          delay: 6000,
          disableOnInteraction: false,
          pauseOnMouseEnter: true,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
          dynamicBullets: true,
        },
        navigation: {
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        },
        effect: "fade",
        fadeEffect: {
          crossFade: true,
        },
        keyboard: {
          enabled: true,
        },
        mousewheel: {
          invert: false,
        },
        speed: 1000,
        on: {
          slideChange: function () {
            const activeSlide = this.slides[this.activeIndex];
            const content = activeSlide.querySelector(".hero-content");
            if (content) {
              content.style.animation = "none";
              setTimeout(() => {
                content.style.animation = "fadeInUp 1s ease forwards";
              }, 100);
            }
          },
        },
      });
    } catch (error) {
      console.error("Error initializing hero slider:", error);
    }
  }

  // Events Slider
  const eventsSwiper = document.querySelector(".events-swiper");
  if (eventsSwiper) {
    try {
      new Swiper(".events-swiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 4000,
          disableOnInteraction: false,
        },
        breakpoints: {
          640: {
            slidesPerView: 1,
            spaceBetween: 20,
          },
          768: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
        },
      });
    } catch (error) {
      console.error("Error initializing events slider:", error);
    }
  }

  // Testimonials Slider
  const testimonialsSwiper = document.querySelector(".testimonials-swiper");
  if (testimonialsSwiper) {
    try {
      new Swiper(".testimonials-swiper", {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
          delay: 8000,
          disableOnInteraction: false,
        },
        pagination: {
          el: ".swiper-pagination",
          clickable: true,
        },
        effect: "slide",
        speed: 800,
      });
    } catch (error) {
      console.error("Error initializing testimonials slider:", error);
    }
  }
}

// Form Handling
function initializeForms() {
  // Inquiry Form
  const inquiryForm = document.getElementById("inquiry-form");
  if (inquiryForm) {
    inquiryForm.addEventListener("submit", handleInquirySubmission);
  }

  // Newsletter Form
  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", handleNewsletterSubmission);
  }

  // Contact Form
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", handleContactSubmission);
  }

  // Booking Form
  const bookingForm = document.getElementById("booking-form");
  if (bookingForm) {
    bookingForm.addEventListener("submit", handleBookingSubmission);
  }
}

// Form Handlers
function handleInquirySubmission(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const inquiry = {
    id: generateId(),
    date: formData.get("event-date") || "",
    type: formData.get("event-type") || "",
    timestamp: new Date().toISOString(),
    status: "pending",
  };

  if (!inquiry.date || !inquiry.type) {
    showNotification("Please fill in all required fields", "error");
    return;
  }

  inquiries.push(inquiry);
  localStorage.setItem("inquiries", JSON.stringify(inquiries));

  showNotification("Thank you for your inquiry! We will contact you soon.", "success");
  e.target.reset();

  // Simulate availability check
  setTimeout(() => {
    const available = Math.random() > 0.3; // 70% chance of availability
    if (available) {
      showNotification(`Great news! ${inquiry.date} is available for your ${inquiry.type} event.`, "success");
    } else {
      showNotification(`Sorry, ${inquiry.date} is not available. Please try another date.`, "warning");
    }
  }, 2000);
}

function handleNewsletterSubmission(e) {
  e.preventDefault();

  const email = e.target.querySelector('input[type="email"]').value;

  if (!isValidEmail(email)) {
    showNotification("Please enter a valid email address", "error");
    return;
  }

  const subscribers = JSON.parse(localStorage.getItem("newsletter_subscribers")) || [];
  if (!subscribers.includes(email)) {
    subscribers.push(email);
    localStorage.setItem("newsletter_subscribers", JSON.stringify(subscribers));
    showNotification("Thank you for subscribing to our newsletter!", "success");
  } else {
    showNotification("You are already subscribed to our newsletter", "info");
  }

  e.target.reset();
}

function handleContactSubmission(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const message = {
    id: generateId(),
    firstName: formData.get("firstName"),
    lastName: formData.get("lastName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    eventType: formData.get("eventType"),
    eventDate: formData.get("eventDate"),
    guestCount: formData.get("guestCount"),
    message: formData.get("message"),
    timestamp: new Date().toISOString(),
    status: "unread",
  };

  if (!message.firstName || !message.lastName || !message.email || !message.phone || !message.message) {
    showNotification("Please fill in all required fields", "error");
    return;
  }

  if (!isValidEmail(message.email)) {
    showNotification("Please enter a valid email address", "error");
    return;
  }

  const messages = JSON.parse(localStorage.getItem("contact_messages")) || [];
  messages.push(message);
  localStorage.setItem("contact_messages", JSON.stringify(messages));

  showNotification("Thank you for your message! We will get back to you soon.", "success");
  e.target.reset();
}

function handleBookingSubmission(e) {
  e.preventDefault();

  const formData = new FormData(e.target);
  const booking = {
    id: generateId(),
    venue: formData.get("venue"),
    date: formData.get("date"),
    time: formData.get("time"),
    duration: formData.get("duration"),
    guests: formData.get("guests"),
    eventType: formData.get("event-type"),
    addOns: Array.from(formData.getAll("add-ons")),
    customerInfo: {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      organization: formData.get("organization"),
    },
    specialRequests: formData.get("special-requests"),
    totalCost: calculateBookingCost(formData),
    status: "pending",
    timestamp: new Date().toISOString(),
  };

  if (!booking.venue || !booking.date || !booking.customerInfo.name || !booking.customerInfo.email) {
    showNotification("Please fill in all required fields", "error");
    return;
  }

  if (!isValidEmail(booking.customerInfo.email)) {
    showNotification("Please enter a valid email address", "error");
    return;
  }

  bookings.push(booking);
  localStorage.setItem("bookings", JSON.stringify(bookings));

  generateInvoice(booking);

  showNotification("Booking submitted successfully! Invoice has been generated and emailed.", "success");

  setTimeout(() => {
    if (confirm("Would you like to make another booking?")) {
      e.target.reset();
      window.location.reload(); // Reset form and reload to step 1
    } else {
      window.location.href = "index.html";
    }
  }, 2000);
}

// Booking Cost Calculator
function calculateBookingCost(formData) {
  const venue = formData.get("venue");
  const duration = Number.parseInt(formData.get("duration")) || 4;
  const guests = Number.parseInt(formData.get("guests")) || 50;
  const addOns = Array.from(formData.getAll("add-ons"));

  const venueCosts = {
    "grand-ballroom": 150000,
    "executive-lounge": 100000,
    "garden-pavilion": 80000,
    "conference-hall": 120000,
    "cultural-center": 90000,
  };

  const addOnCosts = {
    catering: 5000,
    decoration: 200000,
    photography: 300000,
    security: 50000,
    valet: 100000,
    "av-equipment": 150000,
  };

  const baseCost = (venueCosts[venue] || 100000) * duration;
  let addOnTotal = 0;

  addOns.forEach((addOn) => {
    if (addOn === "catering") {
      addOnTotal += addOnCosts[addOn] * guests;
    } else {
      addOnTotal += addOnCosts[addOn] || 0;
    }
  });

  return baseCost + addOnTotal;
}

// Invoice Generation
function generateInvoice(booking) {
  const invoice = `
OWERRI GRAND EVENTS CENTRE
INVOICE

Invoice ID: ${booking.id}
Date: ${new Date().toLocaleDateString()}

CUSTOMER INFORMATION:
Name: ${booking.customerInfo.name}
Email: ${booking.customerInfo.email}
Phone: ${booking.customerInfo.phone}
Organization: ${booking.customerInfo.organization || "N/A"}

EVENT DETAILS:
Venue: ${booking.venue}
Date: ${booking.date}
Time: ${booking.time}
Duration: ${booking.duration} hours
Guests: ${booking.guests}
Event Type: ${booking.eventType}

ADD-ONS:
${booking.addOns.length > 0 ? booking.addOns.join(", ") : "None"}

SPECIAL REQUESTS:
${booking.specialRequests || "None"}

TOTAL COST: ₦${booking.totalCost.toLocaleString()}

Status: ${booking.status.toUpperCase()}

Thank you for choosing Owerri Grand Events Centre!
  `;

  const blob = new Blob([invoice], { type: "text/plain" });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `invoice-${booking.id}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);

  showNotification(`Invoice emailed to ${booking.customerInfo.email}`, "info");
}

// Animation Functions
function initializeAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.classList.contains("facility-card") || entry.target.classList.contains("event-card")) {
          const delay = Array.from(entry.target.parentNode.children).indexOf(entry.target) * 100;
          entry.target.style.animationDelay = `${delay}ms`;
        }
      }
    });
  }, observerOptions);

  const animateElements = document.querySelectorAll(
    ".fade-in, .section-title, .event-card, .gallery-item, .facility-card, .testimonial"
  );
  animateElements.forEach((el) => {
    el.classList.add("fade-in");
    observer.observe(el);
  });

  const parallaxElements = document.querySelectorAll(".hero-slide, .welcome-image");
  if (parallaxElements.length > 0) {
    let ticking = false;
    function updateParallax() {
      const scrolled = window.pageYOffset;
      parallaxElements.forEach((element) => {
        const speed = 0.3;
        const yPos = -(scrolled * speed);
        element.style.transform = `translate3d(0, ${yPos}px, 0)`;
      });
      ticking = false;
    }

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    });
  }
}

// Gallery Functions
function initializeGallery() {
  if (typeof Fancybox !== "undefined" && document.querySelector('[data-fancybox="gallery"]')) {
    Fancybox.bind('[data-fancybox="gallery"]', {
      Toolbar: {
        display: [
          { id: "prev", position: "center" },
          { id: "counter", position: "center" },
          { id: "next", position: "center" },
          "zoom",
          "slideshow",
          "fullscreen",
          "download",
          "thumbs",
          "close",
        ],
      },
    });
  }
}

// Utility Functions
function generateId() {
  return "id_" + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
}

function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

function showNotification(message, type = "info") {
  const existingNotifications = document.querySelectorAll(".notification");
  existingNotifications.forEach((notification) => {
    removeNotification(notification);
  });

  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <div class="notification-content">
      <div class="notification-icon">${getNotificationIcon(type)}</div>
      <span class="notification-message">${message}</span>
      <button class="notification-close" aria-label="Close notification">&times;</button>
    </div>
  `;

  notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${getNotificationColor(type)};
    color: white;
    padding: 1rem 1.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
    z-index: 10000;
    max-width: 400px;
    transform: translateX(100%);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  `;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.transform = "translateX(0)";
  }, 100);

  const closeBtn = notification.querySelector(".notification-close");
  closeBtn.addEventListener("click", () => {
    removeNotification(notification);
  });

  setTimeout(() => {
    removeNotification(notification);
  }, 5000);
}

function getNotificationColor(type) {
  const colors = {
    success: "#28a745",
    error: "#dc3545",
    warning: "#ffc107",
    info: "#17a2b8",
  };
  return colors[type] || colors.info;
}

function getNotificationIcon(type) {
  const icons = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  };
  return icons[type] || icons.info;
}

function removeNotification(notification) {
  notification.style.transform = "translateX(100%)";
  setTimeout(() => {
    if (notification.parentNode) {
      notification.parentNode.removeChild(notification);
    }
  }, 300);
}

function loadUserData() {
  currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
  updateUserInterface();
}

function updateUserInterface() {
  // Placeholder for future authentication features
}

// Search and Filter Functions
function filterGallery(category) {
  const galleryItems = document.querySelectorAll(".gallery-item");
  if (galleryItems.length > 0) {
    galleryItems.forEach((item) => {
      if (category === "all" || item.dataset.category === category) {
        item.style.display = "block";
        item.classList.add("animate-fade-in");
      } else {
        item.style.display = "none";
      }
    });
  }
}

// Booking Availability Checker
function checkAvailability(date, venue) {
  const existingBookings = bookings.filter(
    (booking) => booking.date === date && booking.venue === venue && booking.status !== "cancelled"
  );
  return existingBookings.length === 0;
}

// Price Calculator
function updatePriceCalculator() {
  const form = document.getElementById("booking-form");
  if (!form) return;

  const formData = new FormData(form);
  const totalCost = calculateBookingCost(formData);

  const priceDisplay = document.getElementById("total-price");
  if (priceDisplay) {
    priceDisplay.textContent = `₦${totalCost.toLocaleString()}`;
  }
}

// Event Listeners for Dynamic Updates
document.addEventListener("change", (e) => {
  if (e.target.closest("#booking-form")) {
    updatePriceCalculator();
  }
});

// Export functions for use in other pages
window.OweriGrandApp = {
  generateId,
  isValidEmail,
  showNotification,
  checkAvailability,
  calculateBookingCost,
  generateInvoice,
  filterGallery,
  updatePriceCalculator,
  handleBookingSubmission, // Added to allow override in booking.html
};