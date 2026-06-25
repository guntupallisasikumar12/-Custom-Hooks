import { useState, useEffect } from 'react'

import FeedbackForm from './components/FeedbackForm'
import FeedbackList from './components/FeedbackList'
import ToastContainer from './components/ToastContainer'

import { useToast } from './hooks/useToast'

function App() {

  const [feedbacks, setFeedbacks] = useState(() => {
    const saved =
      localStorage.getItem('feedbacks')

    return saved
      ? JSON.parse(saved)
      : []
  })

  const {
    toasts,
    showToast
  } = useToast()

  useEffect(() => {
    localStorage.setItem(
      'feedbacks',
      JSON.stringify(feedbacks)
    )
  }, [feedbacks])

  const addFeedback = (feedback) => {
    setFeedbacks(prev => [
      ...prev,
      feedback
    ])
  }

  return (
    <div className="container">

      <h1>
        Feedback Form Using Custom Hooks
      </h1>

      <FeedbackForm
        addFeedback={addFeedback}
        showToast={showToast}
      />

      <FeedbackList
        feedbacks={feedbacks}
      />

      <ToastContainer
        toasts={toasts}
      />

    </div>
  )
}

export default App