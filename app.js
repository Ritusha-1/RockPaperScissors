let userscore =0;
let computerscore =0;

const choices= document.querySelectorAll(".choice");
const message= document.querySelector("#message");

const usercounter= document.querySelector("#user_score");
const computercounter= document.querySelector("#computer_score");

const compgen = () => {
    const options=["rock","paper","scissors"];
    const randomVal= Math.floor(Math.random()*3);
    return options[randomVal];
};

const draw = () => {
    console.log("Draw Match");
    message.innerText = "Draw match! Play again";
     message.style.backgroundColor = "blue";
};

const Winner = (uwin, uchoiceID, cchoiceID) => {
    if(uwin)
    {
        userscore++;
        usercounter.innerText=userscore;
        console.log("Winner!");
         message.innerText = `Winner! Your ${uchoiceID} beats opponent's ${cchoiceID}`;
         message.style.backgroundColor = "green";
    }
    else
    {
        computerscore++;
        computercounter.innerText=computerscore;
        console.log("Loser!");
         message.innerText = `Loser! Opponent's ${cchoiceID} beats your ${uchoiceID}`;
          message.style.backgroundColor = "red";
    }

};

const playGame = (uchoiceID) => {
console.log("user's choice=", uchoiceID);
const cchoiceID=compgen();
console.log("computer's choice=", cchoiceID);

if(uchoiceID==cchoiceID)
    { draw();
    }
    else{
        let uwin = true;
        if (uchoiceID == "rock") {
            uwin = cchoiceID === "paper" ? false : true;
        }
         else if (uchoiceID == "paper") {
            uwin = cchoiceID === "scissors" ? false : true;
        }
         else {
            uwin = cchoiceID === "rock" ? false : true;
        }
        Winner(uwin, uchoiceID, cchoiceID);
    }
};



choices.forEach((choice) => {
    choice.addEventListener("click", () => {
    const uchoiceID= choice.getAttribute("id");
    playGame(uchoiceID);
    });
});

