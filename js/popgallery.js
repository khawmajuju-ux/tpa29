function popGallery(source) {
    var picURL;
    if (typeof source === "string") {
        picURL = source;
    } else if (source) {
        picURL =
            source.dataset.fullsrc ||
            source.getAttribute("data-fullsrc") ||
            source.dataset.src ||
            source.getAttribute("data-src") ||
            source.currentSrc ||
            source.src;
    }

    if (!picURL) {
        return;
    }

    var picIMG = '<img src="' + picURL + '" class="img-fluid" alt="TPA29">';
    var modalTarget = document.getElementById("modaltext");
    if (modalTarget) {
        modalTarget.innerHTML = picIMG;
    }
}