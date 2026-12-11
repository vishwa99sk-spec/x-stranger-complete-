const API_URL = "http://localhost:3000/api/skills";

async function loadSkills() {
  const list = document.getElementById("skillList");

  try {
    const response = await fetch(API_URL);
    const skills = await response.json();

    list.innerHTML = "";

    skills.forEach((skill) => {
      const card = document.createElement("div");
      card.className = "skill-card";

      const img = document.createElement("img");
      img.src = skill.image;
      img.alt = skill.title;

      const details = document.createElement("div");
      details.className = "img-details";

      const name = document.createElement("p");
      name.textContent = skill.tutorName;

      const title = document.createElement("p1");
      title.textContent = skill.title;

      const hr = document.createElement("hr");
      hr.style.marginTop = "15px";

      const points = document.createElement("p");
      points.innerHTML = `<p9 style="color:#F9A602;font-weight:800">${Number(skill.pointsPerHour)}</p9> Points/hr`;

      const btnWrap = document.createElement("div");
      btnWrap.className = "view-button";
      btnWrap.innerHTML = `<a href="./booking.html" style="text-decoration:none;"><button>View Details</button></a>`;

      details.append(name, title, hr, points, btnWrap);
      card.append(img, details);
      list.appendChild(card);
    });
  } catch (err) {
    list.innerHTML = "<p style='padding:20px'>Could not load skills. Is the server running?</p>";
  }
}

loadSkills();