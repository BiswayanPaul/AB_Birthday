const chat = document.getElementById("chat");

const messages = [
  { type: "me", text: "Hey… 👋" },
  { type: "me", text: "I wanted to tell you something today." },
  { type: "me", text: "Not in a rush. Just honestly." },

  { type: "photo", src: "Pictures/1.jpeg" },
  { type: "me", text: "This moment still makes me smile." },

  { type: "photo", src: "Pictures/2.jpeg" },
  { type: "me", text: "You’ve always been so caring and patient with me." },

  { type: "photo", src: "Pictures/3.jpeg" },
  { type: "me", text: "Sometimes I don’t say things properly…" },

  { type: "me", text: "So I want to say this clearly." },
  { type: "me", text: "I’m sorry." },
  { type: "me", text: "Very, very sorry. ❤️" },
  { type: "me", text: "I Love You. ❤️" },

  { type: "photo", src: "Pictures/4.jpeg" },
  { type: "me", text: "You really mean a lot to me." },

  { type: "photo", src: "Pictures/5.jpeg" },
  {
    type: "me",
    text: "I admire you — your strength, your kindness, your focus.",
  },

  { type: "photo", src: "Pictures/6.jpeg" },
  { type: "me", text: "I’m grateful for you, truly." },

  { type: "photo", src: "Pictures/7.jpeg" },
  { type: "me", text: "Thank you for being you." },

  { type: "photo", src: "Pictures/8.jpeg" },
  { type: "me", text: "Happy Birthday ❤️" },
  { type: "me", text: "I hope today reminds you how special you are." },
];

let index = 0;

function addMessage() {
  if (index >= messages.length) return;

  const msg = messages[index];
  let el;

  if (msg.type === "photo") {
    el = document.createElement("div");
    el.className = "message photo";
    el.innerHTML = `<img src="${msg.src}" />`;
  } else {
    el = document.createElement("div");
    el.className = `message ${msg.type}`;
    el.textContent = msg.text;
  }

  chat.appendChild(el);
  chat.scrollTop = chat.scrollHeight;
  index++;

  // Slight pause after emotional lines
  const delay =
    msg.text && (msg.text.includes("sorry") || msg.text.includes("Sorry"))
      ? 1800
      : 1200;

  setTimeout(addMessage, delay);
}

// Start the conversation gently
setTimeout(addMessage, 800);
