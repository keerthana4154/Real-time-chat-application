// Check login
const username = localStorage.getItem("username");
if(window.location.pathname.includes("chat.html") && !username){
    window.location.href = "index.html";
}

// Chat logic
const msgList = document.getElementById("messages");
const msgInput = document.getElementById("message");
const sendBtn = document.getElementById("send");
const logoutBtn = document.getElementById("logout");

// Store messages in memory
const messages = [];

sendBtn.onclick = () => {
  const text = msgInput.value.trim();
  if (text) {
    const msgData = { user: username, text };
    messages.push(msgData);
    addMessage(msgData);
    msgInput.value = "";
  }
};

function addMessage(data){
  const li = document.createElement("li");
  li.textContent = `${data.user}: ${data.text}`;
  msgList.appendChild(li);
  msgList.scrollTop = msgList.scrollHeight;
}

// Logout
logoutBtn.onclick = () => {
  localStorage.removeItem("username");
  window.location.href = "index.html";
}