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
});


/* Sign our forever contract */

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

    document.getElementById("signed").textContent =
        "Signed with love and care by "
        + name + " ♡";

    next();
}
