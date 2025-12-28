const username = document.getElementById("username");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const password = document.getElementById("password");

const usernameError = document.getElementById("usernameError");
const successMsg = document.getElementById("successMsg");

// Password rules
const ruleStrength = document.getElementById("rule-strength");
const ruleName = document.getElementById("rule-name");
const ruleLength = document.getElementById("rule-length");
const ruleNumber = document.getElementById("rule-number");

// Username validation
username.addEventListener("input", () => {
  if (username.value.length < 3 || username.value.length > 15) {
    username.classList.add("error-input");
    usernameError.innerText =
      "Username must be between 3 and 15 characters";
  } else {
    username.classList.remove("error-input");
    usernameError.innerText = "";
  }
});

// Password validation
password.addEventListener("input", () => {
  const value = password.value.toLowerCase();

  // Length
  toggleRule(ruleLength, value.length >= 8);

  // Number or symbol
  toggleRule(ruleNumber, /[\d\W]/.test(value));

  // Name or email check
  const containsName =
    value.includes(fullname.value.toLowerCase()) ||
    value.includes(email.value.toLowerCase());

  toggleRule(ruleName, !containsName);

  // Strength
  const strong =
    value.length >= 8 &&
    /[\d\W]/.test(value) &&
    !containsName;

  if (strong) {
    ruleStrength.innerText = "Password Strength: Strong";
    ruleStrength.className = "valid";
  } else {
    ruleStrength.innerText = "Password Strength: Weak";
    ruleStrength.className = "invalid";
  }

  // Input border
  password.classList.toggle("error-input", !strong);
});

function toggleRule(element, condition) {
  element.className = condition ? "valid" : "invalid";
}
