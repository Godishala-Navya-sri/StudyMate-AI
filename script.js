let subjectsData = [];

function startPlanning() {
    document.getElementById("inputSection").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("studyForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("subjectName").value.trim();

    const topics = document.getElementById("topics").value
        .split(",")
        .map(topic => topic.trim())
        .filter(topic => topic !== "");

    const examDate = document.getElementById("examDate").value;

    const hours = Number(document.getElementById("studyHours").value);

    if (topics.length === 0) {
        alert("Please enter at least one topic.");
        return;
    }

    const subject = {
        name: name,
        topics: topics,
        examDate: examDate,
        hours: hours
    };

    subjectsData.push(subject);

    displaySubjects();

    document.getElementById("studyForm").reset();
});

function displaySubjects() {

    const subjectList = document.getElementById("subjectList");

    subjectList.innerHTML = "<h3>📚 Added Subjects</h3>";

    subjectsData.forEach((subject, index) => {

        const card = document.createElement("div");

        card.className = "subject-card";

        const heading = document.createElement("h3");
        heading.textContent = (index + 1) + ". " + subject.name;

        const topicText = document.createElement("p");
        topicText.textContent = "Topics: " + subject.topics.join(", ");

        const dateText = document.createElement("p");
        dateText.textContent = "Exam Date: " + subject.examDate;

        const hoursText = document.createElement("p");
        hoursText.textContent = "Study Hours: " + subject.hours;

        card.append(heading, topicText, dateText, hoursText);

        subjectList.appendChild(card);
    });

    const totalTopics = subjectsData.reduce(
        (sum, subject) => sum + subject.topics.length, 0
    );

    document.getElementById("subjects").textContent =
        subjectsData.length;

    document.getElementById("pending").textContent =
        totalTopics;

    document.getElementById("hours").textContent =
        subjectsData.length
            ? Math.max(...subjectsData.map(s => s.hours))
            : 0;
}
function generateTimetable() {

    if (subjectsData.length === 0) {
        alert("Please add at least one subject first!");
        return;
    }

    const output = document.getElementById("timetableOutput");

    // Collect all topics and sort by nearest exam
    let allTopics = [];

    subjectsData.forEach(subject => {

        subject.topics.forEach(topic => {

            allTopics.push({
                subject: subject.name,
                topic: topic,
                examDate: subject.examDate
            });

        });

    });

    allTopics.sort((a, b) =>
        new Date(a.examDate) - new Date(b.examDate)
    );

    // Daily study-hour limit
    const dailyHours = Math.max(
        ...subjectsData.map(s => s.hours)
    );

    let topicIndex = 0;
    let html = "<h2>✨ Your 7-Day Study Plan</h2>";

    for (let day = 0; day < 7; day++) {

        let date = new Date();
        date.setDate(date.getDate() + day);

        let dateLabel = date.toLocaleDateString(
            "en-IN",
            {
                weekday: "long",
                day: "numeric",
                month: "short"
            }
        );

        html += `
            <div class="day-card">
                <h3>📅 ${dateLabel}</h3>
        `;

        let sessions = 0;

        for (let hour = 0;
             hour < dailyHours && topicIndex < allTopics.length;
             hour++) {

            const item = allTopics[topicIndex];

            html += `
                <div class="study-session">
                    <p><strong>${item.subject}</strong></p>
                    <p>📖 ${item.topic}</p>
                    <p>⏰ 1 hour</p>
                </div>
            `;

            topicIndex++;
            sessions++;
        }

        if (sessions === 0) {
            html += "<p>All topics scheduled! Use this time for revision.</p>";
        }

        html += "</div>";
    }

    if (topicIndex < allTopics.length) {
        html += `
            <p><strong>Note:</strong> ${allTopics.length - topicIndex}
            topics still need to be scheduled beyond these seven days.</p>
        `;
    }

    output.innerHTML = html;

    output.scrollIntoView({
        behavior: "smooth"
    });
}