function addDownloadButtons() {
  const allButtons = document.querySelectorAll("button");

  let contractSection = null;

  allButtons.forEach((button) => {
    const text = button.textContent.toLowerCase();

    if (text.includes("one last surprise")) {
      contractSection =
        button.closest("section") || button.parentElement;
    }
  });

  if (!contractSection) return;

  function downloadContract() {
    const downloadButton =
      document.querySelector(".download-contract-btn");

    if (downloadButton) {
      downloadButton.textContent = "Preparing PDF... ♡";
    }

    const script = document.createElement("script");

    script.src =
      "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js";

    script.onload = function () {
      html2pdf()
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
            onclone: function (documentCopy) {
              documentCopy
                .querySelectorAll("button")
                .forEach((button) => {
                  button.style.display = "none";
                });
            }
          },
          jsPDF: {
            unit: "mm",
            format: "a4",
            orientation: "portrait"
          }
        })
        .from(contractSection)
        .save()
        .then(() => {
          document
            .querySelectorAll(".download-contract-btn")
            .forEach((button) => {
              button.textContent = "Download Our Contract ♡";
            });
        });
    };

    document.head.appendChild(script);
  }

  allButtons.forEach((button) => {
    const text = button.textContent.toLowerCase();

    if (
      text.includes("one last surprise") ||
      text.includes("read again")
    ) {
      const download = document.createElement("button");

      download.textContent = "Download Our Contract ♡";
      download.className = "download-contract-btn";
      download.onclick = downloadContract;

      button.insertAdjacentElement("afterend", download);
    }
  });
}

window.addEventListener("load", addDownloadButtons);
