
let count = 0;

function increaseCounter() {
    count++;

    document.getElementById("counter").textContent = count;

    document.getElementById("message").textContent =
        "You clicked the button " + count + " times!";
}
