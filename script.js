var answer1 = "";
var answer2 = "";
var answer3 = "";

var result = document.getElementById("result");

console.log("Quiz is working!");


// question 1 buttons

document.getElementById("q1a1").addEventListener("click", function() {
  answer1 = "adventurous";
  console.log("Question 1: Adventurous");
});

document.getElementById("q1a2").addEventListener("click", function() {
  answer1 = "successful";
  console.log("Question 1: Successful");
});


// question 2 buttons

document.getElementById("q2a1").addEventListener("click", function() {
  answer2 = "famous";
  console.log("Question 2: Famous");
});

document.getElementById("q2a2").addEventListener("click", function() {
  answer2 = "successful";
  console.log("Question 2: Successful");
});


// question 3 buttons

document.getElementById("q3a1").addEventListener("click", function() {
  answer3 = "adventurous";
  console.log("Question 3: Adventurous");
});

document.getElementById("q3a2").addEventListener("click", function() {
  answer3 = "successful";
  console.log("Question 3: Successful");
});


// change button colour when clicked

var buttons = document.querySelectorAll(".answer-choice button");

buttons.forEach(function(button) {

  button.addEventListener("click", function() {

    var otherButtons = button.parentElement.parentElement.querySelectorAll("button");

    otherButtons.forEach(function(other) {
      other.style.backgroundColor = "#d45d87";
    });

    button.style.backgroundColor = "#80516b";

  });

});


// show the result

function showResult() {

  console.log("Checking answers...");

  if (answer1 == "" || answer2 == "" || answer3 == "") {
    result.innerHTML = "Please answer all 3 questions first!";
    console.log("Not all questions have been answered!");
    return;
  }

  var adventurous = 0;
  var successful = 0;
  var famous = 0;


  // count the answers

  if (answer1 == "adventurous") {
    adventurous++;
  }

  if (answer1 == "successful") {
    successful++;
  }

  if (answer2 == "famous") {
    famous++;
  }

  if (answer2 == "successful") {
    successful++;
  }

  if (answer3 == "adventurous") {
    adventurous++;
  }

  if (answer3 == "successful") {
    successful++;
  }


  // show the personality type

  if (adventurous > successful && adventurous > famous) {
    result.innerHTML = "You are THE ADVENTURER! You love freedom, travelling and living life your way!";
  }

  else if (famous > adventurous && famous > successful) {
    result.innerHTML = "You are THE IT GIRL! You love attention, having fun and being unforgettable!";
  }

  else if (successful > adventurous && successful > famous) {
    result.innerHTML = "You are THE BOSS WOMAN! You are ambitious, successful and inspiring!";
  }

  else {
    result.innerHTML = "You are a MIX OF PERSONALITIES! You have a little bit of everything!";
  }

  console.log("Adventurous points: " + adventurous);
  console.log("Famous points: " + famous);
  console.log("Successful points: " + successful);
  console.log("Quiz finished!");

}


// reset the quiz

function resetQuiz() {

  answer1 = "";
  answer2 = "";
  answer3 = "";

  result.innerHTML = "Your result is...";

  buttons.forEach(function(button) {
    button.style.backgroundColor = "#d45d87";
  });

  console.log("Quiz has been reset!");

}
