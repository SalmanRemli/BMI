function calculate() {
    // Get values
    const age = document.getElementById("age").value;
    const height = parseFloat(document.getElementById("height").value); // cm
    const weight = parseFloat(document.getElementById("weight").value); // kg
    const male = document.getElementById("m").checked;
    const female = document.getElementById("f").checked;

    // Validation
    if (!age || age <= 0) {
        document.getElementById("result").innerHTML = `<p class="text-danger">⚠️ Please enter a valid age</p>`;
        return;
    }
    if (!height || height <= 0) {
        document.getElementById("result").innerHTML = `<p class="text-danger">⚠️ Please enter a valid height in cm</p>`;
        return;
    }
    if (!weight || weight <= 0) {
        document.getElementById("result").innerHTML = `<p class="text-danger">⚠️ Please enter a valid weight in kg</p>`;
        return;
    }
    if (!male && !female) {
        document.getElementById("result").innerHTML = `<p class="text-danger">⚠️ Please select your gender</p>`;
        return;
    }

    // BMI Formula
    const bmi = (weight / ((height / 100) ** 2)).toFixed(1);

    // Result message
    let category = "";
    if (bmi < 18.5) {
        category = "Underweight";
    } else if (bmi >= 18.5 && bmi < 25) {
        category = "Normal (Healthy)";
    } else if (bmi >= 25 && bmi < 30) {
        category = "Overweight";
    } else {
        category = "Obese";
    }

    // ✅ Show result inside page
    document.getElementById("result").innerHTML = `
        <h3 class="text-primary">Your BMI is ${bmi}</h3>
        <p class="fw-bold">Category: ${category}</p>
    `;
}
