
// ----------------------------------
// 1. SELECT HTML ELEMENTS
// ----------------------------------

const steps = document.querySelectorAll(".form-content");
const sidebarSteps = document.querySelectorAll(".step");

const nextButton = document.getElementById("next-button");
const planNextButton = document.getElementById("plan-next-button");
const addonNextButton = document.getElementById("addon-next-button");
const confirmButton = document.getElementById("confirm-button");

const nameInput = document.getElementById("userName");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const planCards = document.querySelectorAll(".plan_card");
const addonCards = document.querySelectorAll(".addon_card");

const billingToggle = document.getElementById("billing-toggle");


// ----------------------------------
// 2. STORE USER SELECTIONS
// ----------------------------------

let currentStep = 1;

let selectedPlan = null;
let selectedAddons = [];

let isYearly = false;

const plans = {
    Arcade: { monthly: 9, yearly: 90 },
    Advanced: { monthly: 12, yearly: 120 },
    Pro: { monthly: 15, yearly: 150 }
};

const addons = {
    "Online Services": { monthly: 1, yearly: 10 },
    "Larger Storage": { monthly: 2, yearly: 20 },
    "Customizable Profile": { monthly: 2, yearly: 20 }
};


// ----------------------------------
// 3. NAVIGATION BETWEEN STEPS
// ----------------------------------

// function showStep(stepNumber) {

//     currentStep = stepNumber;

//     steps.forEach((step) => {
//         step.classList.remove("active-content");
//     });

//     document.getElementById(`step-${stepNumber}`)
//         .classList.add("active-content");

//     sidebarSteps.forEach((step) => {
//         step.classList.remove("active");

//         if (Number(step.dataset.step) === stepNumber) {
//             step.classList.add("active");
//         }
//     });
// }


function showStep(stepNumber) {

    currentStep = stepNumber;

    steps.forEach((step) => {
        step.classList.remove("active-content");
    });

    const activeStep = document.getElementById(`step-${stepNumber}`);

    activeStep.classList.add("active-content");

    console.log("Current Step:", currentStep);
    console.log("Active Step:", activeStep);
    console.log("Display:", getComputedStyle(activeStep).display);

    sidebarSteps.forEach((step) => {
        step.classList.remove("active");

        if (Number(step.dataset.step) === stepNumber) {
            step.classList.add("active");
        }
    });
}




function validatePersonalInfo() {

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();

    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const phoneError = document.getElementById("phone-error");

    // Clear previous errors
    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";

    nameInput.classList.remove("invalid");
    emailInput.classList.remove("invalid");
    phoneInput.classList.remove("invalid");

    let isValid = true;

    if (name === "") {
        nameError.textContent = "This field is required";
        nameInput.classList.add("invalid");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        emailError.textContent = "This field is required";
        emailInput.classList.add("invalid");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address";
        emailInput.classList.add("invalid");
        isValid = false;
    }

    if (phone === "") {
        phoneError.textContent = "This field is required";
        phoneInput.classList.add("invalid");
        isValid = false;
    }

    return isValid;
}


// Next button on Step 1
nextButton.addEventListener("click", function () {

    if (validatePersonalInfo()) {
        showStep(2);
    }

});


// ----------------------------------
// 5. STEP 2 PLAN SELECTION
// ----------------------------------

planCards.forEach((card) => {

    card.addEventListener("click", function () {

        // Remove selection from all cards
        planCards.forEach((plan) => {
            plan.classList.remove("selected");
        });

        // Select clicked card
        card.classList.add("selected");

        // Store selected plan
        selectedPlan = card.dataset.plan;

        document.getElementById("plan-error").textContent = "";

    });

});


// Select a plan using keyboard
planCards.forEach((card) => {
    card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            card.click();
        }
    });
});


// ----------------------------------
// 6. MONTHLY / YEARLY BILLING
// ----------------------------------

billingToggle.addEventListener("change", function () {

    isYearly = billingToggle.checked;

    document.getElementById("monthly-label")
        .classList.toggle("selected-label", !isYearly);

    document.getElementById("yearly-label")
        .classList.toggle("selected-label", isYearly);

    // Update plan prices
    planCards.forEach((card) => {

        const planName = card.dataset.plan;
        const price = isYearly
            ? plans[planName].yearly
            : plans[planName].monthly;

        const priceText = isYearly
            ? `$${price}/yr`
            : `$${price}/mo`;

        card.querySelector(".plan-price").textContent = priceText;

        card.querySelector(".yearly-benefit").style.display =
            isYearly ? "block" : "none";

    });

    // Update add-on prices
    addonCards.forEach((card) => {

        const addonName = card.dataset.addon;

        const price = isYearly
            ? addons[addonName].yearly
            : addons[addonName].monthly;

        card.querySelector(".addon-price").textContent =
            isYearly ? `+$${price}/yr` : `+$${price}/mo`;

    });

});


// Next button on Step 2
planNextButton.addEventListener("click", function () {

    if (selectedPlan === null) {
        document.getElementById("plan-error").textContent =
            "Please select a plan";
        return;
    }

    showStep(3);

});


// ----------------------------------
// 7. STEP 3 ADD-ON SELECTION
// ----------------------------------

addonCards.forEach((card) => {

    const checkbox = card.querySelector(".addon-checkbox");

    // Clicking the card toggles its checkbox
    card.addEventListener("click", function (event) {

        if (event.target !== checkbox) {
            checkbox.checked = !checkbox.checked;
        }

        card.classList.toggle("selected", checkbox.checked);

        const addonName = card.dataset.addon;

        if (checkbox.checked) {

            if (!selectedAddons.includes(addonName)) {
                selectedAddons.push(addonName);
            }

        } else {

            selectedAddons = selectedAddons.filter(
                (addon) => addon !== addonName
            );

        }

    });

    // Keep card appearance in sync with checkbox
    checkbox.addEventListener("change", function () {

        card.classList.toggle("selected", checkbox.checked);

        const addonName = card.dataset.addon;

        if (checkbox.checked) {

            if (!selectedAddons.includes(addonName)) {
                selectedAddons.push(addonName);
            }

        } else {

            selectedAddons = selectedAddons.filter(
                (addon) => addon !== addonName
            );

        }

    });

});


// Next button on Step 3
addonNextButton.addEventListener("click", function () {

    displaySummary();
    showStep(4);

});


// ----------------------------------
// 8. DISPLAY SUMMARY
// ----------------------------------

function displaySummary() {

    const planPrice = isYearly
        ? plans[selectedPlan].yearly
        : plans[selectedPlan].monthly;

    const frequency = isYearly ? "Yearly" : "Monthly";
    const suffix = isYearly ? "/yr" : "/mo";

    document.getElementById("summary-plan-name").textContent =
        `${selectedPlan} (${frequency})`;

    document.getElementById("summary-plan-price").textContent =
        `$${planPrice}${suffix}`;

    const summaryAddons = document.getElementById("summary-addons");

    summaryAddons.innerHTML = "";

    let total = planPrice;

    selectedAddons.forEach((addonName) => {

        const addonPrice = isYearly
            ? addons[addonName].yearly
            : addons[addonName].monthly;

        total += addonPrice;

        const addonElement = document.createElement("div");

        addonElement.classList.add("summary-addon");

        addonElement.innerHTML = `
            <span>${addonName}</span>
            <strong>+$${addonPrice}${suffix}</strong>
        `;

        summaryAddons.appendChild(addonElement);

    });

    document.getElementById("total-label").textContent =
        isYearly ? "Total (per year)" : "Total (per month)";

    document.getElementById("summary-total-price").textContent =
        `$${total}${suffix}`;

}


// ----------------------------------
// 9. BACK BUTTONS
// ----------------------------------

const backButtons = document.querySelectorAll(".back-button");

backButtons.forEach((button) => {

    button.addEventListener("click", function () {

        showStep(currentStep - 1);

    });

});


document.getElementById("change-plan").addEventListener("click", function () {

    showStep(2);

});




confirmButton.addEventListener("click", function () {

    steps.forEach((step) => {
        step.classList.remove("active-content");
    });

    document.getElementById("thank-you")
        .classList.add("active-content");

    sidebarSteps.forEach((step) => {
        step.classList.remove("active");
    });

});
