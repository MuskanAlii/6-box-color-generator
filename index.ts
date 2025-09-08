 // mene khud say y tariqay say banaya tha...

// let button = document.querySelector('button') as HTMLButtonElement;
// let box1 = document.querySelector('#box1') as HTMLDivElement;
// let box2 = document.querySelector('#box2') as HTMLDivElement;
// let box3 = document.querySelector('#box3') as HTMLDivElement;
// let box4 = document.querySelector('#box4') as HTMLDivElement;
// let box5 = document.querySelector('#box5') as HTMLDivElement;

// function generateColor():string{
//     let hexChar : string = "0123456789ABCDEF"
//     let color : string = "#"
//         for(let i =0; i < 6; i++){
//             color += hexChar[Math.floor(Math.random() * 16)]   
//         }
//         return color
//     }


// button.addEventListener("click" , () => {
//     let colorBox1 = generateColor()
//     let colorBox2 = generateColor()
//     let colorBox3 = generateColor()
//     let colorBox4 = generateColor()
//     let colorBox5 = generateColor()
    
//     box1.textContent = colorBox1
//     box1.style.backgroundColor = colorBox1

//     box2.textContent = colorBox2
//     box2.style.backgroundColor = colorBox2

//     box3.textContent = colorBox3
//     box3.style.backgroundColor = colorBox3

//     box4.textContent = colorBox4
//     box4.style.backgroundColor = colorBox4

//     box5.textContent = colorBox5
//     box5.style.backgroundColor = colorBox5
// })

// y chatgpt say optimized krwa k seekh kr banaya...


let button = document.querySelector('button') as HTMLButtonElement;
let boxes = document.querySelectorAll('.box') as NodeListOf<HTMLDivElement>;

function generateColor():string{
    let hexChar : string = "0123456789ABCDEF"
    let color : string = "#"
    for(let i = 0; i < 6; i++){
        color += hexChar[Math.floor(Math.random()*16)]
    }
    return color
}

button.addEventListener("click" , () => {
    boxes.forEach((box) => {
        let newColor = generateColor();
        box.textContent = newColor;
        box.style.backgroundColor = newColor;
    })
})