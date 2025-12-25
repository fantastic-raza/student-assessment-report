document.addEventListener("DOMContentLoaded", () => {
    loadStudentReport();
});

async function loadStudentReport() {
    try {
        const response = await fetch("data.json");
        if (!response.ok) throw new Error("Failed to load data.json");

        const data = await response.json();

        populateStudentInfo(data);
        populateScores(data);
        populateFeedback(data);
        renderScoreChart(data.skills);

    } catch (err) {
        console.error("Error loading report:", err);
    }
}


function populateStudentInfo(data) {
    document.getElementById("student-name").textContent = data.studentName;
    document.getElementById("test-date").textContent = formatDate(data.testDate);
}


function populateScores(data) {
    document.getElementById("student-overall-score").textContent =
        data.overallScore;

    document.getElementById("student-speaking-score").textContent =
        data.skills.pronunciation;

    document.getElementById("student-fluency-score").textContent =
        data.skills.fluency;

    document.getElementById("student-vocabulary-score").textContent =
        data.skills.vocabulary;

    document.getElementById("student-grammar-score").textContent =
        data.skills.grammar;
}


function populateFeedback(data) {
    const skills = data.skills;

    document.getElementById("student-overall-feedback").textContent =
        generateFeedback(data.overallScore);

    document.getElementById("student-pronunciation-feedback").textContent =
        generateFeedback(skills.pronunciation);

    document.getElementById("student-fluency-feedback").textContent =
        generateFeedback(skills.fluency);

    document.getElementById("student-vocabulary-feedback").textContent =
        generateFeedback(skills.vocabulary);

    document.getElementById("student-grammar-feedback").textContent =
        generateFeedback(skills.grammar);
}


function generateFeedback(score) {
    if (score >= 8 && score <= 9) {
        return "Very strong and confident performance demonstrating excellent control, clarity, and overall consistency.";
    }
    if (score >= 6 && score <= 7) {
        return "Good performance with minor gaps that slightly affect fluency but remain understandable.";
    }
    if (score >= 4 && score <= 5) {
        return "Basic level performance requiring noticeable improvement in accuracy, fluency, and overall consistency.";
    }
    return "Needs significant improvement with focused practice to develop fundamental control and confidence.";
}



function renderScoreChart(skills) {
    const ctx = document
        .getElementById("student-overall-score-chart")
        .getContext("2d");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["Pronunciation", "Fluency", "Vocabulary", "Grammar"],
            datasets: [{
                label: "Score",
                data: [
                    skills.pronunciation,
                    skills.fluency,
                    skills.vocabulary,
                    skills.grammar
                ]
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 9,
                    ticks: { stepSize: 1 }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

function formatDate(dateStr) {
    return new Date(dateStr).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}
