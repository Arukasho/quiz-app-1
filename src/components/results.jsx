function Results({ userAnswers, questionBank, restartQuiz }) {

    let userScore = 0;

    userAnswers.forEach((answer, index) => {
        if (answer === questionBank[index].answer) {
            userScore++;
        }
    })
    
    return (
        <div>
            <h2>Quiz Finished!</h2>
            <p>Your Score: {userScore} out of {questionBank.length}</p>
            <button className="restart-button" onClick={restartQuiz}>Restart Quiz</button>
        </div>
        
    )
}

export default Results