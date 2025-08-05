const inputBox=document.querySelector('input');
const submitBtn=document.querySelector('#submitBtn');
const resetBtn=document.querySelector('#resetBtn');
const message=document.querySelector("#message");
const score=document.getElementById("score");
const trails=document.createElement("span");
let randomNum=Math.floor((Math.random())*(100));
let count=0;

submitBtn.addEventListener('click',()=>{
    showResult();
});
inputBox.addEventListener('keydown',(e)=>{
    if(e.key==="Enter"){
        showResult();
    }
    // console.log(e);
});
inputBox.addEventListener('focus',()=>{
    message.innerHTML="";
});

resetBtn.addEventListener('click',()=>{
    window.location.reload();
});

function showResult(){
    const newTrails=trails.cloneNode();
    count+=1;
    let userNum=+inputBox.value;
    newTrails.innerText=inputBox.value;
    score.append(newTrails);
    if(userNum>randomNum){
        message.innerHTML= `Not Correct! Input  again smaller than ${inputBox.value}. `;
    }else if(userNum<randomNum){
        message.innerHTML= `Not Correct! Input  again bigger than ${inputBox.value}. `
    }else{
        message.innerHTML="yah,You guessed correct number.";
        if(count===1){
            score.innerText=`Great man,you guessed it right in  the first try.`
        } else if(count===2){
            score.innerText=`Great man,you guessed it right in  the second try.`
        }else{
            score.innerText=`"Finally got it right in the ${count} try!`
        }
    }
  
}


