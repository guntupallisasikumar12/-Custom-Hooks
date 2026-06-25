import { useForm } from '../hooks/useForm'

function FeedbackForm({ addFeedback, showToast }) {

    const validate = (vals) => {
        const errs = {}

        if (!vals.name.trim()) {
            errs.name = 'Name is required'
        }

        if (!vals.email.includes('@')) {
            errs.email = 'Valid email is required'
        }

        if (!vals.rating) {
            errs.rating = 'Rating is required'
        }

        if (!vals.message.trim()) {
            errs.message = 'Message is required'
        }

        return errs
    }

    const {
        values,
        errors,
        handleChange,
        validateForm,
        resetForm
    } = useForm(
        {
            name: '',
            email: '',
            rating: '',
            message: ''
        },
        validate
    )

    const handleSubmit = (e) => {
        e.preventDefault()

        if (!validateForm()) {
            showToast(
                'Please fix the errors below',
                'error'
            )
            return
        }

        addFeedback(values)

        showToast(
            'Feedback submitted!',
            'success'
        )

        resetForm()
    }

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                name="name"
                placeholder="Enter Name"
                value={values.name}
                onChange={handleChange}
            />
            {errors.name &&
                <p className="error">{errors.name}</p>}

            <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={values.email}
                onChange={handleChange}
            />
            {errors.email &&
                <p className="error">{errors.email}</p>}

            <select
                name="rating"
                value={values.rating}
                onChange={handleChange}
            >
                <option value="">
                    Select Rating
                </option>
                <option value="1">1</option>
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="4">4</option>
                <option value="5">5</option>
            </select>

            {errors.rating &&
                <p className="error">{errors.rating}</p>}

            <textarea
                name="message"
                placeholder="Enter Feedback"
                value={values.message}
                onChange={handleChange}
            />

            <small>
                {values.message.length}/200 Characters
            </small>

            {errors.message &&
                <p className="error">{errors.message}</p>}

            <button type="submit">
                Submit Feedback
            </button>

        </form>
    )
}

export default FeedbackForm