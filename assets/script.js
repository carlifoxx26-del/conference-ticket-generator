// //

// "use strict";
// const generateTicketButton = document.getElementById("generateTicketButton");
// const removeImageButton = document.getElementById("removeImageButton");
// const changeImageButton = document.getElementById("changeImageButton");
// const imageInputHover = document.getElementById("imageInputHover");
// const fileSizeError = document.getElementById("fileSizeError");
// const ticketNameInput = document.getElementById("ticketNameInput");
// const ticketPreviewContainer = document.getElementById(
//   "ticketPreviewContainer"
// );
// const imageInput = document.getElementById("imageInput");
// const avatarPreview = document.getElementById("avatarPreview");
// const main = document.getElementById("main");
// const avatarLabel = document.getElementById("avatarLabel");
// const gitHub = document.getElementById("gitHub");
// const email = document.getElementById("email");
// const fullName = document.getElementById("fullName");
// const imagePreviewContainer = document.getElementById("imagePreviewContainer");
// const avatarIcon = document.getElementById("avatarIcon");
// const ticketPreviewNumber = document.getElementById("ticketPreviewNumber");
// const ticketGithub = document.getElementById("ticketGithub");
// const ticketEmail = document.getElementById("ticketEmail");
// const ticketPreviewName = document.getElementById("ticketPreviewName");
// const avatarIconText = document.getElementById("avatarIconText");
// const emailError = document.getElementById("emailError");
// const ticketAvatar = document.querySelector("#ticketAvatar img");
// const ticketDate = document.getElementById("ticketDate");

// let uploadedImage = null;

// // Full Name Validation
// function ValidateFullName(e) {
//   const value = e.target.value;
//   const alphabetOrder = value.replace(/[^a-zA-Z\s]/g, "");
//   fullName.value = alphabetOrder;
// }

// fullName.addEventListener("focus", function () {
//   fullName.classList.add("border-gray-500");
// });

// fullName.addEventListener("blur", function () {
//   fullName.classList.remove("border-gray-500");
// });

// fullName.addEventListener("input", ValidateFullName);

// // Email Validation
// function ValidateEmail(e) {
//   const value = e.target.value;
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   if (value.length > 0) {
//     if (!emailRegex.test(value)) {
//       emailError.classList.remove("hidden");
//     } else {
//       emailError.classList.add("hidden");
//     }
//   } else {
//     emailError.classList.add("hidden");
//   }
// }

// email.addEventListener("focus", function () {
//   email.classList.add("border-gray-500");
// });

// email.addEventListener("blur", function () {
//   email.classList.remove("border-gray-500");
// });

// email.addEventListener("input", ValidateEmail);

// // GitHub Username Validation
// function ValidateGitHub(e) {
//   let value = e.target.value.replace(/\s/g, "");

//   // Add @ symbol if not present
//   if (value && !value.startsWith("@")) {
//     value = "@" + value;
//   }

//   e.target.value = value;
// }

// gitHub.addEventListener("input", ValidateGitHub);

// gitHub.addEventListener("focus", function () {
//   gitHub.classList.add("border-gray-500");
// });

// gitHub.addEventListener("blur", function () {
//   gitHub.classList.remove("border-gray-500");
// });

// // Image Upload Handler
// function handleImageUpload(e) {
//   const file = e.target.files[0];

//   if (!file) return;

//   // Check file size (500KB = 500 * 1024 bytes)
//   if (file.size > 500 * 1024) {
//     fileSizeError.classList.remove("hidden");
//     return;
//   }

//   fileSizeError.classList.add("hidden");

//   const reader = new FileReader();
//   reader.onload = function (event) {
//     uploadedImage = event.target.result;
//     avatarPreview.src = uploadedImage;

//     // Hide upload label, show preview
//     avatarLabel.classList.add("hidden");
//     imagePreviewContainer.removeAttribute("hidden");
//   };
//   reader.readAsDataURL(file);
// }

// imageInput.addEventListener("change", handleImageUpload);

// // Focus effect for image input
// imageInput.addEventListener("focus", function () {
//   avatarLabel.classList.add("border-gray-500");
// });

// imageInput.addEventListener("blur", function () {
//   avatarLabel.classList.remove("border-gray-500");
// });

// // Remove Image Button
// removeImageButton.addEventListener("click", function (e) {
//   e.preventDefault();
//   uploadedImage = null;
//   imageInput.value = "";
//   avatarPreview.src = "";

//   // Show upload label, hide preview
//   avatarLabel.classList.remove("hidden");
//   imagePreviewContainer.setAttribute("hidden", "");
//   fileSizeError.classList.add("hidden");
// });

// // Change Image Button
// changeImageButton.addEventListener("click", function (e) {
//   e.preventDefault();
//   imageInput.click();
// });

// // Generate Ticket
// function generateTicket(e) {
//   e.preventDefault();

//   const nameValue = fullName.value.trim();
//   const emailValue = email.value.trim();
//   const gitHubValue = gitHub.value.trim();
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//   // Validation
//   if (!nameValue || !emailValue || !gitHubValue) {
//     alert("Please fill in all required fields!");
//     return;
//   }

//   if (!emailRegex.test(emailValue)) {
//     alert("Please enter a valid email address!");
//     return;
//   }

//   // Generate random ticket number
//   const ticketNumber = "#" + Math.floor(10000 + Math.random() * 90000);

//   // Get current date
//   const now = new Date();
//   const conferenceDate = now.toLocaleString("en-US", {
//     month: "short",
//     day: "numeric",
//     year: "numeric",
//   });

//   // Random conference locations
//   const locations = [
//     "Austin, Texas",
//     "San Francisco, California",
//     "New York, New York",
//     "Seattle, Washington",
//     "Boston, Massachusetts",
//     "Chicago, Illinois",
//     "Miami, Florida",
//     "Denver, Colorado",
//     "Portland, Oregon",
//     "Atlanta, Georgia",
//   ];
//   const randomLocation =
//     locations[Math.floor(Math.random() * locations.length)];

//   // Update ticket preview with user data
//   ticketPreviewName.textContent = nameValue;
//   ticketNameInput.textContent = nameValue;
//   ticketEmail.textContent = emailValue;
//   ticketGithub.textContent = gitHubValue;
//   ticketPreviewNumber.textContent = ticketNumber;
//   ticketDate.textContent = conferenceDate + " / " + randomLocation;

//   // Update avatar if uploaded
//   if (uploadedImage) {
//     ticketAvatar.src = uploadedImage;
//   }

//   // Hide main form, show ticket
//   main.setAttribute("hidden", "");
//   ticketPreviewContainer.removeAttribute("hidden");
// }

// generateTicketButton.addEventListener("click", generateTicket);

"use strict";
const generateTicketButton = document.getElementById("generateTicketButton");
const removeImageButton = document.getElementById("removeImageButton");
const changeImageButton = document.getElementById("changeImageButton");
const imageInputHover = document.getElementById("imageInputHover");
const fileSizeError = document.getElementById("fileSizeError");
const ticketNameInput = document.getElementById("ticketNameInput");
const ticketPreviewContainer = document.getElementById(
  "ticketPreviewContainer"
);
const imageInput = document.getElementById("imageInput");
const avatarPreview = document.getElementById("avatarPreview");
const main = document.getElementById("main");
const avatarLabel = document.getElementById("avatarLabel");
const gitHub = document.getElementById("gitHub");
const email = document.getElementById("email");
const fullName = document.getElementById("fullName");
const imagePreviewContainer = document.getElementById("imagePreviewContainer");
const avatarIcon = document.getElementById("avatarIcon");
const ticketPreviewNumber = document.getElementById("ticketPreviewNumber");
const ticketGithub = document.getElementById("ticketGithub");
const ticketEmail = document.getElementById("ticketEmail");
const ticketPreviewName = document.getElementById("ticketPreviewName");
const avatarIconText = document.getElementById("avatarIconText");
const emailError = document.getElementById("emailError");
const ticketAvatar = document.querySelector("#ticketAvatar img");
const ticketDate = document.getElementById("ticketDate");

let uploadedImage = null;

// Full Name Validation
function ValidateFullName(e) {
  const value = e.target.value;
  const alphabetOrder = value.replace(/[^a-zA-Z\s]/g, "");
  fullName.value = alphabetOrder;
}

fullName.addEventListener("focus", function () {
  fullName.classList.add("border-gray-500");
});

fullName.addEventListener("blur", function () {
  fullName.classList.remove("border-gray-500");
});

fullName.addEventListener("input", ValidateFullName);

// Email Validation
function ValidateEmail(e) {
  const value = e.target.value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (value.length > 0) {
    if (!emailRegex.test(value)) {
      emailError.classList.remove("hidden");
    } else {
      emailError.classList.add("hidden");
    }
  } else {
    emailError.classList.add("hidden");
  }
}

email.addEventListener("focus", function () {
  email.classList.add("border-gray-500");
});

email.addEventListener("blur", function () {
  email.classList.remove("border-gray-500");
});

email.addEventListener("input", ValidateEmail);

// GitHub Username Validation
function ValidateGitHub(e) {
  let value = e.target.value.replace(/\s/g, "");

  // Add @ symbol if not present
  if (value && !value.startsWith("@")) {
    value = "@" + value;
  }

  e.target.value = value;
}

gitHub.addEventListener("input", ValidateGitHub);

gitHub.addEventListener("focus", function () {
  gitHub.classList.add("border-gray-500");
});

gitHub.addEventListener("blur", function () {
  gitHub.classList.remove("border-gray-500");
});

// Image Upload Handler
function handleImageUpload(e) {
  const file = e.target.files[0];

  if (!file) return;

  // Check file size (500KB = 500 * 1024 bytes)
  if (file.size > 500 * 1024) {
    fileSizeError.textContent =
      "⚠ File too large. Please upload a photo under 500KB.";
    fileSizeError.classList.remove("hidden");
    return;
  }

  fileSizeError.classList.add("hidden");

  const reader = new FileReader();
  reader.onload = function (event) {
    uploadedImage = event.target.result;
    avatarPreview.src = uploadedImage;

    // Hide upload label, show preview
    avatarLabel.classList.add("hidden");
    imagePreviewContainer.removeAttribute("hidden");
  };
  reader.readAsDataURL(file);
}

imageInput.addEventListener("change", handleImageUpload);

// Focus effect for image input
imageInput.addEventListener("focus", function () {
  avatarLabel.classList.add("border-gray-500");
});

imageInput.addEventListener("blur", function () {
  avatarLabel.classList.remove("border-gray-500");
});

// Remove Image Button
removeImageButton.addEventListener("click", function (e) {
  e.preventDefault();
  uploadedImage = null;
  imageInput.value = "";
  avatarPreview.src = "";

  // Show upload label, hide preview
  avatarLabel.classList.remove("hidden");
  imagePreviewContainer.setAttribute("hidden", "");
  fileSizeError.classList.add("hidden");
});

// Change Image Button
changeImageButton.addEventListener("click", function (e) {
  e.preventDefault();
  imageInput.click();
});

// Generate Ticket
function generateTicket(e) {
  e.preventDefault();

  const nameValue = fullName.value.trim();
  const emailValue = email.value.trim();
  const gitHubValue = gitHub.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  let hasError = false;

  // Validate Email
  if (!emailValue) {
    emailError.textContent = "⚠ Email is required.";
    emailError.classList.remove("hidden");
    email.classList.add("border-red-500");
    hasError = true;
  } else if (!emailRegex.test(emailValue)) {
    emailError.textContent = "⚠ Please enter a valid email address.";
    emailError.classList.remove("hidden");
    email.classList.add("border-red-500");
    hasError = true;
  } else {
    emailError.classList.add("hidden");
    email.classList.remove("border-red-500");
  }

  // Validate Avatar Upload
  if (!uploadedImage) {
    fileSizeError.textContent = "⚠ Please upload an avatar image.";
    fileSizeError.classList.remove("hidden");
    avatarLabel.classList.add("border-red-500");
    hasError = true;
  } else {
    fileSizeError.classList.add("hidden");
    avatarLabel.classList.remove("border-red-500");
  }

  // Stop if there are errors
  if (hasError) {
    return;
  }

  // Clear any remaining errors
  email.classList.remove("border-red-500");
  avatarLabel.classList.remove("border-red-500");

  // Generate random ticket number
  const ticketNumber = "#" + Math.floor(10000 + Math.random() * 90000);

  // Get current date
  const now = new Date();
  const conferenceDate = now.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  // Random conference locations
  const locations = [
    "Austin, Texas",
    "San Francisco, California",
    "New York, New York",
    "Seattle, Washington",
    "Boston, Massachusetts",
    "Chicago, Illinois",
    "Miami, Florida",
    "Denver, Colorado",
    "Portland, Oregon",
    "Atlanta, Georgia",
  ];
  const randomLocation =
    locations[Math.floor(Math.random() * locations.length)];

  // Update ticket preview with user data
  ticketPreviewName.textContent = nameValue + "!";
  ticketNameInput.textContent = nameValue;
  ticketEmail.textContent = emailValue;
  ticketGithub.textContent = gitHubValue;
  ticketPreviewNumber.textContent = ticketNumber;
  ticketDate.textContent = conferenceDate + " / " + randomLocation;

  // Update avatar if uploaded
  if (uploadedImage) {
    ticketAvatar.src = uploadedImage;
  }

  // Hide main form, show ticket
  main.setAttribute("hidden", "");
  ticketPreviewContainer.removeAttribute("hidden");
}

generateTicketButton.addEventListener("click", generateTicket);
