let gameSqe=[];
let userSeq=[];
let rand=["red","green","yellow","blue"];

let started=false;
let level=0;
let h3=document.querySelector("h3");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started=true;
    }
    levelUP();
})

function btnFlash(btn){
    btn.classList.add("color");
    setTimeout(function(){
        btn.classList.remove("color");
    },300);
}

function levelUP(){
    userSeq=[];
    level++;
  h3.innerText=`level ${level}`;
  let randIdx=Math.floor(Math.random()*3);
  let randColor=rand[randIdx];
  gameSqe.push(randColor)

  let randbtn=document.querySelector(`.${randColor}`);
  btnFlash(randbtn);
}

function checkBtn(idx){
    if(userSeq[idx]===gameSqe[idx]){
         if(userSeq.length==gameSqe.length){
            setTimeout(levelUP,500);
         }
    }
    else{
        h3.innerHTML=`Game Over!  your score was<b> ${level}</b> <br>press any key to start again`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor="white";
        },150)
        reset();
    }
}

function btnSelect(){
    let btn=this;
    btnFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkBtn(userSeq.length-1);
}


let bts=document.querySelectorAll(".bts")
for(btns of bts){
    btns.addEventListener("click",btnSelect);
}

function reset(){
    started=false;
    userSeq=[];
    gameSqe=[];
    level=0;
}