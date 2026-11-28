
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

const slidesData = [

    {
        label: "WASTEWATER TREATMENT",
        heading: "Advanced",
        title: "ETP & STP Solutions",
        ending: "for Industries",
        description: "Advanced wastewater treatment plant design, construction and installation."
    },

    {
        label: "ENVIRONMENTAL CONSULTANCY",
        heading: "Expert",
        title: "Environmental Consultancy",
        ending: "for Your Business",
        description: "Professional environmental approvals, audits and industrial compliance."
    },

    {
        label: "WATER TREATMENT",
        heading: "Sustainable",
        title: "Water Treatment Solutions",
        ending: "for a Better Future",
        description: "Innovative water purification and wastewater management solutions for industries."
    },

    {
        label: "INDUSTRIAL COMPLIANCE",
        heading: "Complete",
        title: "Industrial Compliance",
        ending: "Made Simple",
        description: "Reliable environmental monitoring, laboratory testing and regulatory support."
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

const contactForm = document.querySelector(".contact-form-card form");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const phone = document.getElementById("contactPhone").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const service = document.getElementById("contactService").value;
    const message = document.getElementById("contactMessage").value.trim();

    // V-CARE BUSINESS DETAILS
    const whatsappNumber = "91XXXXXXXXXX";
    const businessEmail = "yourbusiness@gmail.com";

    const enquiryMessage = `
NEW WEBSITE ENQUIRY - V-CARE SERVICES

Name: ${name}
Phone: ${phone}
Email: ${email}
Service Required: ${service}

Message:
${message}
`;

    // WHATSAPP URL
    const whatsappURL =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiryMessage)}`;

    // GMAIL URL
    const gmailURL =
        `https://mail.google.com/mail/?view=cm&fs=1&to=${businessEmail}&su=${encodeURIComponent("New Website Enquiry - V-Care Services")}&body=${encodeURIComponent(enquiryMessage)}`;

    // OPEN BOTH
    const whatsappWindow = window.open(whatsappURL, "_blank");

    const gmailWindow = window.open(gmailURL, "_blank");

    if (!whatsappWindow || !gmailWindow) {
        alert("Please allow pop-ups to open WhatsApp and Gmail.");
    }

    contactForm.reset();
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