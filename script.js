
function calculateEMI() {

    const amount = Number(document.getElementById("amount").value);
    const rate = Number(document.getElementById("rate").value);
    const tenure = Number(document.getElementById("tenure").value);

    const error = document.getElementById("error");

    error.innerText = "";

    // Input validation
    if (!Number.isFinite(amount) || amount <= 0) {
    error.innerText = "Enter a valid loan amount";
    return;
    }

    if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
    error.innerText = "Enter a valid interest rate (0-100)";
    return;
    }

    if (!Number.isInteger(tenure) || tenure < 1 || tenure > 600) {
    error.innerText = "Enter tenure between 1 and 600 months";
    return;
    }

    // Convert annual interest into monthly interest
    const monthlyRate = rate / 12 / 100;

    let emi;

    // EMI calculation
    if (monthlyRate === 0) {
    emi = amount / tenure;
    } else {
    const factor = Math.pow(1 + monthlyRate, tenure);

    emi = amount * monthlyRate * factor / (factor - 1);
    }

    const totalPayment = emi * tenure;
    const totalInterest = totalPayment - amount;

    // Display results
    document.getElementById("emi").innerText =
    emi.toFixed(2);

    document.getElementById("interest").innerText =
    totalInterest.toFixed(2);

    document.getElementById("total").innerText =
    totalPayment.toFixed(2);
    }
