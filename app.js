const cells=document.querySelectorAll(".cell");
const restart=document.getElementById("restart");
const score=document.getElementById("score");
const s1=document.getElementById("s1");
const s2=document.getElementById("s2");
const s3=document.getElementById("s3");
const s4=document.getElementById("s4");
const s5=document.getElementById("s5");
const s6=document.getElementById("s6");
const s7=document.getElementById("s7");
const s8=document.getElementById("s8");
const winline=document.getElementById("winline");

const winConditions=[[0,1,2,90],[3,4,5,91],[6,7,8,92],[0,3,6,93],[1,4,7,94],[2,5,8,95],[0,4,8,96],[2,4,6,97]];

let check=["","","","","","","","",""];
let player="X";
let gamewin=false;
let game=true;
let swap=0;

initial();

function initial(){
    cells.forEach(cell=>cell.addEventListener("click",select));
    restart.addEventListener("click",reset);
    score.textContent=`' ${player} ' will move now`;
}
function select(){
    const currentIndex=this.getAttribute("cellindex");
    if(check[currentIndex]!="" || game==false){
        return;
    }
    update(this,currentIndex);
    winner();
}
function update(cell,index){
    check[index]=player;
    cell.textContent=player;
}
function currentPlayer(){
    player=player=="X"? "O":"X";
    score.textContent=`' ${player} ' will move now`;
}
function winner(){
    for(let i=0;i<winConditions.length;i++){
        let cell1=check[winConditions[i][0]];
        let cell2=check[winConditions[i][1]];
        let cell3=check[winConditions[i][2]];
        let cell4=winConditions[i][3];
        if(cell1=="" || cell2=="" || cell3==""){
            continue;
        }
        if(cell1==cell2 && cell2==cell3){
            gamewin=true;
            winline.style.zIndex="2";
            switch(cell4){
                case 90: s1.style.opacity="1";
                break;
                case 91: s2.style.opacity="1";
                break;
                case 92: s3.style.opacity="1";
                break;
                case 93: s4.style.opacity="1";
                break;
                case 94: s5.style.opacity="1";
                break;
                case 95: s6.style.opacity="1";
                break;
                case 96: s7.style.opacity="1";
                break;
                case 97: s8.style.opacity="1";
                break;
            }
            break;
        }
    }
    if(gamewin){
        score.textContent=`' ${player} ' won this game`;
        game=false;
        
    }
    else if(!check.includes("")){
        score.textContent=`This game is draw`;
        game=false;
    }
    else{
        currentPlayer();
    }
}
function reset(){
        winline.style.zIndex="-2";
        s1.style.opacity="0";
        s2.style.opacity="0";
        s3.style.opacity="0";
        s4.style.opacity="0";
        s5.style.opacity="0";
        s6.style.opacity="0";
        s7.style.opacity="0";
        s8.style.opacity="0";
        if(swap==0){
            player="O";
            swap=1;
        }else if(swap==1){
            player="X";
            swap=0;
        }
        check=["","","","","","","","",""];
        cells.forEach(cell=>cell.innerHTML="");
        game=true;
        gamewin=false;
        score.textContent=`' ${player} ' will move now`;
}
