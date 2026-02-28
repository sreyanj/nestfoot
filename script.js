function calculateCarbon() {
    let vehicleType = document.getElementById("vehicleType").value;
    let fuelType = document.getElementById("fuelType").value;
    let year = parseInt(document.getElementById("year").value);
    let distance = parseFloat(document.getElementById("distance").value);
    let resultBox = document.getElementById("resultBox");

    if (!year || !distance || distance <= 0) {
        resultBox.innerHTML = "⚠️ Please enter all details correctly.";
        resultBox.style.background = "#ffe0e0";
        return;
    }

    // Base emission factor (kg CO2/km)
    let emissionFactor = 0;
    if (fuelType === "petrol") emissionFactor = 0.21;
    else if (fuelType === "diesel") emissionFactor = 0.18;
    else if (fuelType === "cng") emissionFactor = 0.12;
    else if (fuelType === "ev") emissionFactor = 0.05;

    // Vehicle type adjustment
    if (vehicleType === "bike") emissionFactor *= 0.6;
    else if (vehicleType === "bus") emissionFactor *= 0.8;
    else if (vehicleType === "truck") emissionFactor *= 1.5;
    else if (vehicleType === "auto") emissionFactor *= 0.9;

    // Vehicle age adjustment
    let currentYear = new Date().getFullYear();
    let age = currentYear - year;
    if (age > 15) emissionFactor *= 1.15;
    else if (age > 8) emissionFactor *= 1.08;

    let carbon = distance * emissionFactor;

    // Bird stage logic
    let birdStage = "";
    if (carbon <= 2) birdStage = "🥚 Nest Egg 🌱";
    else if (carbon <= 4) birdStage = "🐣 Cracked Egg 🍃";
    else if (carbon <= 6) birdStage = "🪺 Nest Stressed ⚠️";
    else birdStage = "🐦 Flying Bird 🔥";

    resultBox.innerHTML = `Emission: ${carbon.toFixed(2)} kg CO₂/day<br>${birdStage}`;

    // Color coding
    if (carbon <= 2) resultBox.style.background = "#d4edda";
    else if (carbon <= 4) resultBox.style.background = "#fff3cd";
    else if (carbon <= 6) resultBox.style.background = "#ffe5b4";
    else resultBox.style.background = "#f8d7da";
}