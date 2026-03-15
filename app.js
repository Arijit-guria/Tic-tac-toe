let boxes=document.querySelectorAll(".box");
let resetbtn=document.querySelector(".reset-btn");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let turnO=true;//playerX,playerO
const winpatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [3,4,5],
    [6,7,8],
    [2,5,8],
    [2,4,6],
];
const resetgame=()=>{
    turnO=true;
    enablebox();
    msgcontainer.classList.add("msg-container");
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            //playerO
            box.innerText="O";
            box.style.color="blue"; 
            turnO=false;
        }
        else{
            box.innerText="X";
            box.style.color="red";
            turnO=true;
        }
        box.disabled=true;
        checkwinner();
    });
});

const checkwinner=()=>{
    let winnerFound=false;
    for(let pattern of winpatterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val===pos2val && pos2val===pos3val){
                winnerFound=true;
                console.log("winner",pos1val);
                showwinner(pos1val);
                return;
            }
        }
    }
     let filledBoxes = 0;
    boxes.forEach((box) => {
        if (box.innerText !== "") {
            filledBoxes++;
        }
    });

    // If all 9 boxes are filled and no winner
    if (!winnerFound && filledBoxes === 9) {
        msg.innerText = "It's a Draw!";
        msgcontainer.classList.remove("msg-container");
        disableboxes();
        setTimeout(resetgame, 2000);
    }
        
};
const showwinner=(winner)=>{
    msg.innerText=`congratulation,winner is ${winner}`;
    msgcontainer.classList.remove("msg-container");
    disableboxes();

}
const disableboxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enablebox=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
newgamebtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);