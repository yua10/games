const prompt = require('prompt-sync')();
var clc = require("cli-color");

const settings = ["cave", "desert"];

const spawn = prompt("Choose your adventure setting (cave/desert/forrest/castle): ").toLowerCase();

if (spawn === "cave"){
        caveRoute();    
    }
else if(spawn === "desert"){
        desertRoute()
    }
else if(spawn === "castle"){
        castleRoute()
    }
else if(spawn === "forrest"){
        forrestRoute()
    }




function caveRoute(){
    let response;
    while (true) {
        response = prompt("Welcome to Cave. You will see 2 paths: left/right");
        if (response === "left" || response === "right") break;
        console.log("Please enter a valid option: 'left' or 'right'");
    }

    if (response === "left") {
        console.log("You find a sleeping dragon.");
        let response2;
        while (true) {
            response2 = prompt("Choose whether to wake it: Yes or No?");
            if (response2.toLowerCase() === "yes" || response2.toLowerCase() === "no") break;
            console.log("Enter 'Yes' or 'No'");
        }

        if (response2.toLowerCase() === "yes") {
            console.log("You have just been eaten by the dragon, please start again! x.x");
            return;

        } else {
            let response3;
            while (true) {
                response3 = prompt("Would you like to sneak past slowly or run past quickly?");
                if (response3.includes("sneak") || response3.includes("1") || response3.includes("run") || response3.includes("2")) break;
                console.log("Please choose to sneak past slowly or run past quickly");
            }
            
            if (response3.includes("sneak") || response3.includes("1")) {
                console.log("You didn't wake the dragon :) Well done!!");
                let response4;
                while (true) {
                    response4 = prompt("But while escaping you slipped and fell down a pit. How will you get out?: You can dig a tunnel or call for help");
                    if (response4.includes("dig") || response4.includes("1") || response4.includes("call") || response4.includes("2")) break;
                    console.log("Choose 'dig' or 'call'");
                }

                if (response4.includes("dig") || response4.includes("1")) {
                    console.log("You have just been buried by dirt and died while starving. That's unfortunate, start again! x.x");
                } else if (response4.includes("call") || response4.includes("2")) {
                    const response5 = prompt("You have just been saved by Bob. Please express your gratitude");
                    if (response5.length > 25) {
                        console.log(`Bob says "It's okay, I have some food if you want to share"`);
                        let response6;
                        while (true) {
                            response6 = prompt("Do you accept the food? Yes or No");
                            if (response6 === "Yes" || response6 === "No") break;
                            console.log("Enter 'Yes' or 'No'");
                        }

                        if (response6 === "Yes") {
                            console.log("Bob thinks you're very kind and deems you worthy. He leads you out of the cave. You have finished your quest!");
                        } else {
                            console.log("Bob thinks you're very unkind and deems you unworthy. He traps you in the cave forever.");
                        }
                    } else {
                        console.log("Bob says 'That's not very grateful' and robs you... so you starve to death.");
                    }
                }

            } else if (response3.includes("run") || response3.includes("2")) {
                console.log("You have just been eaten by the dragon, please start again! x.x");
            }
        }

    } else if (response === "right") {
        console.log("You find treasure!");
        let response1;
        while (true) {
            response1 = prompt("Do you take the treasure? Yes or No");
            if (response1 === "Yes" || response1 === "No") break;
            console.log("Enter 'Yes' or 'No'");
        }

        if (response1 === "Yes") {
            console.log("You have touched cursed treasure and it has transported you to the desert");
            desertRoute(); 
        } else {
            console.log("You leave the treasure and quietly exit the cave");
        }
    }
}






// const desertScenarios = [
//     // Introduction
//     {
//         name: 'intro',
//         message: 'You wake up in a desert. You see a tower to the left and an oasis to the right. WHich way do you go?',
//         choices: [
//             {name: 'Go to tower', nextScenario: 'goTower'},
//             {name: 'Go to oasis', nextScenario: 'wanderIntoDesert'}
//         ]
//     },

//     {
//         name: 'goTower',
//         message: 'You find a sarcophagus inside the tower, do you open it?',
//         choices: [
//             {name: 'Open it', nextScenario: 'openSarc'},
//             {name: 'Do not open it', nextScenario: 'death'}
//         ]
//     },

//     {
//         name: 'ending',
//         message: 'Congratulations! You have completed the adventure.',
//         choices: []
//     },
// ]



// const startCastle = async () => {
//     // Start with the 'intro' scenario
//     let currentScenario = castleScenarios.find(scenario => scenario.name === 'intro');

    // Continue looping through scenarios as long as there's a current scenario
    // while (currentScenario) {
        if(!currentScenario.choices || currentScenario.choices.length === 0 ){
            console.log(currentScenario.message);
            break
        }
        
        // Present the current scenario to the player and get their choice
        const playerChoice = await presentScenario(currentScenario);

        // Find the next scenario based on the player's choice and update the current scenario
        currentScenario = castleScenarios.find(scenario => scenario.name === currentScenario.choices.find(choice => choice.name === playerChoice).nextScenario);
//     }

//     // Print a thank-you message when the game ends
//     console.log('Thanks for playing! Goodbye.');
// };


// // Start the game by calling the startGame function
// const startGame = async () => {
//     const answer = await inquirer.prompt([
//         {
//             type: 'list',
//             name: 'startPath',
//             message: 'Where do you want to begin your adventure?',
//             choices: ['Desert', 'Forest']
//         }
//     ]);

//     if (answer.startPath === 'Desert') {
//         await startDesert();
//     } else {
//         await startCastle();
//     }
// };

//start and choose setting
// startGame();

function caveRoute() {
    const response = prompt("You wake up in a cave. You see 2 paths before you, do you choose to go left (1) or right (2)? ")


    if (response.includes("left") || response.includes("1")) {
        console.log("You find a sleeping dragon");
        while(true) {
        let response2 = prompt("Choose whether to wake it up: yes (1) or no (2) ")
        if (response2.includes("yes") || response2.includes("1")) {
            console.log("You wake up the dragon and it eats you. START AGAIN!");
            return
        } else if (response2.includes("no") || response2.includes("2")) {
            while(true) {
            let response3 = prompt("You do not wake the dragon. You need to pass the dragon. Do you sneak past slowly (1) or run past quickly (2)? ")
            if (response3.includes("run") || response3.includes("2")) {
                console.log("Your loud footsteps woke the dragon and you have been eaten. START AGAIN!");
                return;
            } else if (response3.includes("sneak") || response3.includes("1")) {
                console.log("You did not wake the dragon");
                while(true) {
                let response4 = prompt("Whilst escaping, you slip and fall down a pit. How will you get out? Dig your way out (1) or call for help(2)? ")
                if (response4.includes("dig") || response4.includes("1")) {
                console.log("You try to dig your way out and are buried by dirt and die. START AGAIN!");
                return;
                } else if (response4.includes("help") || response4.includes("2")) { 
                    let response5 = prompt("You have just been saved by Bob. Please express your gratitude: ")
                    if (response5.length >= 25) {
                        console.log(`Bob says "It's okay, I have some food if you want if you want to share." `)
                        while(true){
                        const response6 = prompt("Do you accept? Yes (1) or No (2)")
                        if (response6.includes("yes") || response6.includes("1")) {
                            console.log(`Bob thinks you are very kind and deems you worthy. You share a nice meal and then he leads you out of the cave. You have escaped the cave!`);
                            return;
                        } else if (response6.includes("no") || response6.includes("2")) {
                            console.log(`Bob thinks you are very unfriendly and deems you unworthy. He knocks you out and traps you in the cave forever. START AGAIN!`);
                            return;
                        } else {
                            console.log("enter valid input");
                        }}
                    
                    } else if (response5.length < 25) {
                        console.log(`Bob says "That's not very grateful" and robs you and you starve to death in the cave. START AGAIN!`)
                        return
                    } else {
                        console.log("enter valid input");
                    }     
                } else {
                    console.log("enter valid input");
                }}
            } else {
                console.log("enter valid input");
            }}
        } else {
            console.log("enter valid input");
        }
        }
    } else if (response === "right") {
        console.log("You find treasure");
        const response2 = prompt("Do you take the treasure? Yes or No?")
        if (response2 === "yes") {
            console.log("You feel a surge of energy flow through you. Suddenly everything goes dark.");
            desertRoute()
        }
    } else {
        console.log("You stand still and here eerie wispers")
        caveRoute()
    }
}