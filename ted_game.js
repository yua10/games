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