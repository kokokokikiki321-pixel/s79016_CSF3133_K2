// KampusFit Club Membership Page JavaScript

// Select the four required form fields and progress display elements.
const membershipForm = document.getElementById("membership-form");
const formFields = [
  document.getElementById("name"),
  document.getElementById("email"),
  document.getElementById("phone"),
  document.getElementById("activity")
];
const progressBar = document.getElementById("progress-bar");
const progressTrack = document.getElementById("progress-track");
const progressText = document.getElementById("progress-text");
const progressMessage = document.getElementById("progress-message");
const formMessage = document.getElementById("form-message");

// Every filled field contributes 25%; clearing a field reduces progress.
function updateFormProgress() {
  let completedFields = 0;
  formFields.forEach(function (field) {
    if (field.value.trim() !== "") {
      completedFields++;
    }
  });

  const percentage = completedFields * 25;
  progressBar.style.width = percentage + "%";
  progressText.textContent = percentage + "% completed";
  progressTrack.setAttribute("aria-valuenow", percentage);

  progressMessage.textContent =
    percentage === 100 ? "Ready to submit!" : "";
}

// Listen for typing and selection changes on each form field.
formFields.forEach(function (field) {
  field.addEventListener("input", updateFormProgress);
  field.addEventListener("change", updateFormProgress);
});

// Handle a valid form submission without reloading the page.
membershipForm.addEventListener("submit", function (event) {
  event.preventDefault();
  if (!membershipForm.checkValidity()) {
    membershipForm.reportValidity();
    return;
  }

  const memberName = document.getElementById("name").value.trim();
  const selectedActivity = document.getElementById("activity").value;
  formMessage.textContent =
    "Thank you, " + memberName + "! Your interest in " +
    selectedActivity + " has been recorded.";

  membershipForm.reset();
  updateFormProgress();
});

// Display the initial zero-percent progress.
updateFormProgress();
