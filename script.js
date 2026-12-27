
// ========================================
// PROJECT DATA
// ========================================

const projectData = {
  fashion: {
    kicker: "PROJECT 01 / DEEP LEARNING",
    title: "Fashion Product Identifier",
    summary: "A fashion image classification application built with transfer learning.",

    github: "https://github.com/meylasabrina/Fashion_Classifier_App.git",

    facts: [
      "MobileNetV2",
      "TensorFlow / Keras",
      "56 classes",
      "Reported accuracy: 83%"
    ],

    paragraphs: [
      "This project identifies fashion product categories such as heels, jackets, handbags, and other product types from an input image.",
      "The model uses MobileNetV2 as a frozen feature extractor, followed by a custom classification head with Global Average Pooling, Dense, Dropout, and Softmax layers.",
      "The application is organized into a model directory, preprocessing and prediction utilities, and an app interface."
    ]
  },

  fruit: {
    kicker: "PROJECT 02 / COMPUTER VISION",
    title: "Fruit Image Classification",
    summary: "An image classification experiment using MobileNetV2.",

    github: "https://github.com/meylasabrina/Image-Classification.git",

    facts: [
      "MobileNetV2",
      "Image classification",
      "Reported accuracy: 87%"
    ],

    paragraphs: [
      "This project explores image-based fruit recognition using a MobileNetV2 architecture.",
      "The reported model accuracy is 0.87. Dataset details, class labels, evaluation method, and implementation notes can be added after checking the original notebook or repository.",
      "The project demonstrates the application of deep learning techniques for visual object classification."
    ]
  },

  sentiment: {
    kicker: "PROJECT 03 / NLP",
    title: "Application Sentiment Analysis",
    summary: "Sentiment classification using machine learning and deep learning approaches.",

    github: "https://github.com/meylasabrina/WhatsApp-User-Sentiment-Analysis-NLP-.git",

    facts: [
      "1D CNN",
      "Linear SVC",
      "Reported accuracy: 85%"
    ],

    paragraphs: [
      "This project analyzes application-related text and classifies sentiment using natural language processing techniques.",
      "The approaches used include a one-dimensional Convolutional Neural Network and Linear Support Vector Classifier. The reported accuracy is 0.85; confirm which model the figure refers to before publishing a final evaluation comparison.",
      "The project explores how machine learning and deep learning can be applied to understand user opinions and application feedback."
    ]
  },

  climate: {
    kicker: "PROJECT 04 / NLP",
    title: "Climate Disaster Sentiment Analysis",
    summary: "A text classification experiment focused on climate-disaster-related sentiment.",

    github: "https://github.com/meylasabrina/Climate-Disaster-Sentiment.git",

    facts: [
      "Multinomial Naive Bayes",
      "NLP",
      "Reported accuracy: 81%"
    ],

    paragraphs: [
      "This project applies natural language processing to text related to climate disasters and classifies sentiment using a Multinomial Naive Bayes model.",
      "The reported accuracy is 0.81. Dataset scope, label definitions, preprocessing steps, and further evaluation details can be documented later.",
      "This project demonstrates how text classification can be used to explore public sentiment surrounding climate-related events."
    ]
  },

  // ========================================
  // WHVCSE EXPERIENCE + PHOTO GALLERY
  // ========================================

  whvcse: {
    kicker: "INTERNATIONAL EXPERIENCE / 2026",
    title: "Wuhan Vocational College of Software and Engineering",
    summary: "Three-month International Student Mobility Program in Wuhan, China.",

    facts: [
      "China",
      "3 months",
      "Industrial Internet",
      "Industrial networking & automation"
    ],

    paragraphs: [
      "Participated in an international student mobility program at Wuhan Vocational College of Software and Engineering (WHVCSE).",
      "The learning focus included Industrial Internet, with academic exposure to industrial networking and automation. This experience introduced the connection between digital technologies and industrial systems.",
      "This experience provided an opportunity to learn in an international academic environment and gain exposure to industrial technology."
    ],

    images: [
      "assets/images/foto bersama.jpeg",
      "assets/images/foto mcu.jpeg",
      "assets/images/ifeee.jpeg",
      "assets/images/plc prac foto.jpeg"
    ]
  }
};


// ========================================
// MODAL ELEMENTS
// ========================================

const modal = document.getElementById("detailModal");
const closeModalButton = document.getElementById("modalClose");

const modalTitle = document.getElementById("modalTitle");
const modalKicker = document.getElementById("modalKicker");
const modalSummary = document.getElementById("modalSummary");
const modalFacts = document.getElementById("modalFacts");
const modalDescription = document.getElementById("modalDescription");
const modalGallery = document.getElementById("modalGallery");
const modalLinks = document.getElementById("modalLinks");


// ========================================
// OPEN MODAL
// ========================================

function openDetail(data) {
  if (!data || !modal) return;

  // Project information
  if (modalKicker) {
    modalKicker.textContent = data.kicker;
  }

  if (modalTitle) {
    modalTitle.textContent = data.title;
  }

  if (modalSummary) {
    modalSummary.textContent = data.summary;
  }

  if (modalFacts) {
    modalFacts.innerHTML = data.facts
      .map(fact => `<span>${fact}</span>`)
      .join("");
  }

  if (modalDescription) {
    modalDescription.innerHTML = data.paragraphs
      .map(paragraph => `<p>${paragraph}</p>`)
      .join("");
  }


  // ========================================
  // PROJECT GITHUB LINKS
  // ========================================

  if (modalLinks) {
    if (data.github) {
      modalLinks.innerHTML = `
        <a
          href="${data.github}"
          target="_blank"
          rel="noopener noreferrer"
          class="github-link"
        >
          View on GitHub <span>↗</span>
        </a>
      `;

      modalLinks.style.display = "block";

    } else {
      modalLinks.innerHTML = "";
      modalLinks.style.display = "none";
    }
  }


  // ========================================
  // PHOTO GALLERY
  // Only WHVCSE has images.
  // ========================================

  if (modalGallery) {
    if (data.images && data.images.length > 0) {

      modalGallery.innerHTML = data.images.map((src, index) => `
        <div class="gallery-slot">
          <img
            src="${src}"
            alt="${data.title} - Photo ${index + 1}"
            loading="lazy"
            onerror="this.parentElement.classList.add('image-error')"
          >
        </div>
      `).join("");

      modalGallery.style.display = "grid";

    } else {
      modalGallery.innerHTML = "";
      modalGallery.style.display = "none";
    }
  }


  // ========================================
  // SHOW MODAL
  // ========================================

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  closeModalButton?.focus();
}


// ========================================
// CLOSE MODAL
// ========================================

function closeDetail() {
  if (!modal) return;

  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

closeModalButton?.addEventListener("click", closeDetail);


// Close when clicking outside modal content
modal?.addEventListener("click", event => {
  if (event.target === modal) {
    closeDetail();
  }
});


// Close with Escape key
document.addEventListener("keydown", event => {
  if (
    event.key === "Escape" &&
    modal?.classList.contains("open")
  ) {
    closeDetail();
  }
});


// ========================================
// PROJECT CARD EVENTS
// ========================================

document.querySelectorAll("[data-project]").forEach(card => {
  card.addEventListener("click", () => {
    const selectedProject = projectData[card.dataset.project];

    if (selectedProject) {
      openDetail(selectedProject);
    }
  });
});


// ========================================
// WHVCSE EXPERIENCE EVENT
// ========================================

const whvcseButton = document.getElementById("whvcseOpen");

whvcseButton?.addEventListener("click", () => {
  openDetail(projectData.whvcse);
});


// ========================================
// MOBILE NAVIGATION
// ========================================

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );
});

mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");

    menuToggle?.setAttribute(
      "aria-expanded",
      "false"
    );
  });
});


// ========================================
// ACTIVE NAVIGATION ON SCROLL
// ========================================

const observedSections = document.querySelectorAll(
  "main section[id]"
);

const navLinks = document.querySelectorAll(
  ".main-nav a"
);

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  observedSections.forEach(section => {
    observer.observe(section);
  });
}


// ========================================
// PROJECT COVER IMAGE HANDLER
// ========================================

document.querySelectorAll(".project-cover").forEach(img => {
  const markLoaded = () => {
    img.closest(".project-visual")
      ?.classList.add("image-loaded");
  };

  if (img.complete && img.naturalWidth > 0) {
    markLoaded();
  } else {
    img.addEventListener("load", markLoaded, {
      once: true
    });

    img.addEventListener("error", () => {
      img.hidden = true;

      img.closest(".project-visual")
        ?.classList.remove("image-loaded");
    }, {
      once: true
    });
  }
});


// ========================================
// HOME PORTRAIT & ORGANIZATION IMAGES
// ========================================

document.querySelectorAll(
  ".hero-photo-frame img, .org-photo img"
).forEach(img => {
  const parent = img.closest(
    ".hero-photo-frame, .org-photo"
  );

  const markLoaded = () => {
    parent?.classList.add("has-image");
  };

  if (img.complete && img.naturalWidth > 0) {
    markLoaded();
  } else {
    img.addEventListener("load", markLoaded, {
      once: true
    });
  }

  img.addEventListener("error", () => {
    img.hidden = true;
  }, {
    once: true
  });
});
