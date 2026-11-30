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

document.querySelectorAll('.audit-compliance-sidebar-item').forEach(item => {
    item.addEventListener('click', function () {

        document.querySelectorAll('.audit-compliance-sidebar-item')
            .forEach(i => i.classList.remove('active'));

        document.querySelectorAll('.audit-content-panel')
            .forEach(p => p.classList.remove('active'));

        this.classList.add('active');

        document.getElementById(this.dataset.target)
            .classList.add('active');
    });
});
