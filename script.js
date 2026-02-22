class Game {
    constructor(gameName, year, platform, isMultiplayer) {
        this.gameName = gameName;
        this.year = year;
        this.platform = platform;
        this.multiplayer = isMultiplayer;
    }
    play() {
        console.log(`You are playing ${this.gameName} on ${this.platform}! Enjoy!`);
    }
}

class Dota3 extends Game {
    #haveAccount;
    constructor(gameName, year, platform, isMultiplayer, haveAccount) {
        super(gameName, year, platform, isMultiplayer);
        this.#haveAccount = haveAccount;
    }
    createAccount() {
        this.#haveAccount = true;
        console.log(`Account created successfully! You can now play ${this.gameName}.`);
    }
    deleteAccount() {
        this.#haveAccount = false;
        console.log(`Account deleted successfully! You will need to create a new account to play ${this.gameName}.`);
    }
    play() {
        if (this.#haveAccount) {
            console.log(`You are playing ${this.gameName} on ${this.platform}! Enjoy!`);
        } else {
            console.log(`You need to create an account to play ${this.gameName}. Please sign up!`);
        }
    }
}
const PlayerClass = ['Knight', 'Archer', 'Thief'];
class DarkSouls extends Game {
    constructor(gameName, year, platform, isMultiplayer, playerClass) {
        super(gameName, year, platform, isMultiplayer); 
        this.playerClass = playerClass;
    }
    play() {
        this.playerClass = this.playerClass || PlayerClass[0];
        console.log(`You are playing ${this.gameName} as a ${this.playerClass} on ${this.platform}! Good luck!`);
    }
    switchClass() {
        let currentIndex = PlayerClass.indexOf(this.playerClass); 
        let nextIndex = (currentIndex + 1) % PlayerClass.length;
        this.playerClass = PlayerClass[nextIndex];
        console.log(`You switched to ${this.playerClass} class! Enjoy playing ${this.gameName}!`);
    }

}
const dota3 = new Dota3('Dota 3', 2024, 'PC', true, false);
console.log(dota3);
dota3.play();
dota3.createAccount();
dota3.play();
dota3.deleteAccount();


const darkSouls = new DarkSouls('Dark Souls 4', 2025, 'Console', false);
console.log(darkSouls);
darkSouls.play();
darkSouls.switchClass();
darkSouls.switchClass();
darkSouls.switchClass();
darkSouls.switchClass();
darkSouls.play();

// class Animal {
//     constructor(name, age, weight, height, breed, eyeColor, color, gender) {
//         this.name = name;
//         this.age = age;
//         this.weight = weight;
//         this.height = height;
//         this.breed = breed;
//         this.eyeColor = eyeColor;
//         this.color = color;
//         this.gender = gender;
//     }
// }

// class Dog extends Animal {
//     constructor(name, age, weight, height, breed, eyeColor, color, gender, isBiting) {
//         super(name, age, weight, height, breed, eyeColor, color, gender);
//         this.isBiting = isBiting;
//     }
//     pet() {
//         if (this.isBiting) {
//             console.log(`${this.name} is biting! Be careful!`);
//         } else {
//             console.log(`${this.name} is friendly and loves to be petted!`);
//         }
//     }
//     training() {
//         if (this.isBiting === true) {
//             this.isBiting = false;
//             console.log(`${this.name} has been trained and is no longer biting!`);
//     }}
// }
// class Cat extends Animal {
//     #lovesBeingPetted;
//     constructor(name, age, weight, height, breed, eyeColor, color, gender, lovesBeingPetted) {
//         super(name, age, weight, height, breed, eyeColor, color, gender);
//         this.lovesBeingPetted = lovesBeingPetted;
//     }
//     pet() {
//         if (this.lovesBeingPetted === true) {
//             console.log(`${this.name} purrs happily as you pet them!`);
//         } else {
//             console.log(`${this.name} ran away`);
//         }
// }}
// const cat = new Cat('Barsik', 5, 13, 30, 'Siamese', 'blue', 'white', 'male', true);
// console.log(cat);
// const dog = new Dog('Sharik', 7, 30, 50, 'Bulldog', 'brown', 'black', 'female', true);
// console.log(dog);
// cat.pet();
// dog.pet();
// dog.training();
// dog.pet();
