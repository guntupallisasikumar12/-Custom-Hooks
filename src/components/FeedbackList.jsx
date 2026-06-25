function FeedbackList({ feedbacks }) {
    return (
        <div>
            <h2>Submitted Feedback</h2>

            {feedbacks.length === 0 ? (
                <p>No feedback submitted yet.</p>
            ) : (
                feedbacks.map((feedback, index) => (
                    <div
                        key={index}
                        className="feedback-card"
                    >
                        <h3>{feedback.name}</h3>

                        <p>
                            <strong>Rating:</strong>
                            {' '}
                            {feedback.rating}/5
                        </p>

                        <p>{feedback.message}</p>
                    </div>
                ))
            )}
        </div>
    )
}

export default FeedbackList