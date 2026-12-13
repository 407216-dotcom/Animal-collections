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