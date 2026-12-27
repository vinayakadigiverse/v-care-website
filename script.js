/* =========================================
   MOBILE NAVIGATION DRAWER
========================================= */

const menuToggle = document.getElementById("mobileMenuToggle");
const menuClose = document.getElementById("mobileMenuClose");
const navbarMenu = document.getElementById("mainNavbar");
const menuOverlay = document.getElementById("mobileMenuOverlay");

function openMobileMenu() {

    navbarMenu.classList.add("show");
    menuOverlay.classList.add("show");

    document.body.classList.add("mobile-menu-open");

    menuToggle.setAttribute("aria-expanded", "true");

}

function closeMobileMenu() {

    navbarMenu.classList.remove("show");
    menuOverlay.classList.remove("show");

    document.body.classList.remove("mobile-menu-open");

    menuToggle.setAttribute("aria-expanded", "false");

}

// OPEN MENU
menuToggle.addEventListener("click", openMobileMenu);

// CLOSE MENU
menuClose.addEventListener("click", closeMobileMenu);

// CLOSE WHEN CLICKING OVERLAY
menuOverlay.addEventListener("click", closeMobileMenu);

// CLOSE WHEN CLICKING A NAVIGATION LINK
navbarMenu.querySelectorAll(".nav-link:not(.dropdown-toggle), .dropdown-item")
    .forEach(link => {

        link.addEventListener("click", closeMobileMenu);

    });

// CLOSE USING ESCAPE KEY
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeMobileMenu();
    }

});

// RESET WHEN RESIZING TO DESKTOP
window.addEventListener("resize", function() {

    if (window.innerWidth > 991) {
        closeMobileMenu();
    }

});

// =========================================
// SECTION 02: HERO SLIDER
// =========================================

const heroSlides = document.querySelectorAll(".hero-background");
const indicators = document.querySelectorAll(".indicator");

const heroContent = document.querySelector(".hero-content");

const heroLabel = document.getElementById("hero-label");
const changingText = document.getElementById("changing-text");
const changingTitle = document.getElementById("hero-title");
const changingDescription = document.getElementById("changing-description");

/* =========================================
   HERO SLIDER DATA - 6 V-CARE SERVICES
========================================= */

const slidesData = [

    /* SERVICE 01 */
    {
        label: "WASTEWATER TREATMENT",
        heading: "Advanced",
        title: "ETP & STP Construction",
        ending: "for Industries",
        description: "Expert design, engineering and construction of efficient Effluent and Sewage Treatment Plants tailored to industrial wastewater management needs."
    },

    /* SERVICE 02 */
    {
        label: "PLANT MANAGEMENT",
        heading: "Reliable",
        title: "Operation & Maintenance",
        ending: "for Peak Performance",
        description: "Professional treatment plant operation, preventive maintenance and technical support to ensure reliable performance and long-term operational efficiency."
    },

    /* SERVICE 03 */
    {
        label: "ENVIRONMENTAL CONSULTANCY",
        heading: "Expert",
        title: "Consultancy & Laboratory Testing",
        ending: "for Industries",
        description: "Comprehensive environmental consultancy and laboratory testing services to evaluate environmental parameters and support informed industrial decisions."
    },

    /* SERVICE 04 */
    {
        label: "ENVIRONMENTAL APPROVALS",
        heading: "Seamless",
        title: "Environmental Clearances",
        ending: "& Approvals",
        description: "Professional assistance with environmental clearances, statutory permissions and regulatory approvals to help industries meet applicable requirements."
    },

    /* SERVICE 05 */
    {
        label: "ENVIRONMENTAL ASSESSMENT",
        heading: "Comprehensive",
        title: "Environmental Audits",
        ending: "for Responsible Operations",
        description: "Detailed environmental audits to assess industrial practices, identify compliance gaps and recommend practical improvements for sustainable operations."
    },

    /* SERVICE 06 */
    {
        label: "POLLUTION CONTROL",
        heading: "Pollution",
        title: "NOC / CTE / CTO Assistance",
        ending: "for Your Business",
        description: "Reliable assistance with Pollution NOC, Consent to Establish and Consent to Operate applications, documentation and regulatory coordination."
    }

];
let currentSlide = 0;
let sliderInterval;

// =========================================
// CHANGE SLIDE CONTENT
// =========================================

function changeHeroSlide(index) {

    currentSlide = index;

    // Remove previous animation
    heroContent.classList.remove("animate-in");

    // Change background
    heroSlides.forEach((slide, i) => {
        slide.classList.toggle("active", i === index);
    });

    // Change indicators
    indicators.forEach((indicator, i) => {
        indicator.classList.toggle("active", i === index);
    });

    // Update all text
    heroLabel.textContent = slidesData[index].label;

    changingTitle.innerHTML =
        `${slidesData[index].heading}
        <span id="changing-text">${slidesData[index].title}</span>
        ${slidesData[index].ending}`;

    changingDescription.textContent = slidesData[index].description;

    // Restart animation
    void heroContent.offsetWidth;

    heroContent.classList.add("animate-in");
}

// =========================================
// AUTOMATIC SLIDER
// =========================================

function startHeroSlider() {

    clearInterval(sliderInterval);

    sliderInterval = setInterval(() => {

        let nextSlide = (currentSlide + 1) % heroSlides.length;

        changeHeroSlide(nextSlide);

    }, 5000);

}

// =========================================
// MANUAL SLIDE INDICATORS
// =========================================

indicators.forEach((indicator, index) => {

    indicator.addEventListener("click", () => {

        changeHeroSlide(index);
        startHeroSlider();

    });

});

// Start slider
startHeroSlider();

// =========================================
// V-CARE CONTACT FORM - WHATSAPP & GMAIL
// =========================================
// =========================================
// V-CARE CONTACT FORM - WEB3FORMS + WHATSAPP
// =========================================

const contactForm = document.querySelector(".contact-form-card form");

contactForm.addEventListener("submit", async function (e) {

    e.preventDefault();

    const submitBtn = contactForm.querySelector('button[type="submit"]');

    // Business WhatsApp Number
    const whatsappNumber = "918815866625";

    // Get Form Data
    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("contactMessage").value.trim();

    // Prepare WhatsApp Message
    const enquiryMessage = `
NEW WEBSITE ENQUIRY - V-CARE SERVICES

Name: ${name}

Phone: ${phone}

Email: ${email}

Service Required: ${service}

Message:
${message}

--------------------------------
Enquiry received from V-Care Website
`;

    // WhatsApp URL
    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`;

    // Open blank tab immediately to avoid popup blocking
    const whatsappWindow = window.open("about:blank", "_blank");

    // Disable Button
    submitBtn.disabled = true;
    submitBtn.innerHTML = "Sending Enquiry...";

    try {

        // Submit to Web3Forms
        const formData = new FormData(contactForm);

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const result = await response.json();

        if (result.success) {

            // Open WhatsApp after successful email submission
            if (whatsappWindow) {
                whatsappWindow.location.href = whatsappURL;
            }

            alert("Your enquiry has been submitted successfully!");

            contactForm.reset();

        } else {

            if (whatsappWindow) {
                whatsappWindow.close();
            }

            alert("Email sending failed: " + result.message);

        }

    } catch (error) {

        if (whatsappWindow) {
            whatsappWindow.close();
        }

        alert("Something went wrong. Please try again.");

        console.error(error);

    } finally {

        submitBtn.disabled = false;

        submitBtn.innerHTML = `
            Submit Enquiry
            <i class="bi bi-arrow-up-right"></i>
        `;

    }

});
// =========================================
// SECTION 08: FAQ ACCORDION
// =========================================

document.querySelectorAll(".faq-question").forEach((question) => {

    question.addEventListener("click", () => {

        const currentItem = question.closest(".faq-item");
        const isOpen = currentItem.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach((item) => {
            item.classList.remove("active");
        });

        if (!isOpen) {
            currentItem.classList.add("active");
        }

    });

});

// =========================================
// FOOTER: AUTOMATIC COPYRIGHT YEAR
// =========================================

document.getElementById("footer-year").textContent =
    new Date().getFullYear();


    //NAVIGATION SERVICES DROPDOWN HOVER
    document.querySelectorAll(".navbar .nav-item.dropdown").forEach(item => {
    const toggle = item.querySelector(".dropdown-toggle");

    item.addEventListener("mouseenter", () => {
        if (window.innerWidth >= 992) {
            bootstrap.Dropdown.getOrCreateInstance(toggle).show();
        }
    });

    item.addEventListener("mouseleave", () => {
        if (window.innerWidth >= 992) {
            bootstrap.Dropdown.getOrCreateInstance(toggle).hide();
        }
    });
});

//about us page javascript
/* =========================================
   TEAM CAROUSEL
========================================= */

(function () {

    const track = document.getElementById("teamTrack");

    if (!track) return;

    const slides = track.querySelectorAll(".team-slide");

    const nextBtn = document.getElementById("teamNext");
    const prevBtn = document.getElementById("teamPrev");

    const current = document.getElementById("teamCurrent");
    const total = document.getElementById("teamTotal");
    const progress = document.getElementById("teamProgressBar");

    let index = 0;
    let timer;

    const totalSlides = slides.length;

    total.textContent = String(totalSlides).padStart(2, "0");

    function showSlide() {

        track.style.transform =
            "translateX(-" + (index * 100) + "%)";

        current.textContent =
            String(index + 1).padStart(2, "0");

        progress.style.width =
            ((index + 1) / totalSlides * 100) + "%";

    }

    function nextSlide() {

        index = (index + 1) % totalSlides;

        showSlide();

    }

    function previousSlide() {

        index = (index - 1 + totalSlides) % totalSlides;

        showSlide();

    }

    function startSlider() {

        clearInterval(timer);

        timer = setInterval(function () {

            nextSlide();

        }, 3000);

    }

    nextBtn.addEventListener("click", function () {

        nextSlide();
        startSlider();

    });

    prevBtn.addEventListener("click", function () {

        previousSlide();
        startSlider();

    });

    showSlide();
    startSlider();

})();


