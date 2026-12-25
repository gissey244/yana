
function replayBouquet() {
    const bouquet = document.getElementById("bouquet");

    bouquet.classList.remove("blooming");

    // Reset the animation
    void bouquet.offsetWidth;

    // Play it again
    bouquet.classList.add("blooming");
}
