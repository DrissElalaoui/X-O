var nextColor = 'red'
let clickBtns = [];
let resultats = [];
let toucher = 0
let xSucces = 0
let oSucces = 0
let index  = 0
let newGame  = 0
document.getElementById('icran').innerHTML = `<p><i class="fa-solid fa-xmark"></i></p>`
function soundSucces(parametre) {
    let audioJoue = false;
    if (!audioJoue) {
    const audio = document.getElementById(parametre);
    audio.currentTime = 0;
    audio.play().catch(e => console.log("Erreur audio :", e));
    audioJoue = true;
    }
}
for (let i = 1; i <= 9; i++) {
  clickBtns[i] = 0;
}

for (let i = 1; i <= 9; i++) {
  resultats[i] = i + 10;
}

function disabledTrue() {
     for(var i = 1; i <= 9; i++) {
        document.getElementById("cart-" + i).disabled = true;
        document.getElementById("cart-" + i).style.backgroundColor = '#b69e8f';
     }
}

function ajouter(parametre) {
    if(nextColor == 'red' && clickBtns[parametre] == 0) {
        if(index == 0) {
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-solid fa-xmark"></i></p>`
            index = 1
        }
        else {
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-regular fa-circle"></i></p>`
            index = 0
        }
        document.getElementById('cart-' + parametre).style.color =  `#640D5F`
        nextColor = 'green'
        clickBtns[parametre] = 1
        resultats[parametre] = 1
        toucher++
        if(index == 0) {
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-regular fa-circle"></i></p>`
            index = 0
        }
        else {
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-solid fa-xmark"></i></p>`
            index = 1
        }
    }
    if(nextColor == 'green' && clickBtns[parametre] == 0){
        if(index == 0) {
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-solid fa-xmark"></i></p>`
            index = 1
        }
        else {
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-regular fa-circle"></i></p>`
            index = 0
        }
        document.getElementById('cart-' + parametre).style.color =  `#EB5B00`
        nextColor = 'red'
        clickBtns[parametre] = 1
        resultats[parametre] = 0
        toucher++
        
        if(index == 0) {
            document.getElementById('cart-'+ parametre).innerHTML =  `<p><i class="fa-regular fa-circle"></i></p>`
            index = 0
        }
        else { 
            document.getElementById('cart-' + parametre).innerHTML =  `<p><i class="fa-solid fa-xmark"></i></p>`
            index = 1
        }
    }
    verifierComparaison() 
}


document.getElementById('cart-1').addEventListener("click",function() {
    ajouter(1)
})
document.getElementById('cart-2').addEventListener("click",function() {
    ajouter(2)
})
document.getElementById('cart-3').addEventListener("click",function() {
    ajouter(3)
})
document.getElementById('cart-4').addEventListener("click",function() {
    ajouter(4)
})
document.getElementById('cart-5').addEventListener("click",function() {
    ajouter(5)
})
document.getElementById('cart-6').addEventListener("click",function() {
    ajouter(6)
})
document.getElementById('cart-7').addEventListener("click",function() {
    ajouter(7)
})
document.getElementById('cart-8').addEventListener("click",function() {
    ajouter(8)
})
document.getElementById('cart-9').addEventListener("click",function() {
    ajouter(9) 
})


  function verifierComparaison() {
    
   // changer l'ecran a chaque moment

    if (index == 0) {
        document.getElementById('icran').innerHTML = `<p><i class="fa-solid fa-xmark"></i></p>`
    }
    else {
        document.getElementById('icran').innerHTML = `<p><i class="fa-regular fa-circle"></i></p>`
    }
    
    // tester est que tous les touches remplir

    if (toucher == 9) {
        document.getElementById('icran').innerHTML = "Game Over"
        disabledTrue()
    }
    let aa = resultats[1] == resultats[2] && resultats[1] == resultats[3]
    let bb = resultats[4] == resultats[5] && resultats[4] == resultats[6] 
    let cc = resultats[7] == resultats[8] && resultats[7] == resultats[9]
    let dd = resultats[1] == resultats[4] && resultats[1] == resultats[7] 
    let ee = resultats[2] == resultats[5] && resultats[2] == resultats[8]
    let ff = resultats[3] == resultats[6] && resultats[3] == resultats[9] 
    let gg = resultats[1] == resultats[5] && resultats[1] == resultats[9] 
    let hh = resultats[3] == resultats[5] && resultats[3] == resultats[7]
      if (aa || bb ||  cc || dd ||  ee || ff || gg || hh ){
            disabledTrue()
            if (index == 1) {
                xSucces++
                soundSucces("succ")
                document.getElementById('x-sucsses').innerHTML = `<p>${xSucces}</p>`
                document.getElementById('icran').innerHTML = `<p><i class="fa-solid fa-xmark"></i>WIN</p>`
            }
            else {
                oSucces++
                soundSucces("succ")
                document.getElementById('o-sucsses').innerHTML = `<p>${oSucces}</p>`
                document.getElementById('icran').innerHTML = `<p><i class="fa-regular fa-circle"></i>WIN</p>`
                
            }
        }

        if (aa) {
         for(var i= 1;i<=3;i++) {
            document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
            document.getElementById('cart-' + i ).style.color = 'green'
         } 
        }
        if (bb) {
            for(var i= 4;i<=6;i++) {
            document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
            document.getElementById('cart-' + i ).style.color = 'green'
         } 
        }
        if (cc) {
             for(var i = 7; i <= 9; i++) {
            document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
            document.getElementById('cart-' + i ).style.color = 'green'
         } 

        }
        if (dd) {
            for(var i = 1; i <= 7; i += 3) {
                document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
                document.getElementById('cart-' + i ).style.color = 'green'
            } 
        }

        if (ee) {
            for(var i = 2; i <= 8; i += 3) {
                document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
                document.getElementById('cart-' + i ).style.color = 'green'
            } 
        }

        if (ff) {
            for(var i = 3; i <= 9; i += 3) {
                document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
                document.getElementById('cart-' + i ).style.color = 'green'
            }
        }

        if (gg) {
            for(var i = 1; i <= 9; i += 4) {
                document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
                document.getElementById('cart-' + i ).style.color = 'green'
            }
        }

        if (hh) {
            for(var i = 3; i <= 7; i += 2) {
                document.getElementById('cart-' + i ).style.backgroundColor = '#A8CD89'
                document.getElementById('cart-' + i ).style.color = 'green'
            }
        }

      }
//   }

    // click a New Game
document.getElementById('new-game').addEventListener("click",function() {

    nextColor = 'red'
    toucher = 0

    for(var i = 1; i <= 9; i++) {
        document.getElementById("cart-" + i).disabled = false;
        document.getElementById('cart-' + i).innerHTML = `<p></p>`
        document.getElementById('cart-' + i).style.backgroundColor = '#fcdac5'
    }    
        
    for(let inc = 1; inc <= 9; inc++) {
        clickBtns[inc] = 0
    }

    for (let i = 1; i <= 9; i++) {
        resultats[i] = i + 10;
    }
    
    if (newGame == 0 && index == 0) {
    index = 1
    }

    if (newGame == 1 && index == 1) {
    index = 0
    }
    if (newGame == 1) {
    document.getElementById('icran').innerHTML = `<p><i class="fa-solid fa-xmark"></i></p>`
        newGame = 0

    }else {
    document.getElementById('icran').innerHTML = `<p><i class="fa-regular fa-circle"></i></p>`
        newGame = 1
    }
})

