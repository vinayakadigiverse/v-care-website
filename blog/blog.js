document.querySelectorAll(".blog-topic-btn").forEach(button => {

    button.addEventListener("click", function () {

        const filter = this.dataset.filter;

        document.querySelectorAll(".blog-topic-btn").forEach(btn =>
            btn.classList.remove("active")
        );

        this.classList.add("active");

        document.querySelectorAll(".blog-main-card").forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});



/* =========================================
   BLOG DATA
========================================= */

const blogs = {

    
    "industrial-wastewater": {
        title: "Managing Industrial Wastewater Effectively",
        category: "Industrial Solutions",
        date: "30 December 2026",
        image: "/assets/images/blog2.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Industrial wastewater management requires understanding
                the nature of wastewater, its source, treatment
                requirements and the intended disposal or reuse method.
            </p>

            <h2>Effective Management</h2>
            <p>
                Appropriate treatment systems, regular monitoring
                and operational maintenance are important elements
                of effective wastewater management.
            </p>
        `
    },

    "sustainability-guide": {
        title: "Building More Sustainable Industrial Practices",
        category: "Sustainability",
        date: "30 November 2026",
        image: "/assets/images/blog2 new.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Sustainable industrial practices focus on responsible
                resource utilization, waste reduction and improved
                environmental performance.
            </p>

            <h2>Improving Sustainability</h2>
            <p>
                Water reuse, energy efficiency, waste management
                and process optimization can contribute to
                improved industrial sustainability.
            </p>
        `
    },

    "water-testing": {
        title: "Understanding Industrial Water Testing",
        category: "Environmental Compliance",
        date: "30 November 2026",
        image: "/assets/images/blog1.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Water testing helps assess water quality and determine
                whether water meets the requirements of its intended use.

                Industrial water testing is an essential process for evaluating water quality and ensuring it meets the required standards for industrial applications. It involves analysing various physical, chemical, and biological parameters to identify impurities, contaminants, and potential risks that may affect industrial operations.

Water testing helps industries monitor water quality, maintain process efficiency, protect equipment from corrosion and scaling, and ensure compliance with environmental and regulatory standards. Regular testing also helps identify water treatment requirements, improve operational performance, and support safe and sustainable water management.

Whether water is used for manufacturing, cooling systems, boilers, or wastewater treatment, accurate testing provides valuable insights into its suitability for the intended purpose.
            </p>

            <h2>Parameters Tested</h2>
            <p>
                Depending on the testing requirements, analysis may
                include pH, TDS, suspended solids, chemical parameters
                and other relevant indicators.## Parameters Tested

Our industrial water testing services cover a comprehensive range of physical, chemical, and biological parameters to provide accurate insights into water quality and its suitability for different industrial applications.

Depending on specific industry requirements, our water quality analysis may include pH levels, Total Dissolved Solids (TDS), Total Suspended Solids (TSS), turbidity, hardness, alkalinity, chlorides, sulphates, dissolved oxygen, chemical oxygen demand (COD), biochemical oxygen demand (BOD), heavy metals, and microbiological parameters.

These detailed water quality assessments help identify contamination, evaluate treatment efficiency, prevent equipment damage, and ensure compliance with applicable environmental and industrial water quality standards.

We support industries with reliable industrial water testing, water quality analysis, and laboratory testing solutions to promote efficient operations, regulatory compliance, and sustainable water management.
            </p>
        `
    }

};


/* =========================================
   BLOG NAVIGATION
========================================= */

const blogListing = document.querySelector(".blog-main-section");
const articleView = document.getElementById("blog-article-view");
const backButton = document.getElementById("blog-back-btn");

function openBlog(id) {

    const blog = blogs[id];

    if (!blog) return;

    document.getElementById("article-title").textContent = blog.title;
    document.getElementById("article-category").textContent = blog.category;
    document.getElementById("article-date").textContent = blog.date;

    const articleImage = document.getElementById("article-image");
    articleImage.src = blog.image;
    articleImage.alt = blog.title;

    document.getElementById("article-body").innerHTML = blog.content;

    blogListing.style.display = "none";
    articleView.style.display = "block";

    window.scrollTo({ top: 0, behavior: "smooth" });

}


/* =========================================
   CLICK BLOG CARD
========================================= */

document.querySelectorAll(".blog-main-card").forEach(card => {

    card.addEventListener("click", function (event) {

        if (event.target.closest(".blog-read-link")) {
            event.preventDefault();
        }

        const id = this.dataset.post;

        if (!id) return;

        history.pushState({}, "", "?post=" + id);

        openBlog(id);

    });

});


/* =========================================
   BACK TO ARTICLES
========================================= */

backButton.addEventListener("click", function () {

    history.pushState({}, "", window.location.pathname);

    articleView.style.display = "none";
    blogListing.style.display = "block";

    window.scrollTo({ top: 0, behavior: "smooth" });

});


/* =========================================
   DIRECT URL / REFRESH SUPPORT
========================================= */

function checkURL() {

    const params = new URLSearchParams(window.location.search);
    const post = params.get("post");

    if (post && blogs[post]) {
        openBlog(post);
    } else {
        articleView.style.display = "none";
        blogListing.style.display = "block";
    }

}

window.addEventListener("popstate", checkURL);

checkURL();

/* =========================================
   BLOG TOPIC FILTER
========================================= */

document.querySelectorAll(".blog-topic-btn").forEach(button => {

    button.addEventListener("click", function () {

        const filter = this.dataset.filter;

        document.querySelectorAll(".blog-topic-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        document.querySelectorAll(".blog-main-card").forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });

    });

});