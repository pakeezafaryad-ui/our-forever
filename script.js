let currentPage = 1;
let uploadedPhoto = "";

function goToPage(number) {
  const target = document.getElementById("page" + number);

  if (!target) return;

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  target.classList.add("active");
  currentPage = number;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

function restart() {
  goToPage(1);
}

/* Playful No button */

const noButton = document.getElementById("noButton");

function moveNoButton() {
  const x = Math.random() * 180 - 90;
  const y = Math.random() * 120 - 60;

  noButton.style.transform =
    `translate(${x}px, ${y}px)`;
}

noButton.addEventListener("mouseover", moveNoButton);
noButton.addEventListener("click", moveNoButton);

/* Falling roses */

function createRose() {
  const rose = document.createElement("span");

  rose.className = "rose";
  rose.textContent = "🌹";

  rose.style.left = Math.random() * 100 + "%";
  rose.style.fontSize = 10 + Math.random() * 10 + "px";
  rose.style.animationDuration =
    7 + Math.random() * 7 + "s";

  document.getElementById("roses").appendChild(rose);

  setTimeout(() => {
    rose.remove();
  }, 15000);
}

setInterval(createRose, 650);

/* Upload photo */

const photoInput = document.getElementById("photoInput");

photoInput.addEventListener("change", function () {
  const file = this.files[0];

  if (!file) return;

  const reader = new FileReader();

  reader.onload = function (event) {
    uploadedPhoto = event.target.result;

    const preview = document.getElementById("preview");
    const contractPhoto =
      document.getElementById("contractPhoto");

    preview.src = uploadedPhoto;
    contractPhoto.src = uploadedPhoto;

    preview.hidden = false;
    contractPhoto.hidden = false;

    document.getElementById("photoPlaceholder").hidden = true;
    document.getElementById("contractPlaceholder").hidden = true;
  };

  reader.readAsDataURL(file);
});

/* Sign contract */

function signContract() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();

  if (!name) {
    alert("Please enter your name first ♡");
    input.focus();
    return;
  }

  document.querySelectorAll(".name-display").forEach(element => {
    element.textContent = name;
  });

  document.getElementById("signature").textContent = name;

  const date = new Date().toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  document.getElementById("signDate").textContent =
    "Signed on " + date + " ♡";

  document.getElementById("signForm").hidden = true;
  document.getElementById("signatureArea").hidden = false;
  document.getElementById("contractActions").hidden = false;
  document.getElementById("contractBack").hidden = true;

  setTimeout(() => {
    document.getElementById("contractActions").scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }, 200);
}

/* Download contract as PDF */

async function downloadContract() {
  if (typeof html2pdf === "undefined") {
    alert("PDF library is still loading. Please try again ♡");
    return;
  }

  const original = document.getElementById("contract");

  const buttons =
    document.querySelectorAll(".download-btn");

  buttons.forEach(button => {
    button.disabled = true;
    button.textContent = "Preparing your contract... ♡";
  });

  try {
    await document.fonts.ready;

    const copy = original.cloneNode(true);

    copy.id = "pdfContract";
    copy.classList.add("pdf-mode");

    const wrapper = document.createElement("div");

    wrapper.style.position = "fixed";
    wrapper.style.left = "-10000px";
    wrapper.style.top = "0";
    wrapper.style.background = "white";

    wrapper.appendChild(copy);
    document.body.appendChild(wrapper);

    const photo = copy.querySelector("#contractPhoto");

    if (photo && photo.src && !photo.hidden) {
      await new Promise(resolve => {
        if (photo.complete) {
          resolve();
        } else {
          photo.onload = resolve;
          photo.onerror = resolve;
        }
      });
    }

    await html2pdf()
      .set({
        margin: [8, 8, 8, 8],
        filename: "Our-Forever-Contract.pdf",

        image: {
          type: "jpeg",
          quality: 1
        },

        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
          scrollY: 0
        },

        jsPDF: {
          unit: "mm",
          format: "a4",
          orientation: "portrait"
        },

        pagebreak: {
          mode: ["avoid-all", "css"]
        }
      })
      .from(copy)
      .save();

    wrapper.remove();

  } catch (error) {
    alert("Couldn't create the PDF. Please try again ♡");
    console.error(error);
  } finally {
    buttons.forEach(button => {
      button.disabled = false;
      button.textContent =
        "↓ Download Our Contract ♡";
    });
  }
}

/* Allow Enter key to sign */

document.getElementById("nameInput")
  .addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      signContract();
    }
  });
