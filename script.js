// Simple "database" in-memory
let users = []; // {username, password}
let blocked = []; // usernames blocked
let currentUser = null;
let lastMessageTime = 0;
let messages = []; // store messages

function randomUsername() {
  const names = ["Shadow", "Echo", "Nova", "Blaze", "Vortex", "Nox S"];
  document.getElementById("username").value = names[Math.floor(Math.random()*names.length)];
}

function signup() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if(users.find(u => u.username === username)) {
    alert("Username already exists!");
    return;
  }
  users.push({username, password});
  alert("Signup successful! You can now login.");
}

function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  const user = users.find(u => u.username === username && u.password === password);
  if(!user) {
    alert("Login failed!");
    return;
  }
  currentUser = user;
  document.getElementById("loginDiv").style.display = "none";
  document.getElementById("chatDiv").style.display = "block";
  document.getElementById("userInfo").innerText = "Logged in as: " + currentUser.username;

  renderMessages();
}

function sendMessage() {
  const input = document.getElementById("input");
  const text = input.value.trim();
  if(!text) return;

  const now = Date.now();
  if(now - lastMessageTime < 2000) { // 2 second cooldown
    alert("Wait before sending another message!");
    return;
  }
  lastMessageTime = now;

  const message = {from: currentUser.username, text};
  messages.push(message);
  renderMessages();
  input.value = "";
}

function blockUser() {
  const blockName = document.getElementById("blockUserInput").value.trim();
  if(blockName && !blocked.includes(blockName)) {
    blocked.push(blockName);
    alert("Blocked " + blockName);
    renderMessages();
  }
}

function renderMessages() {
  const ul = document.getElementById("messages");
  ul.innerHTML = "";
  messages.forEach(msg => {
    if(blocked.includes(msg.from)) return;
    const li = document.createElement("li");
    li.textContent = msg.from + ": " + msg.text;
    ul.appendChild(li);
  });
}