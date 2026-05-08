document.addEventListener("DOMContentLoaded", function () {
  const signupForm = document.getElementById("signupForm");

  if (signupForm) {
    signupForm.addEventListener("submit", function (e) {
      e.preventDefault();

      alert("Signup Successfully!");
    });
  }
});

function updateDateTime() {
  const now = new Date();

  const year = now.getFullYear();
  const month = now.toLocaleString("default", { month: "long" });
  const day = now.getDate();

  const time = now.toLocaleTimeString();

  document.getElementById("copyright").innerHTML =
    `Copyright © ${year} | ${month} ${day} | ${time}`;
}

updateDateTime();

setInterval(updateDateTime, 1000);

