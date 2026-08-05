// Create Random Room Code
function generateRoomCode() {
    return "ROOM" + Math.floor(1000 + Math.random() * 9000);
}

const createRoomBtn = document.getElementById("createRoom");
const joinRoomBtn = document.getElementById("joinRoom");

createRoomBtn.addEventListener("click", () => {

    const username = document.getElementById("username").value.trim();

    if (username === "") {
        alert("Please enter your name.");
        return;
    }

    const roomCode = generateRoomCode();

    localStorage.setItem("username", username);
    localStorage.setItem("roomCode", roomCode);

    alert("Room Created!\nRoom Code: " + roomCode);

    window.location.href = "room.html";

});

joinRoomBtn.addEventListener("click", () => {

    const username = document.getElementById("username").value.trim();
    const roomCode = document.getElementById("roomCode").value.trim();

    if (username === "" || roomCode === "") {
        alert("Please enter your name and room code.");
        return;
    }

    localStorage.setItem("username", username);
    localStorage.setItem("roomCode", roomCode);

    window.location.href = "room.html";

});