const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");
const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");


loginBtn.onclick = () => {
  loginForm.style.left = "0";
  signupForm.style.left = "100%";
  loginBtn.classList.add("bg-indigo-600", "text-white");
  signupBtn.classList.remove("bg-indigo-600", "text-white");
};

signupBtn.onclick = () => {
  loginForm.style.left = "-100%";
  signupForm.style.left = "0";
  signupBtn.classList.add("bg-indigo-600", "text-white");
  loginBtn.classList.remove("bg-indigo-600", "text-white");
};

loginForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = loginEmail.value;
  const password = loginPassword.value;
  let valid = true;

  if (!email.includes("@")) {
    loginEmailError.classList.remove("hidden");
    valid = false;
  } else loginEmailError.classList.add("hidden");

  if (password === "") {
    loginPasswordError.classList.remove("hidden");
    valid = false;
  } else loginPasswordError.classList.add("hidden");

  if (valid) alert("Login Successful!");
});


signupForm.addEventListener("submit", e => {
  e.preventDefault();
  const email = signupEmail.value;
  const password = signupPassword.value;
  const confirm = confirmPassword.value;

  if (!email.includes("@")) {
    signupEmailError.classList.remove("hidden");
    return;
  } else signupEmailError.classList.add("hidden");

  if (password !== confirm) {
    passwordMatchError.classList.remove("hidden");
    return;
  } else passwordMatchError.classList.add("hidden");

  alert("Signup Successful!");
});


