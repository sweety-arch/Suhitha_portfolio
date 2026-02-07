let counter = document.getElementById("counter");
let incbut = document.getElementById("inc");
let decbut = document.getElementById("dec");
let reset = document.getElementById("reset");

let count = 0;

function updateColor() {
    if (count > 0) {
        counter.style.color = "green";
    } 
    else if (count < 0) {
        counter.style.color = "red";
    } 
    else {
        counter.style.color = "white";
    }
}

incbut.addEventListener("click", () => {
    count++;
    counter.innerText = count;
    updateColor();
});

decbut.addEventListener("click", () => {
    if(count===0)
    {
        alert("number cant be negative");
        return;
    }
    count--;
    counter.innerText = count;
    updateColor();
});

reset.addEventListener("click", () => {
    count = 0;
    counter.innerText = count;
    updateColor();
});
