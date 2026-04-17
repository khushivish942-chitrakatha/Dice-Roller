const ndice = document.getElementById("ndice");
const rolldice = document.getElementById("rolldice");
// let diceout = document.getElementById("diceout");
// let diceimg = document.getElementById("diceimg");
const min=1,max=6;

rolldice.onclick = function(){
    const diceout = document.getElementById("diceout");
    const diceimg = document.getElementById("diceimg");
    const dice = [];
    const img = [];
    let totaldice = Number(ndice.value);
    if(totaldice<=0){
        diceout.textContent = "Please select a number!";
        return;
    }
    for(let i=0;i<totaldice;i++){
        const value = Math.floor(Math.random() * (max-min+1)) + min;
        dice.push(value);
        img.push(`<img src="dice_img/dice_${value}.png" alt="Dice ${value}">`);
    }
    diceout.textContent = `Dice: ${[...dice].join(", ")}`;
    diceimg.innerHTML = img.join('  ');
};