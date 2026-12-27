 const Questions = [
  {question : "Who plays Lance?",
    correct_answer: "John Francis Daley",
    incorrect_answers: ["John Miller", "Henry Finnigan", "John Mayer"],
    image: "LANCE_2.jpeg"
},
{question : "When is his first appearance?",
    correct_answer: "season 3",
    incorrect_answers: ["season 1", "season 7", "season 2"],
    image: "LANCE_3.jpeg"
},
{question : "Did Lance know he had become a father?",
    correct_answer: "no",
    incorrect_answers: ["yes, Daisy told him", "yes, Booth told him"],
    image: "LANCE_4.webp",
},
{question : "Who does Lance look up to the most?",
    correct_answer: "Booth",
    incorrect_answers: ["Brennan", "Daisy", "his mom"],
    image: "LANCE5.jpeg"
},
{question : "What does Booth call Sweets' ability to predict behavior?",
    correct_answer: "jedi mind tricks",
    incorrect_answers: ["psychoanalysis", "madness", "charm'"],
    image: "LANCE_6.jpeg"
},
{question : "Which Bones spin-off has a guest appearance by him?",
    correct_answer: "The finder",
    incorrect_answers: ["sorrow", "The willow tree", "magician"],
    image: "LANCE_7.jpeg"
},


]
const ques = document.getElementById("ques");
const sidePic = document.getElementById("side-pic");

let currQuestion = 0;
let score = 0;
loadQues();
function loadQues (){
    const opt = document.getElementById("opt");
     const current = Questions[currQuestion];
      ques.innerText = current.question;
     sidePic.removeAttribute("src");
      document.getElementById("side-pic").src = current.image;

       opt.innerHTML = "";
       [current.correct_answer]
        .concat(current.incorrect_answers)
       .sort(() => Math.random() - 0.5)
.forEach((option) => {
    const choice = document.createElement("input");
    const label = document.createElement("label");
    choice.type = "radio";
    choice.name = "answer";
     choice.value = option;
     label.append(choice, option);
     opt.append(label);
});
}
function checkAns() { const selected = document.querySelector('input[name="answer"]:checked');
    if (!selected) return;
     if (selected.value === Questions[currQuestion].correct_answer) score++;
     if (currQuestion < Questions.length - 1) {
        currQuestion++;
        loadQues();}
        else {
    loadScore();
    document.getElementById("btn").disabled = true;
  }
}
function loadScore() {
    const totalScore = document.getElementById("score");
    totalScore.textContent = `You scored ${score} out of ${Questions.length}`;
    totalScore.innerHTML += "<h3>All Answers</h3>";
    Questions.forEach((el, index) => {
        totalScore.innerHTML += `<p>${index + 1}. ${el.correct_answer}</p>`;
    });
}
