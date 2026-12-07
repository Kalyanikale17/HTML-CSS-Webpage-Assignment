
// ==========================================
// Q1. Remove Indian states starting with vowels
// ==========================================

console.log("Q1. States:");

let states = [
    "Maharashtra",
    "Andhra Pradesh",
    "Uttar Pradesh",
    "Odisha",
    "Gujarat",
    "Assam",
    "Karnataka",
    "Uttarakhand",
    "Bihar",
    "Tamil Nadu"
];

let stateResult = states.filter(state =>
    !["A", "E", "I", "O", "U"].includes(state[0].toUpperCase())
);

console.log(stateResult);


// ==========================================
// Q2. Reverse the order of words
// ==========================================

console.log("\nQ2. Reverse words:");

let str = "I love my India";

let reverseWords = str.split(" ").reverse().join(" ");

console.log(reverseWords);


// ==========================================
// Q3. Convert INDIA into INDONESIA using splice
// ==========================================

console.log("\nQ3. Using splice:");

let string = "INDIA";

let arr = string.split("");

arr.splice(3, 1, "O", "N", "E", "S");

let result = arr.join("");

console.log(result);


// ==========================================
// Q4. Count vowels and consonants
// ==========================================

console.log("\nQ4. Vowels and Consonants:");

let sentence = "I love learning JavaScript";

let vowels = 0;
let consonants = 0;

for (let char of sentence.toLowerCase()) {
    if (char >= "a" && char <= "z") {
        if ("aeiou".includes(char)) {
            vowels++;
        } else {
            consonants++;
        }
    }
}

console.log("Vowels:", vowels);
console.log("Consonants:", consonants);


// ==========================================
// Q5. Replace wrong word with correct word
// ==========================================

console.log("\nQ5. Correct sentence:");

function correctfn(string, wrong, correct) {
    return string.replace(wrong, correct);
}

let corrected = correctfn(
    "I love JavScript",
    "JavScript",
    "JavaScript"
);

console.log(corrected);


// ==========================================
// Q6. Filter numbers greater than 5
// ==========================================

console.log("\nQ6. Numbers greater than 5:");

let inputArr = [1, 2, 3, 9, 10, 7, 5, 4, 3];

let filterResult = inputArr.filter(num => num > 5);

console.log(filterResult);


// ==========================================
// Q7. Calculate student average using map and reduce
// ==========================================

console.log("\nQ7. Student averages:");

const students = [
    { name: "Ram", scores: [80, 70, 60] },
    { name: "Mohan", scores: [80, 70, 90] },
    { name: "Sai", scores: [60, 70, 80] },
    { name: "Hemang", scores: [90, 90, 80, 80] }
];

let studentResult = students.map(student => {
    let total = student.scores.reduce((sum, marks) => sum + marks, 0);

    let average = total / student.scores.length;

    return {
        name: student.name,
        average: average
    };
});

console.log(studentResult);


// ==========================================
// Q8. Repeated sum of digits until single digit
// ==========================================

console.log("\nQ8. Sum of digits:");

function sumOfDigits(num) {
    while (num >= 10) {
        let sum = 0;

        while (num > 0) {
            sum += num % 10;
            num = Math.floor(num / 10);
        }

        num = sum;
    }

    return num;
}

console.log(sumOfDigits(456));


// ==========================================
// Q9. Count number of words in paragraph
// ==========================================

console.log("\nQ9. Count words:");

function countWords(paragraph) {
    let words = paragraph.trim().split(/\s+/);

    return paragraph.trim() === "" ? 0 : words.length;
}

let paragraph = "JavaScript is a popular programming language";

console.log("Total words:", countWords(paragraph));


// ==========================================
// Q10. Reverse a string
// ==========================================

console.log("\nQ10. Reverse string:");

function reverseString(str) {
    return str.split("").reverse().join("");
}

console.log(reverseString("Hello"));


// ==========================================
// Q11. Calculate average of each student
// ==========================================

console.log("\nQ11. Student subject averages:");

const studentMarks = {
    student1: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },

    student2: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    },

    student3: {
        subject1: 44,
        subject2: 56,
        subject3: 87,
        subject4: 97,
        subject5: 37
    }
};

let averageResult = {};

Object.keys(studentMarks).forEach(student => {

    let marks = Object.values(studentMarks[student]);

    let total = marks.reduce((sum, mark) => sum + mark, 0);

    let average = total / marks.length;

    averageResult[student] = {
        average: average
    };
});

console.log(averageResult);
