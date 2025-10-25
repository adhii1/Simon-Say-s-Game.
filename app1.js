let gameseq=[];
let userseq=[];

let btns=["pink","blue","purple","red"];

let start=false;
let level=0;

let h2=document.querySelector("h2");
document.addEventListener("keypress",function(){
    if(start==false){
        start=true;
        console.log("game started")
    }
    levelup();
});

function gameflash(btn){
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    },250);

}
function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    },250);

}

function levelup(){
    userseq=[];
    level++;
    h2.innerText=`level ${level}`;
    let rani=Math.floor(Math.random()*3);
    let ranc=btns[rani];
    // console.log(rani);
    // console.log(ranc);

    let randbtn=document.querySelector(`.${ranc}`);
    gameseq.push(ranc);
    console.log(gameseq);
    // console.log(randbtn);
    gameflash(randbtn);
}
function checkans(idx){
    // console.log("the current level ",level);
    
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000)
        }
        console.log("same seq");
    }else{
        h2.innerHTML=`Game over ! Your score was <b>${level}</b>
        <br>press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset ();

    }
}
function btnpress(){
   
    let btn=this;
    userflash(btn);
    usercolor=btn.getAttribute("id");
    userseq.push(usercolor);
    checkans(userseq.length-1);
}
let allbtns=document.querySelectorAll(".btn1");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}