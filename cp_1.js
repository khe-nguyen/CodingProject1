// Wait until the page is fully loaded
document.addEventListener("DOMContentLoaded", function() {

  // Get form elements
  const form = document.getElementById("feedback-form");
  const username = document.getElementById("username");
  const email = document.getElementById("email");
  const comments = document.getElementById("comments");
  const charCount = document.getElementById("char-count");
  const feedbackDisplay = document.getElementById("feedback-display");

  // Count characters as the user types
  comments.addEventListener("input", function() {
    charCount.textContent = comments.value.length + " characters";
  });

  // Show tooltips when mouse is over inputs
  form.addEventListener("mouseover", function(event) {
    if (event.target.tagName === "INPUT" || event.target.tagName === "TEXTAREA") {
      const tip = document.createElement("div");
      tip.id = "tooltip";
      tip.textContent = "Please enter your " + event.target.id;
      tip.style.position = "absolute";
      tip.style.background = "#85784C";
      tip.style.color = "white";
      tip.style.padding = "4px 6px";
      tip.style.borderRadius = "4px";
      tip.style.fontSize = "12px";
      tip.style.top = event.pageY + "px";
      tip.style.left = event.pageX + "px";
      document.body.appendChild(tip);
    }
  });

  // Remove tooltip when mouse leaves input
  form.addEventListener("mouseout", function(event) {
    const tip = document.getElementById("tooltip");
    if (tip) {
      tip.remove();
    }
  });

  // When form is submitted
  form.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop the page from refreshing

    // Simple validation check
    if (username.value.trim() === "" || email.value.trim() === "" || comments.value.trim() === "") {
      alert("Please fill in all fields before submitting.");
      return;
    }

    // Create a new feedback entry
    const newEntry = document.createElement("div");
    newEntry.classList.add("feedback-entry");
    newEntry.innerHTML = "<strong>" + username.value + "</strong> (" + email.value + ")<br>" +
                         comments.value;

    // Add entry to the display area
    feedbackDisplay.appendChild(newEntry);

    // Clear form fields
    form.reset();
    charCount.textContent = "0 characters";
  });

  // Prevent background clicks from triggering form actions
  document.body.addEventListener("click", function() {
    console.log("Background clicked");
  });

  form.addEventListener("click", function(event) {
    event.stopPropagation(); // Stop bubbling to background
  });
});
