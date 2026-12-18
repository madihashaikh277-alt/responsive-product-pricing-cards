// =====================================
// 1. SELECT HTML ELEMENTS
// =====================================

const monthlyBtn = document.getElementById("monthly");
const yearlyBtn = document.getElementById("yearly");

const prices = document.querySelectorAll(".amount");
const units = document.querySelectorAll(".unit");


// =====================================
// 2. MONTHLY / YEARLY PRICE TOGGLE
// =====================================

function setPeriod(period) {

    // Change all pricing amounts
    prices.forEach(function(price) {

        const newPrice = price.dataset[period];

        price.textContent = Number(newPrice).toLocaleString("en-IN");

    });


    // Change billing labels
    units.forEach(function(unit) {

        unit.textContent =
            period === "monthly" ? "/ month" : "/ year";

    });


    // Update active button
    monthlyBtn.classList.toggle("active", period === "monthly");

    yearlyBtn.classList.toggle("active", period === "yearly");


    // Update accessibility
    monthlyBtn.setAttribute(
        "aria-pressed",
        String(period === "monthly")
    );

    yearlyBtn.setAttribute(
        "aria-pressed",
        String(period === "yearly")
    );

}


// =====================================
// 3. MONTHLY BUTTON CLICK
// =====================================

monthlyBtn.addEventListener("click", function() {

    setPeriod("monthly");

});


// =====================================
// 4. YEARLY BUTTON CLICK
// =====================================

yearlyBtn.addEventListener("click", function() {

    setPeriod("yearly");

});


// Set default pricing
setPeriod("monthly");


// =====================================
// 5. PRICING PLAN BUTTONS
// =====================================

const planButtons = document.querySelectorAll(".plan-btn");

planButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = button.closest(".pricing-card")
            .querySelector("h3").textContent;

        const selectedPrice = button.closest(".pricing-card")
            .querySelector(".amount").textContent;

        const billingPeriod = yearlyBtn.classList.contains("active")
            ? "year" : "month";

        alert(
            "Thank you for choosing the " + planName +
            " plan!\n\nYour selected price is ₹" +
            selectedPrice + " per " + billingPeriod +
            ".\n\nWelcome to NEXORA!"
        );

    });

});


// =====================================
// 6. CONSOLE MESSAGE
// =====================================

console.log("NEXORA website JavaScript loaded successfully!");
console.log("Monthly and Yearly pricing is ready!");