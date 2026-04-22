const video = document.querySelector("video");
function playVideo() {
video.play();
console.log("play video");

}

function pauseVideo() {
video.pause();
console.log("pause video");

}

function minimizeVideo() {
console.log("minimize video");
video.requestPictureInPicture();

}