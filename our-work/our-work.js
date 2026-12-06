document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".project-filter-btn");
    const projectCards = document.querySelectorAll(".portfolio-project-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", function () {

            const filter = this.dataset.filter;

            filterButtons.forEach(btn => btn.classList.remove("active"));
            this.classList.add("active");

            projectCards.forEach(card => {

                const category = card.dataset.category;

                if (filter === "all" || category === filter) {
                    card.classList.remove("hide-project");
                } else {
                    card.classList.add("hide-project");
                }

            });

        });

    });

});

document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".stat-number").forEach(counter => {

        const target = parseInt(counter.dataset.target);
        let count = 0;
        const increment = Math.ceil(target / 100);

        function updateNumber() {
            count += increment;

            if (count >= target) {
                counter.textContent = target;
                return;
            }

            counter.textContent = count;
            requestAnimationFrame(updateNumber);
        }

        updateNumber();

    });

});