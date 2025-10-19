// Navigate to onboard page when "Onboard New User" button is clicked
const onboardBtn = document.getElementById("onboardBtn");
if (onboardBtn) {
  onboardBtn.addEventListener("click", () => {
    window.location.href = "onboard-user.html";
  });
}
