// Function to check the user's answer
function checkAnswer() {
    // Step 1: Define the correct answer
    const correctAnswer = "4";

    // Step 2: Get the user's selected answer
    const userChoice = document.querySelector('input[name="quiz"]:checked');

    // Step 3: Check if the user selected an option
    if (!userChoice) {
        document.getElementById("feedback").textContent = "Please select an answer before submitting.";
        return;
    }

    const userAnswer = userChoice.value;

    // Step 4: Compare the user’s answer with the correct answer
    if (userAnswer === correctAnswer) {
        document.getElementById("feedback").textContent = "Correct! Well done.";
    } else {
        document.getElementById("feedback").textContent = "That's incorrect. Try again!";
    }
}


document.getElementById("submit-answer").addEventListener("click", checkAnswer);
