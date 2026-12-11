// PAGE NAVIGATION

const pageNames = {
    dashboard: "Overview",
    screening: "Health Screening",
    explainability: "Explainable AI",
    simulator: "What-If Simulator",
    analytics: "Data Analytics",
    prevention: "Preventive Care",
    about: "About PreventIQ"
};

function showPage(pageId) {

    document.querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active-page");
        });

    document.getElementById(pageId)
        .classList.add("active-page");

    document.querySelectorAll(".nav-link")
        .forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.page === pageId
            );

        });

    document.getElementById("pageTitle").textContent =
        pageNames[pageId];

    document.querySelector(".sidebar")
        .classList.remove("open");

    window.scrollTo(0, 0);
}

document.querySelectorAll(".nav-link")
    .forEach(button => {

        button.addEventListener("click", () => {
            showPage(button.dataset.page);
        });

    });


// MOBILE SIDEBAR

document.getElementById("menuBtn")
    .addEventListener("click", () => {

        document.querySelector(".sidebar")
            .classList.toggle("open");

    });


// HEALTH SCREENING

document.getElementById("healthForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const age = Number(
            document.getElementById("age").value
        );

        const bmi = Number(
            document.getElementById("bmi").value
        );

        const bp =
            document.getElementById("bp").value;

        const cholesterol =
            document.getElementById("cholesterol").value;

        const activity =
            document.getElementById("activity").value;

        const smoking =
            document.getElementById("smoking").value;

        const heart =
            document.getElementById("heart").value;

        const health =
            document.getElementById("health").value;

        const fruits =
            document.getElementById("fruits").value;

        const vegetables =
            document.getElementById("vegetables").value;

        const suggestions = [];

        if (bmi >= 25) {
            suggestions.push(
                "Discuss healthy weight management with a healthcare professional."
            );
        }

        if (bp === "Yes") {
            suggestions.push(
                "Discuss blood pressure monitoring with a clinician."
            );
        }

        if (cholesterol === "Yes") {
            suggestions.push(
                "Discuss cholesterol screening and balanced nutrition."
            );
        }

        if (activity === "Inactive") {
            suggestions.push(
                "Explore regular physical activity suitable for you."
            );
        }

        if (smoking === "Yes") {
            suggestions.push(
                "If you currently smoke, explore smoking cessation support."
            );
        }

        if (heart === "Yes" || health === "Poor") {
            suggestions.push(
                "Discuss your health history with a healthcare professional."
            );
        }

        if (fruits === "No" || vegetables === "No") {
            suggestions.push(
                "Explore a varied and balanced diet."
            );
        }

        if (suggestions.length === 0) {
            suggestions.push(
                "Maintain healthy habits and discuss routine screening."
            );
        }

        document.getElementById("screeningResult").innerHTML = `
            <div class="result-box">

                <h2>Health Profile Completed</h2>

                <p>Age: ${age} years</p>
                <p>BMI: ${bmi}</p>

                <br>

                <h3>Preventive Awareness Suggestions</h3>

                <ul>
                    ${suggestions.map(item =>
                        `<li>${item}</li>`
                    ).join("")}
                </ul>

                <p class="notice">
                    These are rule-based awareness suggestions.
                    Machine learning prediction is not yet connected.
                    This is not a medical diagnosis.
                </p>

                <button class="primary-btn"
                        onclick="showPage('simulator')">
                    Explore What-If Simulator
                </button>

            </div>
        `;

        document.getElementById("simBMI").value = bmi;
        document.getElementById("bmiValue").textContent = bmi;

        document.getElementById("simActivity").value =
            activity;

        document.getElementById("simBP").value = bp;

        document.getElementById("screeningResult")
            .scrollIntoView({ behavior: "smooth" });

    });


// BMI SLIDER

const bmiSlider = document.getElementById("simBMI");

bmiSlider.addEventListener("input", function() {

    document.getElementById("bmiValue").textContent =
        this.value;

});


// SIMULATOR UI

document.getElementById("simulateBtn")
    .addEventListener("click", function() {

        const bmi = Number(bmiSlider.value);

        const activity =
            document.getElementById("simActivity").value;

        const bp =
            document.getElementById("simBP").value;

        document.getElementById("simulationResult").innerHTML = `
            <div class="result-box">

                <h2>Scenario Created Successfully</h2>

                <p>Simulated BMI: ${bmi}</p>

                <p>Physical Activity: ${activity}</p>

                <p>High Blood Pressure: ${bp}</p>

                <p class="notice">
                    Scenario inputs are ready.
                    Connect the trained ML model to calculate
                    the corresponding model score.
                </p>

            </div>
        `;

    });

    Papa.parse("data/diabetes.csv", {
    download: true,
    header: true,
    dynamicTyping: true,
    skipEmptyLines: true,

    complete: function(results) {
        const dataset = results.data;

        console.log("Dataset connected successfully!");
        console.log("Total records:", dataset.length);
        console.log(dataset.slice(0, 5));
    },

    error: function(error) {
        console.error("Dataset loading failed:", error);
    }
});