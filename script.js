
// ----------------------------------
// 1. SELECT HTML ELEMENTS
// ----------------------------------

const steps = document.querySelectorAll(
    ".form-container .form-content:not(.thank-you)"
);

const sidebarSteps = document.querySelectorAll(".sidebar .step");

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
// 2. APPLICATION STATE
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
// 3. NAVIGATION
// ----------------------------------

// function showStep(stepNumber) {
//     currentStep = stepNumber;

//     // Hide all form steps
//     steps.forEach((step) => {
//         step.classList.remove("active-content");
//     });

//     // Show the requested form step
//     const activeStep = document.querySelector(
//         `.form-container .form-content#step-${stepNumber}`
//     );

//     if (activeStep) {
//         activeStep.classList.add("active-content");
//     }

//     // Update sidebar
//     sidebarSteps.forEach((step) => {
//         step.classList.toggle(
//             "active",
//             Number(step.dataset.step) === stepNumber
//         );
//     });
// }


// function showStep(stepNumber) {
//     currentStep = stepNumber;

//     // Hide all form sections
//     steps.forEach((step) => {
//         step.classList.remove("active-content");
//     });

//     // Show the selected form section
//     const activeStep = document.getElementById(`step-${stepNumber}`);

//     if (activeStep) {
//         activeStep.classList.add("active-content");
//     }

//     // Update sidebar
//     sidebarSteps.forEach((step) => {
//         step.classList.toggle(
//             "active",
//             Number(step.dataset.step) === stepNumber
//         );
//     });
// }

function showStep(stepNumber) {
    currentStep = stepNumber;

    // Hide all form sections
    steps.forEach((step) => {
        step.classList.remove("active-content");
    });

    // Show selected section
    const activeStep = document.getElementById(`step-${stepNumber}`);

    if (activeStep) {
        activeStep.classList.add("active-content");
    }

    // Update sidebar
    sidebarSteps.forEach((step) => {
        step.classList.toggle(
            "active",
            Number(step.dataset.step) === stepNumber
        );
    });

    const nextButtons = [
        nextButton,
        planNextButton,
        addonNextButton,
        confirmButton
    ];

    nextButtons.forEach((button) => {
        if (button) {
            button.removeAttribute("id");
        }
    });

    if (stepNumber >= 1 && stepNumber <= 4) {
        nextButtons[stepNumber - 1].id = "next-button";
    }
}

showStep(1);


// ----------------------------------
// 4. STEP 1: PERSONAL INFORMATION
// ----------------------------------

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

    if (!name) {
        nameError.textContent = "This field is required";
        nameInput.classList.add("invalid");
        isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) {
        emailError.textContent = "This field is required";
        emailInput.classList.add("invalid");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        emailError.textContent = "Please enter a valid email address";
        emailInput.classList.add("invalid");
        isValid = false;
    }
    const phonePattern = /^\+?[0-9]{10,15}$/;
    const normalizedPhone = phone.replace(/[\s-]/g, "");

    if (!phone) {
        phoneError.textContent = "This field is required";
        phoneInput.classList.add("invalid");
        isValid = false;
    } else if (!phonePattern.test(normalizedPhone)) {
        phoneError.textContent =
            "Please enter a valid phone number";
        phoneInput.classList.add("invalid");
        isValid = false;
    }

    return isValid;
}

nextButton.addEventListener("click", () => {
    if (validatePersonalInfo()) {
        showStep(2);
    }
});


// ----------------------------------
// 5. STEP 2: PLAN SELECTION
// ----------------------------------

planCards.forEach((card) => {
    card.addEventListener("click", () => {
        planCards.forEach((plan) => {
            plan.classList.remove("selected");
        });

        card.classList.add("selected");
        selectedPlan = card.dataset.plan;

        document.getElementById("plan-error").textContent = "";
    });

    // Keyboard accessibility
    card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            card.click();
        }
    });
});

planNextButton.addEventListener("click", () => {
    if (!selectedPlan) {
        document.getElementById("plan-error").textContent =
            "Please select a plan";
        return;
    }

    showStep(3);
});


// ----------------------------------
// 6. MONTHLY / YEARLY BILLING
// ----------------------------------

function updatePrices() {
    // Update plan prices
    planCards.forEach((card) => {
        const planName = card.dataset.plan;

        const price = isYearly
            ? plans[planName].yearly
            : plans[planName].monthly;

        card.querySelector(".plan-price").textContent =
            isYearly ? `$${price}/yr` : `$${price}/mo`;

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
}

billingToggle.addEventListener("change", () => {
    isYearly = billingToggle.checked;

    document.getElementById("monthly-label")
        .classList.toggle("selected-label", !isYearly);

    document.getElementById("yearly-label")
        .classList.toggle("selected-label", isYearly);

    updatePrices();
});


// ----------------------------------
// 7. STEP 3: ADD-ON SELECTION
// ----------------------------------

function updateAddonSelection(card) {
    const checkbox = card.querySelector(".addon-checkbox");
    const addonName = card.dataset.addon;

    card.classList.toggle("selected", checkbox.checked);

    if (checkbox.checked) {
        if (!selectedAddons.includes(addonName)) {
            selectedAddons.push(addonName);
        }
    } else {
        selectedAddons = selectedAddons.filter(
            (addon) => addon !== addonName
        );
    }
}

addonCards.forEach((card) => {
    const checkbox = card.querySelector(".addon-checkbox");

    // Clicking the card toggles the checkbox
    card.addEventListener("click", (event) => {
        if (event.target !== checkbox) {
            checkbox.checked = !checkbox.checked;
            updateAddonSelection(card);
        }
    });

    // Clicking the actual checkbox
    checkbox.addEventListener("change", () => {
        updateAddonSelection(card);
    });

    // Keyboard accessibility
    card.addEventListener("keydown", (event) => {
        if (
            event.target === card &&
            (event.key === "Enter" || event.key === " ")
        ) {
            event.preventDefault();
            checkbox.checked = !checkbox.checked;
            updateAddonSelection(card);
        }
    });
});

addonNextButton.addEventListener("click", () => {
    displaySummary();
    showStep(4);
});


// ----------------------------------
// 8. STEP 4: DISPLAY SUMMARY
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

        const addonLabel = document.createElement("span");
        addonLabel.textContent = addonName;

        const priceLabel = document.createElement("strong");
        priceLabel.textContent = `+$${addonPrice}${suffix}`;

        addonElement.append(addonLabel, priceLabel);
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
    button.addEventListener("click", () => {
        showStep(currentStep - 1);
    });
});


// Change plan from summary
document.getElementById("change-plan").addEventListener("click", () => {
    showStep(2);
});


// ----------------------------------
// 10. CONFIRMATION
// ----------------------------------

confirmButton.addEventListener("click", () => {
    // Hide all form steps
    steps.forEach((step) => {
        step.classList.remove("active-content");
    });

    // Show thank-you screen
    document.getElementById("thank-you")
        .classList.add("active-content");

    // Remove active sidebar indicators
    sidebarSteps.forEach((step) => {
        step.classList.remove("active");
    });
});
