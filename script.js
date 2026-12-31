let current = 0;

const pages = document.querySelectorAll(".page");

function next() {

    pages[current].classList.remove("active");

    current = (current + 1) % pages.length;

    pages[current].classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* Cute No button */

document.getElementById("no").onclick = function () {

    this.textContent = "yes ♡";

    this.onclick = next;
};


/* Falling roses */

const roses = document.getElementById("roses");

for (let i = 0; i < 25; i++) {

    const rose = document.createElement("span");

    rose.className = "rose";

    rose.textContent = "🌹";

    rose.style.left =
        Math.random() * 100 + "%";

    rose.style.fontSize =
        (18 + Math.random() * 20) + "px";

    rose.style.animationDuration =
        (7 + Math.random() * 8) + "s";

    rose.style.animationDelay =
        (-Math.random() * 15) + "s";

    roses.appendChild(rose);
}


/* Upload our picture */

document.getElementById("photoInput")
    .addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {

        alert("Please choose a picture ♡");

        return;
    }

    const imageURL = URL.createObjectURL(file);

    document.getElementById("ourPhoto").src =
        imageURL;

    document.getElementById("ourPhotoBox")
        .style.display = "block";

    const contractPhoto =
        document.getElementById("contractPhoto");

    contractPhoto.src = imageURL;

    contractPhoto.style.display = "block";

    const finalPhoto =
        document.getElementById("finalPhoto");

    finalPhoto.src = imageURL;

    finalPhoto.style.display = "block";
});


/* Load PDF library */

const pdfLibrary = document.createElement("script");

pdfLibrary.src =
    "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";

document.head.appendChild(pdfLibrary);


/* Create download button */

const signedContract =
    document.querySelector(".signed-contract");

const downloadButton =
    document.createElement("button");

downloadButton.id = "downloadContract";

downloadButton.innerHTML =
    "↓ Download Signed Contract ♡";

downloadButton.style.background = "#8f1649";
downloadButton.style.display = "block";
downloadButton.style.margin = "20px auto";

signedContract.appendChild(downloadButton);


/* Download personalized contract */

downloadButton.onclick = async function () {

    if (typeof html2pdf === "undefined") {

        alert("Please wait a moment and try again ♡");

        return;
    }

    downloadButton.textContent =
        "Creating your contract... ♡";

    downloadButton.disabled = true;

    const options = {

        margin: 10,

        filename: "Our-Forever-Contract.pdf",

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: "#fff7f9",

            onclone: function (documentClone) {

                const contract =
                    documentClone.querySelector(
                        ".signed-contract"
                    );

                contract.style.display = "block";
                contract.style.width = "700px";
                contract.style.maxWidth = "100%";
                contract.style.boxShadow = "none";

                /* Hide buttons from PDF */

                contract.querySelectorAll("button")
                    .forEach(function (button) {

                        button.style.display = "none";
                    });

                /* Prevent signature splitting */

                contract.querySelectorAll(
                    "p, .signature-area"
                ).forEach(function (element) {

                    element.style.breakInside = "avoid";
                });
            }
        },

        jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
        },

        pagebreak: {
            mode: ["css", "legacy"]
        }
    };

    try {

        await document.fonts.ready;

        await html2pdf()
            .set(options)
            .from(signedContract)
            .save();

    } catch (error) {

        alert(
            "Something went wrong. Please try downloading again ♡"
        );

    } finally {

        downloadButton.disabled = false;

        downloadButton.innerHTML =
            "↓ Download Signed Contract ♡";
    }
};


/* Sign personalized contract */

function sign() {

    const name =
        document.getElementById("name").value.trim();

    const agreed =
        document.getElementById("agree").checked;

    const error =
        document.getElementById("error");

    if (!name || !agreed) {

        error.textContent =
            "Please agree to our little promise and sign first ♡";

        return;
    }

    error.textContent = "";

    document.getElementById("admitName").textContent =
        name;

    document.getElementById("finalSignature").textContent =
        name;

    document.getElementById("printedName").textContent =
        name;

    const today = new Date();

    const formattedDate = today.toLocaleDateString(
        "en-GB",
        {
            day: "numeric",
            month: "long",
            year: "numeric"
        }
    );

    document.getElementById("signedDate").textContent =
        "Signed on " + formattedDate + " ♡";

    next();
}
