const year1Btn = document.getElementById("year1Btn")
const year2Btn = document.getElementById("year2Btn")
const year3Btn = document.getElementById("year3Btn")
const year4Btn = document.getElementById("year4Btn")

const year1Results = document.getElementById("year1Results")
const year2Results = document.getElementById("year2Results")
const year3Results = document.getElementById("year3Results")
const year4Results = document.getElementById("year4Results")

const backToTopBtn = document.getElementById('backToTopBtn');

const navbarCollapse = document.querySelector(".navbar-collapse");
const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");

const contactModal = document.getElementById("contactModal");

function showResults(selectedResults, selectedButton) {
    year1Results.classList.add("d-none");
    year2Results.classList.add("d-none");
    year3Results.classList.add("d-none");
    year4Results.classList.add("d-none");

    selectedResults.classList.remove("d-none");

    year1Btn.classList.replace("btn-primary", "btn-outline-primary");
    year2Btn.classList.replace("btn-primary", "btn-outline-primary");
    year3Btn.classList.replace("btn-primary", "btn-outline-primary");
    year4Btn.classList.replace("btn-primary", "btn-outline-primary");

    selectedButton.classList.replace("btn-outline-primary", "btn-primary");


};

year1Btn.addEventListener("click", function() {
    showResults(year1Results, year1Btn);
});

year2Btn.addEventListener("click", function() {
    showResults(year2Results, year2Btn);
});

year3Btn.addEventListener("click", function() {
    showResults(year3Results, year3Btn);
});

year4Btn.addEventListener("click", function() {
    showResults(year4Results, year4Btn);
});

window.addEventListener("scroll", function(){
    if (window.scrollY > 300) {
        backToTopBtn.classList.remove("d-none");
    } else {
        backToTopBtn.classList.add("d-none");
    }
})

contactModal.addEventListener("hide.bs.modal", function() {
    if (contactModal.contains(document.activeElement)) {
        document.activeElement.blur();
    }
});

backToTopBtn.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        if (navbarCollapse.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(
                navbarCollapse, { toggle: false }
            ).hide();
        }
    });
});
