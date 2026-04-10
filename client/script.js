const socket = io();

let username = prompt("Enter your name");

function sendMessage() {
  const msg = document.getElementById("msg").value;

  socket.emit("sendMessage", {
    user: username,
    text: msg
  });

  document.getElementById("msg").value = "";
}

socket.on("receiveMessage", (data) => {
  const li = document.createElement("li");
  li.innerText = data.user + ": " + data.text;
  document.getElementById("chat").appendChild(li);
});