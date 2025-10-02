var input = document.getElementById("one");
var guess = document.getElementById("two");
var para = document.getElementById("three");
var para1 = document.getElementById("score");
var restart = document.getElementById("restart");
let score = 10;
var b = Math.floor(Math.random()*10)+1;
restart.style.display = "none";
function Guess() {
    var inputval = Number(input.value);
      if(b==inputval) {
        alert("You Won");
        para.textContent="You are Right";
      }
      else {
        score = score-1;
        para.textContent="You are Wrong";
        para1.textContent="Your Score : "+score;
      }
      if(score==0) {
        guess.style.display="none";
        para.textContent = "Game Over! Your Score is 0.";
        restart.style.display = "inline";
      }
    };
      function Restart() {
        score = 10;
        b = Math.floor(Math.random()*10)+1;
        input.value="";
        guess.style.display = "inline";
        restart.style.display = "none";
        para.textContent = "You are Right/Wrong"; 
        para1.textContent = "Your Score : 10";
      }