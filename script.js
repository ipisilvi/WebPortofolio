document.addEventListener("DOMContentLoaded", function () {
  // ==================================================
  // 1. NAVBAR
  // ==================================================

  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbarMenu = document.getElementById("navbarMenu");

  window.addEventListener("scroll", function () {
    navbar?.classList.toggle("scrolled", window.scrollY > 50);
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (navbarMenu?.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navbarMenu).hide();
      }
    });
  });

  const sections = document.querySelectorAll("section[id]");

  const navObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        const currentId = entry.target.id;

        navLinks.forEach(function (link) {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${currentId}`,
          );
        });
      });
    },
    { threshold: 0.35 },
  );

  sections.forEach(function (section) {
    navObserver.observe(section);
  });

  // ==================================================
  // 2. SCROLL REVEAL
  // ==================================================

  const revealElements = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;

        entry.target.classList.add("active");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 },
  );

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });

  // ==================================================
  // 3. CERTIFICATE DATA
  // ==================================================

  const certificateFolder = document.getElementById("openCertificates");
  const certificateFolderArea = document.getElementById(
    "certificateFolderArea",
  );
  const certificateGallery = document.getElementById("certificateGallery");
  const closeCertificates = document.getElementById("closeCertificates");

  const certificateList = document.getElementById("certificateList");
  const certificatePrev = document.getElementById("certificatePrev");
  const certificateNext = document.getElementById("certificateNext");

  const certificateModal = document.getElementById("certificateModal");
  const certificatePDF = document.getElementById("certificatePDF");
  const certificatePDFNotice = document.getElementById("certificatePDFNotice");

  const modalCertificateTitle = document.getElementById(
    "modalCertificateTitle",
  );
  const closeCertificateModal = document.getElementById(
    "closeCertificateModal",
  );

  const certificates = Array.from({ length: 15 }, function (_, index) {
    const number = String(index + 1).padStart(2, "0");

    return {
      title: `Certificate ${number}`,
      image: `img/certificates/certificate-${number}.jpg`,
      pdf: `img/certificates/certificate-${number}.pdf`,
    };
  });

  // ==================================================
  // 4. RENDER CERTIFICATES
  // ==================================================

  if (certificateList) {
    certificateList.innerHTML = certificates
      .map(function (certificate, index) {
        return `
        <button
          type="button"
          class="certificate-card"
          data-pdf="${certificate.pdf}"
          data-title="${certificate.title}"
          style="--certificate-index: ${index}"
          aria-label="Open ${certificate.title}"
        >
          <div class="certificate-card-image">
            <img
              src="${certificate.image}"
              alt="${certificate.title}"
              loading="lazy"
              onerror="this.classList.add('image-not-found')"
            />
          </div>

          <span>${certificate.title}</span>

          <small>
            View Certificate
            <i class="bi bi-arrow-up-right"></i>
          </small>
        </button>
      `;
      })
      .join("");
  }

  // ==================================================
  // 5. CERTIFICATE FOLDER ANIMATION
  // ==================================================

  if (certificateFolder && certificateGallery) {
    certificateFolder.addEventListener("click", function () {
      if (certificateFolder.disabled) return;

      certificateFolder.disabled = true;
      certificateFolder.classList.add("folder-opening");

      setTimeout(function () {
        certificateFolderArea?.classList.add("folder-hidden");

        certificateGallery.classList.add("active", "certificates-flying");

        certificateGallery.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });

        certificateFolder.disabled = false;

        setTimeout(function () {
          certificateGallery.classList.remove("certificates-flying");
        }, 1200);
      }, 350);
    });
  }

  // ==================================================
  // 6. CLOSE CERTIFICATE GALLERY
  // ==================================================

  if (closeCertificates) {
    closeCertificates.addEventListener("click", function () {
      certificateGallery?.classList.remove("active", "certificates-flying");

      certificateFolderArea?.classList.remove("folder-hidden");
      certificateFolder?.classList.remove("folder-opening");

      if (certificateList) {
        certificateList.scrollTo({
          left: 0,
          behavior: "smooth",
        });
      }

      certificateFolderArea?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    });
  }

  // ==================================================
  // 7. CERTIFICATE HORIZONTAL SCROLL
  // ==================================================

  certificatePrev?.addEventListener("click", function () {
    certificateList?.scrollBy({
      left: -320,
      behavior: "smooth",
    });
  });

  certificateNext?.addEventListener("click", function () {
    certificateList?.scrollBy({
      left: 320,
      behavior: "smooth",
    });
  });

  // ==================================================
  // 8. CERTIFICATE PDF MODAL
  // ==================================================

  function openCertificatePDF(pdf, title) {
    if (!certificateModal || !certificatePDF) return;

    modalCertificateTitle.textContent = title;

    certificatePDFNotice.hidden = true;

    certificatePDF.onload = function () {
      certificatePDFNotice.hidden = true;
    };

    certificatePDF.onerror = function () {
      certificatePDFNotice.hidden = false;
    };

    certificatePDF.src = pdf;

    certificateModal.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  certificateList?.addEventListener("click", function (event) {
    const card = event.target.closest(".certificate-card");

    if (!card) return;

    openCertificatePDF(card.dataset.pdf, card.dataset.title);
  });

  function closePDF() {
    if (!certificateModal || !certificatePDF) return;

    certificateModal.classList.remove("active");
    certificatePDF.src = "";
    document.body.style.overflow = "";
    certificatePDFNotice.hidden = true;
  }

  closeCertificateModal?.addEventListener("click", closePDF);

  certificateModal?.addEventListener("click", function (event) {
    if (event.target === certificateModal) {
      closePDF();
    }
  });

  // ==================================================
  // 9. PROJECT DATA
  // ==================================================

  const projects = [
    {
      name: "Cloudy Cheese",
      category: "Entrepreneurship & Information Systems",
      description:
        "A campus beverage business project featuring Thai Tea Cream Cheese and Matcha Cream Cheese, supported by a digital sales transaction system.",
      image: "img/project-cloudycheese.jpg",
      overview:
        "Cloudy Cheese is a beverage business project developed for BISFEST 2026. The business offers two main products: Thai Tea Cream Cheese and Matcha Cream Cheese.",
      background:
        "This project was developed as part of an entrepreneurship course to explore business opportunities in a campus environment while applying information systems concepts to business operations.",
      objectives:
        "To develop a beverage business concept, organize operational activities, manage financial records, and support sales transactions through a web-based system.",
      contribution:
        "Served as the team leader, coordinating project planning, team responsibilities, business preparation, and the development of a web-based sales transaction system.",
      tools: ["HTML", "CSS", "JavaScript", "Supabase", "Microsoft Excel"],
      status:
        "Business proposal and product concept developed for BISFEST 2026. The supporting sales transaction system is being developed.",
      demoUrl: "./CloudyCheese/index.html",
    },

    {
      name: "FindIt",
      category: "Lost & Found Mobile Application",
      description:
        "A Flutter-based mobile application designed to help users report, browse, and manage information about lost and found belongings.",
      image: "img/project-findit.jpg",
      overview:
        "FindIt is a mobile application concept that provides an organized platform for sharing information about lost and found items.",
      background:
        "Information about lost belongings is often shared through different communication channels, making it difficult to find relevant reports in one place.",
      objectives:
        "To create a mobile application that organizes lost and found item information and makes it easier for users to access relevant reports.",
      contribution:
        "Developed the mobile application using Flutter and Dart, including the application interface and navigation structure.",
      tools: ["Flutter", "Dart"],
      status: "Mobile application prototype developed using Flutter.",
      demoUrl: "./projects/lost-and-found/index.html",
    },

    {
      name: "Festival Kreativitas Mahasiswa 2026",
      category: "Website Development",
      description:
        "A multi-page website presenting information about the Student Creativity Festival at Universitas Pamulang Serang.",
      image: "img/project-festival.jpg",
      overview:
        "This project is a website designed to present festival information, including event details, judges, schedules, documentation, and participant registration.",
      background:
        "The website was developed as an academic project to provide a centralized and accessible source of information for students and other festival participants.",
      objectives:
        "To organize event information into a structured website with clear navigation and accessible content.",
      contribution:
        "Designed and developed the website pages, navigation structure, and content layout using HTML and CSS.",
      tools: ["HTML", "CSS"],
      status: "Website development project completed.",
      demoUrl: "./Festival/index.html",
    },

    {
      name: "Business Intelligence Dashboard",
      category: "Data Analytics & Business Intelligence",
      description:
        "A data analysis project focused on collecting, processing, and presenting business information through an interactive dashboard.",
      image: "img/project-bi.jpg",
      overview:
        "This project demonstrates the process of transforming raw business data into structured information that can be explored through a dashboard.",
      background:
        "Raw data often requires several processing stages before it can be used to support analysis and provide meaningful information.",
      objectives:
        "To organize and process business data, improve data quality, and present relevant information in a clear visual format.",
      contribution:
        "Independently performed data collection, data blending, and data cleansing as part of the project workflow.",
      tools: ["HTML", "CSS", "JavaScript"],
      status: "Interactive dashboard demonstration using sample data.",
      demoUrl: "./Business-Intelligence/index.html",
    },

    {
      name: "HelpDesk",
      category: "Service Request Management System",
      description:
        "A web-based application for submitting, tracking, and managing service requests through a centralized dashboard.",
      image: "img/project-helpdesk.jpg",
      overview:
        "HelpDesk is a web-based Service Request Management System designed to organize service requests, manage tickets, and monitor request progress through a centralized interface.",
      background:
        "Managing service requests manually can make it difficult to monitor ticket status, organize priorities, and track ongoing issues. This project explores a digital approach to making the process more structured.",
      objectives:
        "To provide an organized interface for submitting service requests, managing tickets, updating statuses, monitoring priorities, and viewing service reports.",
      contribution:
        "Designed and developed the user interface, dashboard, request form, ticket management features, status updates, reporting section, and browser-based data storage.",
      tools: ["HTML", "CSS", "JavaScript", "LocalStorage"],
      status:
        "Completed interactive front-end prototype with sample data stored in the browser.",
      demoUrl: "./HelpDesk/index.html",
    },
  ];

  // ==================================================
  // 10. PROJECT ELEMENTS
  // ==================================================

  const projectGrid = document.getElementById("projectGrid");
  const projectModal = document.getElementById("projectModal");

  const closeProjectModal = document.getElementById("closeProjectModal");
  const projectLiveDemoSection = document.getElementById(
    "projectLiveDemoSection",
  );
  const openProjectDemo = document.getElementById("openProjectDemo");

  // ==================================================
  // 11. RENDER PROJECT CARDS
  // ==================================================

  function renderProjects() {
    if (!projectGrid) return;

    projectGrid.innerHTML = "";

    projects.forEach(function (project, index) {
      const card = document.createElement("article");

      card.className = "project-card";

      card.innerHTML = `
        <div class="project-card-image">
          <img
            src="${project.image}"
            alt="${project.name}"
            loading="lazy"
            onerror="this.style.display='none'; this.parentElement.classList.add('image-placeholder');"
          />

          <span class="project-number">
            0${index + 1}
          </span>
        </div>

        <div class="project-card-content">
          <span class="project-category">
            ${project.category}
          </span>

          <h3>${project.name}</h3>

          <p>${project.description}</p>

          <button
            type="button"
            class="project-details-button"
            data-project-index="${index}"
          >
            View Details
            <i class="bi bi-arrow-up-right"></i>
          </button>
        </div>
      `;

      projectGrid.appendChild(card);
    });
  }

  // ==================================================
  // 12. PROJECT DETAIL MODAL
  // ==================================================

  function openProjectDetails(index) {
    const project = projects[index];

    if (!project || !projectModal) return;

    document.getElementById("detailProjectTitle").textContent = project.name;

    document.getElementById("detailProjectCategory").textContent =
      project.category;

    const detailImage = document.getElementById("detailProjectImage");

    detailImage.style.display = "block";
    detailImage.src = project.image;
    detailImage.alt = project.name;

    detailImage.onerror = function () {
      this.style.display = "none";
    };

    document.getElementById("detailOverview").textContent = project.overview;
    document.getElementById("detailBackground").textContent =
      project.background;
    document.getElementById("detailObjectives").textContent =
      project.objectives;
    document.getElementById("detailContribution").textContent =
      project.contribution;
    document.getElementById("detailStatus").textContent = project.status;

    const detailTools = document.getElementById("detailTools");

    detailTools.innerHTML = "";

    project.tools.forEach(function (tool) {
      const tag = document.createElement("span");

      tag.textContent = tool;
      detailTools.appendChild(tag);
    });

    projectLiveDemoSection.hidden = !project.demoUrl;

    const demoDescription = projectLiveDemoSection.querySelector("p");

    if (demoDescription) {
      demoDescription.textContent = `Explore the ${project.name} project demonstration.`;
    }

    openProjectDemo.dataset.demoUrl = project.demoUrl || "";

    projectModal.classList.add("active");
    document.body.classList.add("modal-active");
  }

  // ==================================================
  // 13. PROJECT BUTTON EVENTS
  // ==================================================

  projectGrid?.addEventListener("click", function (event) {
    const button = event.target.closest(".project-details-button");

    if (!button) return;

    const index = Number(button.dataset.projectIndex);

    openProjectDetails(index);
  });

  openProjectDemo?.addEventListener("click", function () {
    const demoUrl = this.dataset.demoUrl;

    if (!demoUrl) return;

    window.open(demoUrl, "_blank", "noopener,noreferrer");
  });

  // ==================================================
  // 14. CLOSE PROJECT MODAL
  // ==================================================

  function closeProjectDetails() {
    projectModal?.classList.remove("active");
    document.body.classList.remove("modal-active");
  }

  closeProjectModal?.addEventListener("click", closeProjectDetails);

  projectModal?.addEventListener("click", function (event) {
    if (event.target === projectModal) {
      closeProjectDetails();
    }
  });

  renderProjects();

  // ==================================================
  // 15. BACK TO TOP
  // ==================================================

  const backToTop = document.getElementById("backToTop");

  window.addEventListener("scroll", function () {
    backToTop?.classList.toggle("show", window.scrollY > 400);
  });

  backToTop?.addEventListener("click", function (event) {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });

  // ==================================================
  // 16. FOOTER YEAR
  // ==================================================

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // ==================================================
  // 17. KEYBOARD ACCESSIBILITY
  // ==================================================

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;

    closePDF();
    closeProjectDetails();
  });

  // ==================================================
  // 18. CONTACT FORM - EMAILJS
  // ==================================================

  const contactForm = document.getElementById("contactForm");
  const contactSubmit = document.getElementById("contactSubmit");
  const contactStatus = document.getElementById("contactStatus");

  const EMAILJS_PUBLIC_KEY = "8mguUWXswKtqfOZ3C";
  const EMAILJS_SERVICE_ID = "service_7mwrzgu";
  const EMAILJS_TEMPLATE_ID = "template_m71z3od";

  if (typeof emailjs !== "undefined") {
    emailjs.init({
      publicKey: EMAILJS_PUBLIC_KEY,
    });
  }

  contactForm?.addEventListener("submit", async function (event) {
    event.preventDefault();

    if (typeof emailjs === "undefined") {
      contactStatus.textContent =
        "Email service is not available. Please try again later.";
      return;
    }

    contactSubmit.disabled = true;

    contactSubmit.innerHTML =
      'Sending Message... <i class="bi bi-hourglass-split"></i>';

    contactStatus.textContent = "";

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        contactForm,
      );

      contactStatus.textContent =
        "Your message has been sent successfully. Thank you!";

      contactStatus.classList.add("success");
      contactStatus.classList.remove("error");

      contactForm.reset();
    } catch (error) {
      console.error("EmailJS Error:", error);

      contactStatus.textContent =
        "Error: " + (error.text || error.message || "Unknown error");

      contactStatus.classList.add("error");
      contactStatus.classList.remove("success");
    } finally {
      contactSubmit.disabled = false;

      contactSubmit.innerHTML = 'Send Message <i class="bi bi-send"></i>';
    }
  });

  // ==================================================
  // 19. CONSOLE
  // ==================================================

  console.log("Portfolio website successfully loaded!");
  console.log("Welcome to Siti Silviawati's Portfolio.");
});
