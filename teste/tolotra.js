import { data } from "./tokimahery.data";

data

function displayAbout(data) {
  document.getElementById("aboutMe_part1").textContent = data.aboutMe_part1;
  document.getElementById("aboutMe_part2").textContent = data.aboutMe_part2;
}

function displayOverview(data) {
  const container = document.getElementById("overview");

  data.overview.forEach((item, index) => {
    const div = document.createElement("div");

    div.classList.add(`number${index + 1}`);

    div.innerHTML = `
        <h3>${item.number}</h3>
        <p>${item.label}</p>
    `;

    container.appendChild(div);
  });
}

// fonction experience
function displayExperiences(data) {
    const container = document.getElementById("experiencesContainer");

    data.experiences.forEach((exp, index) => {
        const div = document.createElement("div");
        div.classList.add("experience-card");

        // alterner gauche / droite
        if (index % 2 === 0) {
            div.classList.add("left");
        } else {
            div.classList.add("right");
        }

        div.innerHTML = `
            <p class="year">${exp.year}</p>
            <h3>${exp.role}</h3>
            <h4>${exp.org}</h4>
            <p>${exp.desc}</p>
        `;

        container.appendChild(div);
    });
}

displayAbout(data);
displayOverview(data);
displayExperiences(data);
