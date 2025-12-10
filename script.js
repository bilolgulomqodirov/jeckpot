let sum = +prompt("Summa kiriting");
let lotsum = document.querySelector(".title");
lotsum.textContent = sum;

function spinSlot() {

   
    if (sum < 50) {
        let again = confirm("Pul tugadi. Yana o'ynaysizmi?");

        if (again) {
            sum = +prompt("Yangi summa kiriting:");
            lotsum.textContent = sum;
        } else {
            alert("O'yin tugadi");
            return; 
        }
    }

    
    sum -= 50;
    lotsum.textContent = sum;

    
    let slot = ['🍒', '🔔', '7️⃣'];
    let random1 = slot[Math.floor(Math.random() * slot.length)];
    let random2 = slot[Math.floor(Math.random() * slot.length)];
    let random3 = slot[Math.floor(Math.random() * slot.length)];

    let icons = document.querySelectorAll(".icon");
    icons[0].textContent = random1;
    icons[1].textContent = random2;
    icons[2].textContent = random3;

    if (random1 === random2 && random1 === random3) {
        console.log("You win!");

        sum = sum * 2; 
        lotsum.textContent = sum;

        let win = document.querySelector(".win");
        win.style.display = "block";
    } else {
        console.log("You lose");
    }
}
















