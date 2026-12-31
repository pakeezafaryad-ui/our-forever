"use strict";

let currentPage = 1;
let uploadedPhoto = "";
let pdfLibraryPromise = null;


/* Page navigation */

function goToPage(number) {

  const target = document.getElementById("page" + number);

  if (!target) {
    return;
  }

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


/* Restart */

function restart() {

  goToPage(1);

}


/* Playful No button */

const noButton = document.getElementById("noButton");

function moveNoButton() {

  const x = Math.random() * 180 - 90;
  const y = Math.random() * 100 - 50;

  noButton.style.transform =
    `translate(${x}px, ${y}px)`;

}

noButton.addEventListener("mouseover", moveNoButton);

noButton.addEventListener("click", function () {

  noButton.textContent = "please? ♡";

  moveNoButton();

});


/* Falling roses */

function createRose() {

  const rose = document.createElement("span");

  rose.className = "rose";

  rose.textContent = "🌹";

  rose.style.left = Math.random() * 100 + "%";

  rose.style.fontSize =
    10 + Math.random() * 12 + "px";

  rose.style.animationDuration =
    7 + Math.random() * 7 + "s";

  document.getElementById("roses").appendChild(rose);

  rose.addEventListener("animationend", function () {

    rose.remove();

  });

}

setInterval(createRose, 700);


/* Photo upload */

const photoInput =
  document.getElementById("photoInput");

photoInput.addEventListener("change", function () {

  const file = this.files[0];

  if (!file) {
    return;
  }

  if (!file.type.startsWith("image/")) {

    alert("Please choose an image ♡");

    return;

  }

  const reader = new FileReader();

  reader.onload = function (event) {

    uploadedPhoto = event.target.result;

    const preview =
      document.getElementById("preview");

    const contractPhoto =
      document.getElementById("contractPhoto");

    preview.src = uploadedPhoto;

    contractPhoto.src = uploadedPhoto;

    preview.hidden = false;

    contractPhoto.hidden = false;

    document.getElementById("photoPlaceholder").hidden = true;

    document.getElementById("contractPlaceholder").hidden = true;

  };

  reader.onerror = function () {

    alert("Couldn't open your picture. Please try again ♡");

  };

  reader.readAsDataURL(file);

});


/* Sign the contract */

function signContract() {

  const input =
    document.getElementById("nameInput");

  const name = input.value.trim();

  if (!name) {

    alert("Please enter your beautiful name first ♡");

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

  setTimeout(function () {

    document.getElementById("contractActions").scrollIntoView({

      behavior: "smooth",
      block: "center"

    });

  }, 200);

}


/* Sign using Enter */

document.getElementById("nameInput")
  .addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

      event.preventDefault();

      signContract();

    }

  });


/* Load PDF library only when needed */

function loadPdfLibrary() {

  if (typeof window.html2pdf === "function") {

    return Promise.resolve();

  }

  if (pdfLibraryPromise) {

    return pdfLibraryPromise;

  }

  pdfLibraryPromise = new Promise(function (resolve, reject) {

    const script = document.createElement("script");

    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";

    script.onload = function () {

      if (typeof window.html2pdf === "function") {

        resolve();

      } else {

        reject(new Error("PDF library unavailable"));

      }

    };

    script.onerror = function () {

      reject(new Error("Couldn't load PDF library"));

    };

    document.head.appendChild(script);

  });

  return pdfLibraryPromise;

}


/* Download signed contract */

async function downloadContract() {

  const signatureArea =
    document.getElementById("signatureArea");

  if (signatureArea.hidden) {

    alert("Please sign our forever contract first ♡");

    goToPage(5);

    return;

  }

  const buttons =
    document.querySelectorAll(".download-btn");

  buttons.forEach(button => {

    button.disabled = true;

    button.textContent =
      "Preparing your contract... ♡";

  });

  let wrapper = null;

  try {

    await loadPdfLibrary();

    await document.fonts.ready;

    const original =
      document.getElementById("contract");

    const copy = original.cloneNode(true);

    copy.id = "pdfContract";

    copy.classList.add("pdf-mode");

    wrapper = document.createElement("div");

    wrapper.style.position = "fixed";

    wrapper.style.left = "-10000px";

    wrapper.style.top = "0";

    wrapper.style.width = "180mm";

    wrapper.style.background = "white";

    wrapper.style.zIndex = "-1";

    wrapper.appendChild(copy);

    document.body.appendChild(wrapper);

    const photo =
      copy.querySelector("#contractPhoto");

    if (photo && !photo.hidden && photo.src) {

      await new Promise(function (resolve) {

        if (photo.complete) {

          resolve();

        } else {

          photo.onload = resolve;

          photo.onerror = resolve;

        }

      });

    }

    await window.html2pdf()

      .set({

        margin: 10,

        filename: "Our-Forever-Contract.pdf",

        image: {

          type: "jpeg",

          quality: 1

        },

        html2canvas: {

          scale: 2,

          useCORS: true,

          backgroundColor: "#ffffff"

        },

        jsPDF: {

          unit: "mm",

          format: "a4",

          orientation: "portrait"

        },

        pagebreak: {

          mode: ["css", "legacy"]

        }

      })

      .from(copy)

      .save();

  } catch (error) {

    console.error("PDF error:", error);

    alert(
      "Direct download couldn't load. The print window will open instead. Choose Save as PDF ♡"
    );

    window.print();

  } finally {

    if (wrapper) {

      wrapper.remove();

    }

    buttons.forEach(button => {

      button.disabled = false;

      button.textContent =
        "↓ Download Our Forever Contract ♡";

    });

  }

}
