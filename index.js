// objects exercise one
console.log("\n---Exercise 1: Book ---");

const book = {
  title: "Safe Haven - Vengeance : Book 5",
  author: "Christopher Artinian",
  pages: 288,
  read: function () {
    console.log(`Currently reading ${this.title} by ${this.author}`);
  },
};

book.read();

// Objects exercise two
console.log("\n--- Exercise 2: Animals ---");

function Animal(species, name, sound) {
  this.species = species;
  this.name = name;
  this.sound = sound;

  this.makeSound = function () {
    console.log(`${this.name} says ${this.sound}`);
  };
}

const dog = new Animal("Dog", "Holly", "Woof woof!");
const cat = new Animal("Cat", "Chewy", "Meow!");

dog.makeSound();
cat.makeSound();

// Objects exercise three
console.log("\n--- Exercise 3: Students ---");

function Student(name, grade, subject) {
  this.name = name;
  this.grade = grade;
  this.subject = subject;

  this.introduce = function () {
    console.log(
      `Hi, I am ${this.name}, studying ${this.subject} in grade ${this.grade}.`
    );
  };

  this.finishesSchoolYear = function () {
    if (this.grade < 12) {
      this.grade += 1;
      console.log(`${this.name} has moved to grade ${this.grade}.`);
    } else {
      console.log(`Congratulations, ${this.name} has graduated!`);
    }
  };
}

const student1 = new Student("Rudy", 5, "Mathematics");
const student2 = new Student("Romeo", 7, "History");
const student3 = new Student("Mavrick", 12, "Science");

student1.introduce();
student2.introduce();
student3.introduce();

student1.finishesSchoolYear();
student2.finishesSchoolYear();
student3.finishesSchoolYear();
