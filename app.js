
// AI CREATIVE STUDIO
// Main Application Controller

function showPage(page) {
  document.querySelectorAll(".page").forEach(function(p) {
    p.classList.remove("active");
  });

  document.getElementById(page).classList.add("active");
  window.scrollTo(0, 0);
}

// MUSIC STUDIO

const musicMode = document.getElementById("musicMode");

musicMode.addEventListener("change", function() {
  document.getElementById("lyricsArea").classList.toggle(
    "hidden",
    this.value !== "text"
  );

  document.getElementById("styleArea").classList.toggle(
    "hidden",
    this.value !== "style"
  );
});

function prepareMusic() {
  const mode = musicMode.value;
  const lyrics = document.getElementById("lyrics").value.trim();
  const style = document.getElementById("style").value.trim();
  const audio = document.getElementById("audioFile").files[0];

  if (mode === "text" && !lyrics) {
    document.getElementById("musicStatus").textContent =
      "ჯერ ჩაწერე სიმღერის ტექსტი.";
    return;
  }

  if (mode === "style" && !style) {
    document.getElementById("musicStatus").textContent =
      "ჯერ აღწერე მუსიკის სტილი.";
    return;
  }

  if (mode === "audio" && !audio) {
    document.getElementById("musicStatus").textContent =
      "ჯერ ატვირთე აუდიო ფაილი.";
    return;
  }

  document.getElementById("musicStatus").textContent =
    "მონაცემები მზადაა. AI გენერაციის სერვერი შემდეგ ეტაპზე დაემატება.";
}

// HUMAN STUDIO

const humanFile = document.getElementById("humanFile");

humanFile.addEventListener("change", function() {
  const file = this.files[0];

  if (!file) return;

  const preview = document.getElementById("photoPreview");

  const image = document.createElement("img");
  image.src = URL.createObjectURL(file);

  preview.replaceChildren(image);
});

function prepareHuman() {
  const prompt = document.getElementById("humanPrompt").value.trim();
  const photo = document.getElementById("humanFile").files[0];

  if (!prompt && !photo) {
    document.getElementById("humanStatus").textContent =
      "აღწერე ადამიანი ან ატვირთე ფოტო.";
    return;
  }

  document.getElementById("humanStatus").textContent =
    "მონაცემები მზადაა. AI გენერაციის სერვერი შემდეგ ეტაპზე დაემატება.";
}

console.log("AI Creative Studio მზადაა!");
