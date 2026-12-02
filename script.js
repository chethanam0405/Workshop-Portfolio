
// ============================================================
// === EDIT ONLY INSIDE THE QUOTES "" BELOW ===
// Change the text between quotation marks.
// Keep the quotation marks and commas.
// ============================================================

const MY_NAME = "Chethana M";

const MY_BRANCH = "1st Year Engineering Student";

const MY_BIO = "Curious builder exploring web development, AI, creative tech, curious to learn many more.";

const THEME_COLOR = "#14b8a6";

const BACKGROUND_COLOR = "#090d16";

const CARD_COLOR = "#111827";

const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "Git & GitHub",
  "VS Code"
];

const HOBBIES = [
  "Sketching",
  "♟️ Chess",
  "🎨 Poster Design",
  "🤖 Robotics & Tinkering",
  "🎵 Music"
];

const PROJECTS = [
  "Weather JSON Explorer | Fetched live weather data using JavaScript",
  "AI Study Buddy | Interactive prompt assistant powered by Groq API",
  "Personal Portfolio | Vibe-coded site hosted on GitHub Pages"
];

const GITHUB_URL = "https://github.com/";

const LINKEDIN_URL = "https://www.linkedin.com/";


// ============================================================
// DO NOT EDIT BELOW THIS LINE UNLESS YOU WANT TO MODIFY
// HOW THE WEBSITE WORKS.
// ============================================================


// APPLY THEME COLORS

document.documentElement.style.setProperty(
  "--accent", THEME_COLOR
);

document.documentElement.style.setProperty(
  "--background", BACKGROUND_COLOR
);

document.documentElement.style.setProperty(
  "--card", CARD_COLOR
);


// DISPLAY PERSONAL DETAILS

document.title = `${MY_NAME} | Portfolio`;

document.getElementById("personName").textContent = MY_NAME;

document.getElementById("branchBadge").textContent = MY_BRANCH;

document.getElementById("bioText").textContent = MY_BIO;

document.getElementById("footerName").textContent = MY_NAME;

document.getElementById("currentYear").textContent =
  new Date().getFullYear();


// ============================================================
// SKILLS SECTION
// ============================================================

const skillsGrid = document.getElementById("skillsGrid");

SKILLS.forEach((skill) => {

  const card = document.createElement("div");

  card.className = "skill-card";

  card.textContent = skill;

  skillsGrid.appendChild(card);

});


// ============================================================
// PROJECTS SECTION
// ============================================================

const projectsGrid = document.getElementById("projectsGrid");

PROJECTS.forEach((project, index) => {

  // Split project into title and description
  const parts = project.split("|");

  const title = parts[0]
    ? parts[0].trim()
    : "Untitled Project";

  const description = parts.slice(1).join("|").trim();

  // Create project card
  const card = document.createElement("article");

  card.className = "project-card";

  // Project number
  const number = document.createElement("span");

  number.className = "project-number";

  number.textContent = `0${index + 1}`;

  // Project title
  const heading = document.createElement("h3");

  heading.textContent = title;

  // Project description
  const paragraph = document.createElement("p");

  paragraph.textContent = description;

  // Add everything to the card
  card.append(number, heading, paragraph);

  projectsGrid.appendChild(card);

});


// ============================================================
// HOBBIES SECTION
// ============================================================

const hobbiesGrid = document.getElementById("hobbiesGrid");


// Function to create a hobby card

function addHobbyCard(hobby) {

  const cleanHobby = hobby.trim();

  if (!cleanHobby) {
    return;
  }

  const card = document.createElement("div");

  card.className = "hobby-card";

  const icon = document.createElement("span");

  icon.className = "hobby-icon";

  const name = document.createElement("span");

  name.className = "hobby-name";


  // Check whether the hobby starts with an emoji

  const firstCharacter = Array.from(cleanHobby)[0];

  const hasEmoji = /\p{Extended_Pictographic}/u.test(firstCharacter);


  if (hasEmoji) {

    icon.textContent = firstCharacter;

    name.textContent = cleanHobby
      .slice(firstCharacter.length)
      .trim();

  } else {

    icon.textContent = "✦";

    name.textContent = cleanHobby;

  }

  if (!name.textContent) {
    name.textContent = cleanHobby;
  }

  card.append(icon, name);

  hobbiesGrid.appendChild(card);

}


// Display default hobbies

HOBBIES.forEach(addHobbyCard);


// ============================================================
// ADD HOBBY FUNCTIONALITY
// ============================================================

const addHobbyForm =
  document.getElementById("addHobbyForm");

const hobbyInput =
  document.getElementById("hobbyInput");

const formMessage =
  document.getElementById("formMessage");


addHobbyForm.addEventListener("submit", (event) => {

  event.preventDefault();

  const newHobby = hobbyInput.value.trim();


  // Check whether input is empty

  if (!newHobby) {

    formMessage.textContent =
      "Type a hobby first, then add it.";

    hobbyInput.focus();

    return;

  }


  // Add new hobby immediately

  addHobbyCard(newHobby);

  hobbyInput.value = "";

  formMessage.textContent = "Hobby added!";

  hobbyInput.focus();

});


// ============================================================
// GITHUB AND LINKEDIN LINKS
// ============================================================

document.getElementById("githubLink").href = GITHUB_URL;

document.getElementById("linkedinLink").href = LINKEDIN_URL;


// ============================================================
// MOBILE NAVIGATION MENU
// ============================================================

const menuToggle =
  document.getElementById("menuToggle");

const navLinks =
  document.getElementById("navLinks");


menuToggle.addEventListener("click", () => {

  const isOpen = navLinks.classList.toggle("is-open");

  menuToggle.setAttribute(
    "aria-expanded",
    String(isOpen)
  );

  menuToggle.setAttribute(
    "aria-label",
    isOpen
      ? "Close navigation menu"
      : "Open navigation menu"
  );

});


// Close menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach((link) => {

  link.addEventListener("click", () => {

    navLinks.classList.remove("is-open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "Open navigation menu"
    );

  });

});
