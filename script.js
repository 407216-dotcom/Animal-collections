const animalFacts = [

    {
        image: "assets/flamingo.jpg",
        title: "Flamingo",
        fact: "Flamoingos are born grey. Their pink colour comes from pigmentsin their food"
    },


    {
        image: "s",
        title: "Elephants",
        fact: "Elephants can recognise themselves in mirrors"

    },


    {
        image: "s",
        title: "Dolphins",
        fact:  "Dolphins use unique whistles to identify one another"
    },



    {
        image: "assets/crocodile.jpg",
        title: "Crocodiles",
        fact: "Crocodiles cannot stick their tongues out because it is attached to the bottom of their mouths"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Wombats",
        fact: "They produce cube shaped poop"
    },



    {
        image: "assets/flamingo.jpg",
        title: "Wood Frogs",
        fact: "They can survive veing partially frozen during witers"
    },




    {
        image: "assets/flamingo.jpg",
        title: "Hummingbirds",
        fact: "They can fly backwards"
    },



    {
        image: "assets/flamingo.jpg",
        title: "Sloth",
        fact: "Sloths can hold their breath nderwater for up to 40 minutes"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Goats",
        fact: "Goats have rectangular pupils that give them a wide field of vision"
    },



    {
        image: "assets/flamingo.jpg",
        title: "Zebra",
        fact: "Every zebra has a unique stripe pattern like a fingerprint"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Immortal Jellyfish",
        fact: "It can reverse its life cycle and become young again"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Tardigrade",
        fact: "It can survive exposure to outer space"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Greenland Shark",
        fact: "They can live for OVER 400 years"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Vampire Squid",
        fact: "Can turn its cape like arm inside out"
    },


    {
        image: "assets/flamingo.jpg",
        title: "Blue Dragon",
        fact: "Eats venomous creatures ad uses their stinging cells for defence"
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
        factImage.alt = animalfacts[currentFact].title;

        factTitle.textContent = animalFacts[currentFact].title;

        factText.textContent = animalFacts[currentFact].fact;
    });
}