let galleryOverlay=document.querySelector(".gallery-overlay");
let imgBox=document.querySelector(".img-box");
let img=document.querySelector(".img-box img");
let close=document.querySelector(".img-box span");
let prevBtn=document.querySelector(".prev-btn");
let nextBtn=document.querySelector(".next-btn");

let gallery=document.querySelector("#gallery");
let allImages=document.querySelectorAll("#gallery img");
let currentIndex=0;

gallery.addEventListener("click", (event) => {
    let CurrentPath = event.target.src;

    if (CurrentPath !== undefined) {
        galleryOverlay.classList.add("gallery-overlayActive");
        imgBox.classList.add("img-boxActive");
        img.src = CurrentPath;
        
        allImages.forEach((image, index) => {
            if(image.src === CurrentPath) {
                currentIndex = index;
            }
        });
    }
})

close.addEventListener("click", () => {
    galleryOverlay.classList.remove("gallery-overlayActive");
    imgBox.classList.remove("img-boxActive");
})

galleryOverlay.addEventListener("click", () => {
    galleryOverlay.classList.remove("gallery-overlayActive");
    imgBox.classList.remove("img-boxActive");
})

nextBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    currentIndex = (currentIndex + 1) % allImages.length;
    img.src = allImages[currentIndex].src;
})

prevBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    currentIndex = (currentIndex - 1 + allImages.length) % allImages.length;
    img.src = allImages[currentIndex].src;
})