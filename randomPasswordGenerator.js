const characters = [
    "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T","U", "V", "W", "X", "Y", "Z", "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l","m", "n", "o", "p", "q", "r", "s","t", "u", "v", "w", "x", "y", "z", "0", "1","2", "3", "4", "5", "6", "7", "8", "9", "%", "^", "&", "*", "(", ")", "_", "+", "-", "=", "{", "[", "}", "]", "|", ";", "'", ":", "\"", "<", ">", "?","/"
];
let inputEl1 = document.getElementById("field1-el")
let inputEl2 = document.getElementById("field2-el")

function randomness() {
    inputEl1.value = gpt()
    inputEl2.value = gpt()
}

function gpt() {
    let password = ""
    for (let i = 0; i < 16; i++) {
        let random = Math.floor(Math.random() * characters.length)
        password += characters[random]
    }
    return password
}

/*
works if you wirte class in yr html input field and use let inputEl = document.querySelectorAll(".field1-el")

them run this code ..
// function randomness(){
//     let newPassword =""
// for(i=0;i<15;i++){
//     let random = Math.floor(Math.random()*characters.length)
//     console.log(random)
//     console.log( characters[random])
//     newPassword += characters[random]
// }
//     inputEl.forEach(inputEl =>{
//     inputEl.value = newPassword
// })
// }
*/
