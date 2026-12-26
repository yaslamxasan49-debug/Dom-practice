
// 1. Change the heading text
document.getElementById("mainTitle").innerText = "Welcome to JavaScript DOM";

// 2. Change the paragraph text
document.getElementById("introText").textContent = "Practice DOM manipulation today.";

// 3. Add bold text (innerHTML reads HTML tags)
document.getElementById("messageBox").innerHTML = "<strong>Learning JavaScript is fun!</strong>";

// 4. Set the link's class
document.getElementById("learnLink").setAttribute("class", "highlight");

// 5. Show the link's address in a paragraph
const link5 = document.getElementById("learnLink");
document.getElementById("linkText").textContent = link5.getAttribute("href");

// ===== B. CSS styles =====

// 6. Blue text
document.getElementById("aboutText").style.color = "blue";

// 7. Light green background
document.getElementById("noticeBox").style.backgroundColor = "lightgreen";

// 8. Border on every card (a loop visits each one)
const cards8 = document.getElementsByClassName("card");
for (let i = 0; i < cards8.length; i++) {
  cards8[i].style.border = "3px dashed black";
}

// 9. Italic h2 headings
const headings9 = document.getElementsByTagName("h2");
for (let i = 0; i < headings9.length; i++) {
  headings9[i].style.fontStyle = "italic";
}

// 10. Only the FIRST skill turns red
document.querySelector("li.skill").style.color = "red";

// 11. Margin on ALL skills
document.querySelectorAll("li.skill").forEach(function (item) {
  item.style.margin = "10px";
});

// ===== C. Add, remove, replace =====

// 12. Add "Python" at the end of the list
const python = document.createElement("li");
python.textContent = "Python";
document.getElementById("skillList").appendChild(python);

// 13. Remove the old note
const noteBox = document.getElementById("noteBox");
noteBox.removeChild(document.getElementById("oldNote"));

// 14. Replace the old message
const newMessage = document.createElement("p");
newMessage.textContent = "Registration is now open.";
document.getElementById("updateBox")
  .replaceChild(newMessage, document.getElementById("oldMessage"));

// 15. Insert "Git" before the CSS skill
const git = document.createElement("li");
git.textContent = "Git";
document.getElementById("skillList")
  .insertBefore(git, document.getElementById("cssSkill"));

// ===== D. More practice =====

// 16. Show the HTML code of messageBox as plain text
const html16 = document.getElementById("messageBox").innerHTML;
document.getElementById("linkText").textContent = html16;

// 17. Remove the underline
document.getElementById("learnLink").style.textDecoration = "none";

// 18. Change the first paragraph
document.querySelector("p").textContent = "Welcome, web developers!";

// 19. Light blue background on all cards
document.querySelectorAll("div.card").forEach(function (card) {
  card.style.backgroundColor = "lightblue";
});

// 20. Margin on every paragraph
const paragraphs20 = document.getElementsByTagName("p");
for (let i = 0; i < paragraphs20.length; i++) {
  paragraphs20[i].style.margin = "10px";
}

// 21. Add a paragraph to the section
const courseInfo = document.createElement("p");
courseInfo.textContent = "We offer beginner-friendly courses.";
document.getElementById("aboutSection").appendChild(courseInfo);

// 22. Delete the JavaScript item
document.getElementById("jsSkill").remove();

// 23. Remove the first course card
document.querySelector("div.card").remove();

// 24. Replace the HTML skill
const webDesign = document.createElement("li");
webDesign.textContent = "Web Design";
document.getElementById("skillList")
  .replaceChild(webDesign, document.getElementById("htmlSkill"));

// 25. Insert a message before the old one
const important = document.createElement("p");
important.textContent = "Important update!";
document.getElementById("updateBox")
  .insertBefore(important, document.getElementById("oldMessage"));