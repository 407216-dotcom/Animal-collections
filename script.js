const animalFacts = [

    {
        image: "assets/flamingo.jpg",
        title: "Flamingo",
        fact: "Flamingos are born grey. Their pink colour comes from pigments in their food"
    },


    {
        image: "assets/Elephant.jpg",
        title: "Elephants",
        fact: "Elephants can recognise themselves in mirrors"

    },


    {
        image: "assets/Dolphin.jpg",
        title: "Dolphins",
        fact:  "Dolphins use unique whistles to identify one another"
    },



    {
        image: "assets/Crocodile.jpg",
        title: "Crocodiles",
        fact: "Crocodiles cannot stick their tongues out because it is attached to the bottom of their mouths"
    },


    {
        image: "assets/wombat.jpg",
        title: "Wombats",
        fact: "They produce cube shaped poop"
    },



    {
        image: "assets/wood frog.jpg",
        title: "Wood Frogs",
        fact: "They can survive being partially frozen during winters"
    },




    {
        image: "assets/hummingbird.jpg",
        title: "Hummingbirds",
        fact: "They can fly backwards"
    },



    {
        image: "assets/sloth.jpg",
        title: "Sloth",
        fact: "Sloths can hold their breath underwater for up to 40 minutes"
    },


    {
        image: "assets/goat.jpg",
        title: "Goats",
        fact: "Goats have rectangular pupils that give them a wide field of vision"
    },



    {
        image: "assets/zebra.jpg",
        title: "Zebra",
        fact: "Every zebra has a unique stripe pattern like a fingerprint"
    },


    {
        image: "assets/immortal jellyfish.jpg",
        title: "Immortal Jellyfish",
        fact: "It can reverse its life cycle and become young again"
    },


    {
        image: "assets/Tardigrade.jpg",
        title: "Tardigrade",
        fact: "It can survive exposure to outer space"
    },


    {
        image: "assets/Greeland shark.jpg",
        title: "Greenland Shark",
        fact: "They can live for OVER 400 years"
    },


    {
        image: "assets/vampire squid.jpg",
        title: "Vampire Squid",
        fact: "Can turn its cape like arm inside out"
    },


    {
        image: "assets/blue dragon.jpg",
        title: "Blue Dragon",
        fact: "Eats venomous creatures and uses their stinging cells for defence"
    }


];



let currentFact = 0;


const factImage = document.getElementById("factImage");
const factTitle = document.getElementById("factTitle");
const factText = document.getElementById("factText");
const nextFact = document.getElementById("nextFact");


if (nextFact) {

    nextFact.addEventListener("click", function () {

        currentFact++;

        if (currentFact >= animalFacts.length) {

            currentFact = 0;
        }


        factImage.src = animalFacts[currentFact].image;
        factImage.alt = animalFacts[currentFact].title;

        factTitle.textContent = animalFacts[currentFact].title;

        factText.textContent = animalFacts[currentFact].fact;
    });
}




const animalContainer = document.getElementById("animalContainer");
const alphabetIndex = document.getElementById("alphabetIndex");
const animalSearch = document.getElementById("animalSearch");


if (animalContainer && alphabetIndex) {

    const animalCards = [...animalContainer.querySelectorAll(".animal-card")];

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";


    let activeLetter = "";

    function filterAnimals() {

        const searchText = animalSearch ? animalSearch.value.toLowerCase().trim() : "";

        animalCards.forEach(card => {
            const animalName = card.querySelector("h3").textContent.trim().toLowerCase();

            const matchesSearch = animalName.includes(searchText);
            const matchesLetter = !activeLetter || animalName.startsWith(activeLetter.toLowerCase());

            card.style.display = matchesSearch && matchesLetter ? "" : "none";
        });
    }


    const allButton = document.createElement("button");
    allButton.textContent = "ALL";
    allButton.classList.add("active");

    alphabetIndex.appendChild(allButton);



    allButton.addEventListener("click", () => {

        activeLetter = "";
        alphabetIndex.querySelectorAll("button").forEach(button => {
            button.classList.remove("active");
        });

        allButton.classList.add("active");
        filterAnimals();
    });


    letters.split("").forEach(letter => {
        const button = document.createElement("button");
        button.textContent = letter;

        const hasMatchingAnimal = animalCards.some(card =>
            card.querySelector("h3").textContent.trim().toUpperCase().startsWith(letter)
        );

        if (!hasMatchingAnimal) button.disabled = true;

        button.addEventListener("click", () => {
            activeLetter = letter;

            alphabetIndex.querySelectorAll("button").forEach(button => {
                button.classList.remove("active");
            });

            button.classList.add("active");
            filterAnimals();
        });

        alphabetIndex.appendChild(button);
    });

    if (animalSearch) {
        animalSearch.addEventListener("input", filterAnimals);
    }

}


const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("animalTheme");


if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");

}


if (themeToggle) {

    themeToggle.textContent =

    document.body.classList.contains("dark-mode") ? "Light Mode" : "Dark Mode";


    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("dark-mode");

        const isDark = document.body.classList.contains("dark-mode");
        themeToggle.textContent = isDark ? "Light Mode" : "Dark Mode";

        localStorage.setItem("animalTheme", isDark ? "dark" : "light");
    });
}




const quizQuestions = [
     
    
    {
        question: "Animal that has cube-shaped poop",
        options: ["Elephant", "Wombat", "Panda", "Koala"],
        answer: "Wombat"
    },



    {
        question: "Animal that can fly backwards",
        options: ["Eagle", "Parrot", "Hummingbird", "Owl"],
        answer: "Hummingbird"
    },


    {
        question: "Animal that is known as the largest mammal",
        options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
        answer: "Blue Whale"
    },



    {

        question: "Animal that can survive being partially frozen",
        options: ["Wood Frog", "Crocodiles", "Tiger", "Dolphin"],
        answer: "Wood Frog"
    },



    {
        question: "Animal that has a unique stripe pattern",
        options: ["Tiger", "Zebra", "Leopard", "Cheetah"],
        answer: "Zebra"
    },



    {

        question: "Animal that can survive exposure to outer space",
        options: ["Sloth", "Tardigrades", "Wombat", "Penguin"],
        answer: "Tardigrades"
    },



    {
        question: "Animal that uses unique whistles to identify others",
        options: ["Dolphin", "Leopard", "Monkey", "Fox"],
        answer: "Dolphin"
    },



    {
        question: "Animal that can reverse its life cycle",
        options: ["Blue Dragon", "Vampire Squids", "Immortal Jellyfish", "Sea Turtle"],
        answer: "Immortal Jellyfish"
    },


    {
        question: "Animal that can live for over 400 years",
        options: ["Greenland Shark", "Great White Shark", "Hammerhead Shark", "Whale Shark"],
        answer: "Greenland Shark"

    },


    {

        question: "Animal that can sleep while standing up",
        options: ["Horse", "Rabbit", "Fox", "Penguin"],
        answer: "Horse"
    }
];



const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const questionNumber = document.getElementById("questionNumber");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");
const nextQuestionButton = document.getElementById("nextQuestion");
const quizResult = document.getElementById("quizResult");
const finalScore = document.getElementById("finalScore");
const resultTitle = document.getElementById("resultTitle");
const resultMessage = document.getElementById("resultMessage");
const quizBox = document.querySelector(".quiz-box");

let currentQuestion = 0;
let quizScore = 0;

function showQuestion() {


    const question = quizQuestions[currentQuestion];


    questionElement.textContent = question.question;

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${quizQuestions.length}`;

    scoreElement.textContent = `Score: ${quizScore}`;

    
    optionsElement.innerHTML = "";
    feedbackElement.textContent = "";


    nextQuestionButton.disabled = true;

    question.options.forEach(option => {

        const button = document.createElement("button");

        button.textContent = option;

        button.addEventListener("click", () => checkAnswer(button, option));

        optionsElement.appendChild(button);
    });
}




function checkAnswer(button, selectedAnswer) {

    const correctAnswer = quizQuestions[currentQuestion].answer;

    const optionButtons = optionsElement.querySelectorAll("button");


    optionButtons.forEach(option => {
        option.disabled = true;

        if (option.textContent === correctAnswer) {
            option.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {

        quizScore++;

        feedbackElement.textContent = "Correct PatPat";

    } else {

        button.classList.add("wrong");

        feedbackElement.textContent =

        `Oopsies no PatPat, the correct answer is ${correctAnswer}.`;

    }


    scoreElement.textContent = `Score: ${quizScore}`;

    nextQuestionButton.disabled = false;

    nextQuestionButton.textContent =

    currentQuestion === quizQuestions.length - 1
    ? "See Results" : "Next Question";
}



function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizQuestions.length) {
        showQuestion();
    } else {

        showResult();
    }
}


function showResult() {

    document.querySelector(".quiz-box").style.display = "none";
    quizResult.style.display = "block";

    finalScore.textContent = `You scored ${quizScore} out of ${quizQuestions.length}`;
    
    if (quizScore >= 8) {
        resultTitle.textContent = "WOWWW";
        resultMessage.textContent = "Ok fine u win the bet";

    }

    else if (quizScore >= 5) {

        resultTitle.textContent = "GOOG..";
        resultMessage = "Close to wining that bet";
        
    }

    else {

        resultTitle.textContent = "AHAHAHAHAHAH";
        resultMessage.textContent = "Leave that bet, noob";
    }
}



function restartQuiz() {
    currentQuestion = 0;
    quizScore = 0;

    document.querySelector(".quiz-box").style.display = "block";
    quizResult.style.display = "none";

    showQuestion();
}


if (questionElement && nextQuestionButton && optionsElement) {

    nextQuestionButton.addEventListener("click", nextQuestion);

    showQuestion();
}
