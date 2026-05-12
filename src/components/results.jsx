function Results({ userAnswers, questionBank, restartQuiz }) {

    function ShowAnswer() {
        return (
            <div className="answers-box">
            {userAnswers.map((answer, index) => (
                <p key={index}>{`${index + 1}. ${answer}`}</p>
            ))}
            </div>
        );
    }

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
            <ShowAnswer />
            <button className="restart-button" onClick={restartQuiz}>Restart Quiz</button>
        </div>
        
    )
}

export default Results