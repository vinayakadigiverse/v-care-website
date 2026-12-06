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

    "etp-guide": {
        title: "Understanding Effluent Treatment Plants",
        category: "Water Treatment",
        date: "30 November 2026",
        image: "assets/blog-01.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Effluent Treatment Plants (ETPs) are designed to treat
                industrial wastewater before it is discharged or reused.
                Industrial processes generate wastewater containing
                different contaminants that require appropriate treatment.
            </p>

            <h2>Why ETPs Are Important</h2>
            <p>
                ETPs help industries manage wastewater, reduce pollutant
                loads and support environmental compliance.
            </p>

            <h2>How an ETP Works</h2>
            <p>
                Treatment generally involves a combination of physical,
                chemical and biological processes depending on the
                characteristics of the wastewater.
            </p>
        `
    },

    "compliance-guide": {
        title: "Why Environmental Compliance Matters",
        category: "Environmental Compliance",
        date: "30 November 2026",
        image: "assets/blog-02.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Environmental compliance plays an important role in
                responsible industrial operations. Industries must
                understand and comply with applicable environmental
                regulations and requirements.
            </p>

            <h2>Why Compliance Matters</h2>
            <p>
                Compliance helps organizations manage environmental risks,
                maintain required approvals and operate responsibly.
            </p>
        `
    },

    "stp-guide": {
        title: "How Sewage Treatment Plants Work",
        category: "Water Treatment",
        date: "30 November 2026",
        image: "assets/blog-03.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Sewage Treatment Plants (STPs) treat domestic sewage
                to reduce contaminants and make the treated water
                suitable for approved discharge or reuse applications.
            </p>

            <h2>Treatment Process</h2>
            <p>
                Sewage treatment commonly involves preliminary,
                biological and final treatment processes.
                The process depends on the plant design and
                treated water requirements.
            </p>
        `
    },

    "industrial-wastewater": {
        title: "Managing Industrial Wastewater Effectively",
        category: "Industrial Solutions",
        date: "30 November 2026",
        image: "assets/blog-04.jpg",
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
        image: "assets/blog-05.jpg",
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
        image: "assets/blog-06.jpg",
        content: `
            <h2>Introduction</h2>
            <p>
                Water testing helps assess water quality and determine
                whether water meets the requirements of its intended use.
            </p>

            <h2>Parameters Tested</h2>
            <p>
                Depending on the testing requirements, analysis may
                include pH, TDS, suspended solids, chemical parameters
                and other relevant indicators.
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