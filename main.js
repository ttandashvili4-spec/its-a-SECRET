const input = document.querySelector(".inp1");
const btn = document.querySelector(".btn");
const text = document.querySelector(".p1");

btn.addEventListener("click", () => {
    const score = (input.value);
    
    if (score >= 90) {
        text.textContent = "Your grade is: A";
    } else if (score >= 80) {
        text.textContent = "Your grade is: B";
    } else if (score >= 70) {
        text.textContent = "Your grade is: C";
    } else if (score >= 60) {
        text.textContent = "Your grade is: D";
    } else if (score >= 40) {
        text.textContent = "Your grade is: E";
    } else {
        text.textContent = "Your grade is: F";
    }
});


const btnn = document.querySelector(".btnn");
const text2 = document.querySelector(".p2");
const input2 = document.querySelector(".inp2");


btnn.addEventListener("click", () => {
    const temp = (input2.value);
    
    if (temp > 30) {
        text2.textContent = "Its hot outside";
    } else if (temp > 15) {
        text2.textContent = "Its warm outside";
    } else if (temp > 0) {
        text2.textContent = "Its cold outside";
    } else {
        text2.textContent = "Its freezing outside";
    }
});


const h1 = document.querySelector(".h1");
const btn2 = document.querySelector(".btn2");
const btn3 = document.querySelector(".btn3");

btn2.addEventListener("click", () => {
    h1.style.color = "blue";
});

btn3.addEventListener("click", () => {
    h1.style.color = "red";
});

const texth3 = document.querySelector(".texth3");
const btn4 = document.querySelector(".btn4");

btn4.addEventListener("click", () => {
    texth3.style.display = "block";
});


const btn5 = document.querySelector(".btn5");
const likes = document.querySelector(".likes");


btn5.addEventListener("click", () => {
    likes.textContent++ >= 1;
});



