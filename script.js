
function showPatient() {
    document.getElementById("patientName").innerText = "Patient 01";
    document.getElementById("patientAge").innerText = "35";
    document.getElementById("treatmentStatus").innerText = "Under Treatment";
}

function monitorPatient() {
    const symptoms = document.getElementById("symptoms").value;
    const result = document.getElementById("result");

    if (symptoms.trim() === "") {
        result.innerText = "Please enter symptoms.";
    } else {
        result.innerText = "Symptoms recorded successfully. Please consult your doctor for evaluation.";
    }
}

function medicineReminder() {
    alert("Please check your prescribed TB medicine schedule.");
}

function notifyDoctor() {
    alert("Demo: Patient update is ready for doctor review.");
}

showPatient();
