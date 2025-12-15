const quiz = [
    {
        question: "What is the most used programming language in 2021?",
        ans1text: "Java",
        ans2text: "C",
        ans3text: "Python",
        ans4text: "JavaScript",
        answer: "JavaScript",
    },
    {
        question: "Who is the President of US?",
        ans1text: "Joe Biden",
        ans2text: "Donald Trump",
        ans3text: "Barack Obama",
        ans4text: "George Bush",
        answer: "Joe Biden",
    }, {
        question: "What does HTML stand for?",
        ans1text: "Hypertext Markup Language",
        ans2text: "Cascading Style Sheet",
        ans3text: "Jason Object Notation",
        ans4text: "Helicopters Terminals Motorboats Lamborginis",
        answer: "Hypertext Markup Language",
    },
    {
        question: "What year was JavaScript launched?",
        ans1text: "1996",
        ans2text: "1995",
        ans3text: "1994",
        ans4text: "none of the above",
        answer: "1995",

    },
    {
        question: "What does CSS stand for?",
        ans1text: "Cascading style sheets",
        ans2text: "creative style sheets",
        ans3text: "colorful style sheets",
        ans4text: "computer style sheets",
        answer: "Cascading style sheets",

    },
    {
        question: "How do you insert a comment in a CSS file?",
        ans1text: "//this is a comment//",
        ans2text: "/*this is a comment*/",
        ans3text: "//this is a comment",
        ans4text: "'this is a comment",
        answer: "/*this is a comment*/",

    }
]
const question = document.getElementById('quiz-question')

const option_a = document.getElementById('text-option-a')
const option_b = document.getElementById('text-option-b')
const option_c = document.getElementById('text-option-c')
const option_d = document.getElementById('text-option-d')
const answerElement = document.querySelectorAll('.answer');
console.log(option_a);
console.log(option_a.textContent);

const submit = document.getElementById('submit')
const restartBtn = document.getElementById('restart')


let currentquestion = 0
let score = 0
console.log(quiz[currentquestion].question);
console.log(quiz[currentquestion].ans1text);
console.log(quiz[currentquestion].ans2text);
console.log(quiz[currentquestion].ans3text);
console.log(quiz[currentquestion].ans4text);

question.textContent = quiz[currentquestion].question;
option_a.textContent = quiz[currentquestion].ans1text;
option_b.textContent = quiz[currentquestion].ans2text;
option_c.textContent = quiz[currentquestion].ans3text;
option_d.textContent = quiz[currentquestion].ans4text;




submit.addEventListener('click', () => {
    const checkedAns = document.querySelector('input[type="radio"]:checked')
    console.log(checkedAns);
    //   console.log(checkedAns.nextElementSibling.textContent);
    if (checkedAns === null) {
        alert('please select an answer')
    } else {
        if (checkedAns.nextElementSibling.textContent === quiz[currentquestion].answer) {
            score++;
        }
        checkedAns.checked = false
        currentquestion++;
        if (currentquestion < quiz.length) {

            question.textContent = quiz[currentquestion].question;
            option_a.textContent = quiz[currentquestion].ans1text;
            option_b.textContent = quiz[currentquestion].ans2text;
            option_c.textContent = quiz[currentquestion].ans3text;
            option_d.textContent = quiz[currentquestion].ans4text;
            checkedAns.checked = false;
        } else {
            question.textContent = `Your score is ${score} out of ${quiz.length}`

            document.querySelector('ul').style.display = 'none'
            submit.style.display = 'none'
            restartBtn.style.display = 'block'
        }
        restartBtn.addEventListener('click', () => {
            currentquestion = 0
            score = 0

            document.querySelector('ul').style.display = 'block'
            submit.style.display = 'block'
            restartBtn.style.display = 'none'

            question.textContent = quiz[currentquestion].question
            option_a.textContent = quiz[currentquestion].ans1text
            option_b.textContent = quiz[currentquestion].ans2text
            option_c.textContent = quiz[currentquestion].ans3text
            option_d.textContent = quiz[currentquestion].ans4text
        })

    }

})









