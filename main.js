// DOM - Document Object Model

// const a = 5

const box = document.querySelector("#box")
const box2 = document.querySelector("#box2")
// const btn = document.querySelector("#btn")
// const btn2 = document.querySelector("#btn2")
const btn2 = document.getElementById("btn2")
const box3 = document.getElementsByClassName("box3")
// console.log(btn);

function hello() {
    console.log("Salam");
}


// function changeColor() {
//     if( box.style.backgroundColor === "blue" &&  box2.style.backgroundColor === "black"  ) {
//         box.style.backgroundColor = "black"
//         box2.style.backgroundColor = "blue"
//     } else{
//         box.style.backgroundColor = "blue"
//         box2.style.backgroundColor = "black"
//     }
// }


btn2.addEventListener("click",()=>{
    if(box.style.backgroundColor === "blue" &&  box2.style.backgroundColor === "black"  ) {
        box.style.backgroundColor = "black"
        box2.style.backgroundColor = "blue"
    } else{
        box.style.backgroundColor = "blue"
        box2.style.backgroundColor = "black"
    }
})

