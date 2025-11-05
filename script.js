const displayNum = document.getElementById("displayNum");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");
const increaseBtn = document.getElementById("increaseBtn");
let count = 0;

decreaseBtn.addEventListener("click", function(){
    count--;
    displayNum.textContent = count;
})

resetBtn.addEventListener("click", function(){
    count = 0;
    displayNum.textContent = count;
})

increaseBtn.addEventListener("click", function(){
    count++;
    displayNum.textContent = count;
})
