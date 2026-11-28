document.querySelectorAll(".show-more-btn").forEach(button => {

    button.addEventListener("click", function () {

        const features = this.closest(".solution-features");

        features.classList.toggle("expanded");

        const expanded = features.classList.contains("expanded");

        this.innerHTML = expanded
            ? 'Show Less <i class="bi bi-chevron-up"></i>'
            : 'Show More <i class="bi bi-chevron-down"></i>';

    });

});