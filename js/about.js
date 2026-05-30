// CV data for each team member
const cvData = {
  khanuma: {
    name: "Khanuma Rai",
    role: "About Us Developer",
    skills: ["HTML", "CSS", "JavaScript"],

    education: "BSc(Hons)Computing",
    description:
      "Passionate web developer specializing in creating engaging user experiences and responsive designs.",
  },
  alox: {
    name: "Alox Rai",
    role: "Blog Developer",
    skills: ["HTML", "CSS", "JavaScript"],

    education: "BSc(Hons)Computing",
    description: "Expert in content management systems and blog development.",
  },
  aarav: {
    name: "Aarav Dhakal",
    role: "Product Developer",
    skills: ["HTML", "CSS", "JavaScript"],

    education: "BSc(Hons)Computing",
    description: "Specialized in product development and e-commerce solutions.",
  },
  asmita: {
    name: "Asmita Shahi",
    role: "Research Developer",
    skills: ["HTML", "CSS", "JavaScript"],
    experience: "BSc(Hons)Computing",
    education: "BSc(Hons)Computing",
    description:
      "Focused on research-driven development and user experience optimization.",
  },
  avijeet: {
    name: "Avijeet Shah",
    role: "Home Developer",
    skills: ["HTML", "CSS", "JavaScript"],
    experience: "BSc(Hons)Computing",
    education: "Bachelor in Web Development",
    description:
      "Specialized in creating engaging home pages and landing experiences.",
  },
};

// Create popup container when the script loads
const popupContainer = document.createElement("div");
popupContainer.className = "cv-popup-container";
document.body.appendChild(popupContainer);

// Global function to show CV
function showCV(memberId) {
  const data = cvData[memberId];
  if (!data) return;

  // Create popup content
  const popup = document.createElement("div");
  popup.className = "cv-popup";
  popup.innerHTML = `
        <div class="cv-content">
            <span class="close-popup" onclick="closeCV()">&times;</span>
            <h2>${data.name}</h2>
            <h3>${data.role}</h3>
            <div class="cv-details">
                <p><strong>Skills:</strong> ${data.skills.join(", ")}</p>
                <p><strong>Experience:</strong> ${data.experience}</p>
                <p><strong>Education:</strong> ${data.education}</p>
                <p><strong>About:</strong> ${data.description}</p>
            </div>
        </div>
    `;

  // Add popup to container
  popupContainer.innerHTML = "";
  popupContainer.appendChild(popup);
  popupContainer.style.display = "flex";

  // Add click outside to close
  popupContainer.onclick = function (e) {
    if (e.target === popupContainer) {
      closeCV();
    }
  };
}

// Global function to close CV
function closeCV() {
  popupContainer.style.display = "none";
}

// Initialize popup container click handler
document.addEventListener("DOMContentLoaded", function () {
  popupContainer.onclick = function (e) {
    if (e.target === popupContainer) {
      closeCV();
    }
  };
});

// Feedback form handling
function handleFeedback(event) {
  event.preventDefault();

  // Get form values
  const name = document.getElementById("feedbackName").value;
  const email = document.getElementById("feedbackEmail").value;
  const message = document.getElementById("feedbackMessage").value;

  // Create thank you popup
  const thankYouPopup = document.createElement("div");
  thankYouPopup.className = "thank-you-popup";
  thankYouPopup.innerHTML = `
        <div class="thank-you-content">
            <span class="close-popup" onclick="closeThankYou()">&times;</span>
            <h2>Thank You!</h2>
            <p>Dear ${name},</p>
            <p>Thank you for your feedback. We appreciate your message and will get back to you soon.</p>
            <p>Best regards,<br>Old Kick Team</p>
        </div>
    `;

  // Add popup to container
  popupContainer.innerHTML = "";
  popupContainer.appendChild(thankYouPopup);
  popupContainer.style.display = "flex";

  // Clear the form
  document.getElementById("feedbackForm").reset();

  // Add click outside to close
  popupContainer.onclick = function (e) {
    if (e.target === popupContainer) {
      closeThankYou();
    }
  };

  return false;
}

// Function to close thank you popup
function closeThankYou() {
  popupContainer.style.display = "none";
}

// Add styles for thank you popup
const style = document.createElement("style");
style.textContent = `
    .thank-you-popup {
        background-color: #ffffff;
        padding: 30px;
        border-radius: 10px;
        width: 90%;
        max-width: 500px;
        position: relative;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        animation: popupFadeIn 0.3s ease;
    }

    .thank-you-content {
        text-align: center;
    }

    .thank-you-content h2 {
        color: #000000;
        font-size: 2.8rem;
        margin-bottom: 20px;
    }

    .thank-you-content p {
        font-size: 1.6rem;
        margin: 15px 0;
        line-height: 1.6;
        color: #333;
    }

    .thank-you-content .close-popup {
        position: absolute;
        top: 10px;
        right: 15px;
        font-size: 2.8rem;
        color: #666;
        cursor: pointer;
        transition: color 0.3s ease;
    }

    .thank-you-content .close-popup:hover {
        color: #000000;
    }
`;
document.head.appendChild(style);
