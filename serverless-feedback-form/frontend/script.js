// paste your API Gateway invoke URL here once you've created it
const API_URL = "PASTE_YOUR_API_GATEWAY_URL_HERE";

const form = document.getElementById("feedback-form");
const statusMsg = document.getElementById("status-msg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;

  statusMsg.textContent = "sending...";
  statusMsg.style.color = "#555";

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, message }),
    });

    const data = await res.json();

    if (res.ok) {
      statusMsg.textContent = "thanks for your feedback!";
      statusMsg.style.color = "green";
      form.reset();
    } else {
      statusMsg.textContent = data.error || "something went wrong, try again";
      statusMsg.style.color = "red";
    }
  } catch (err) {
    statusMsg.textContent = "couldn't reach the server, check your API URL";
    statusMsg.style.color = "red";
    console.log(err);
  }
});
