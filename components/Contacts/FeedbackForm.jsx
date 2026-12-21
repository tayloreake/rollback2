import useBotTrap from "../../hooks/useBotTrap"
import React, { useRef, useState } from "react"
import ReCAPTCHA from "../SafeRecaptcha"

// Questions and choices mirror the Zoho Creator form "Client_Feedback_Client_facing".
const SATISFACTION = ["Very satisfied", "Satisfied", "Neutral", "Unsatisfied", "Very Unsatisfied"]
const REFERRAL = Array.from({ length: 10 }, (_, i) => String(i + 1))

const FeedbackForm = ({ token }) => {
  const [satisfaction, setSatisfaction] = useState("")
  const [referral, setReferral] = useState("")
  const [comment, setComment] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const [done, setDone] = useState(false)
  const recaptchaRef = useRef(null)
  const { trap, getBotFields } = useBotTrap()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    if (!satisfaction) return setError("Please tell us how satisfied you were")
    if (!referral) return setError("Please choose how likely you are to refer us (1-10)")

    setSubmitting(true)
    try {
      const token = await Promise.race([
        recaptchaRef.current?.executeAsync?.(),
        new Promise((_, rej) => setTimeout(() => rej(new Error("Verification timed out. Please try again.")), 45000)),
      ])
      if (!token) throw new Error("Please verify that you are human")
      const resp = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, satisfaction, referral, comment: comment.trim(), recaptchaToken: token, ...getBotFields() }),
      })
      const data = await resp.json().catch(() => ({}))
      if (!resp.ok || !data.success) throw new Error(data?.message || "Failed to submit feedback")
      setDone(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
      recaptchaRef.current?.reset()
    }
  }

  if (done) {
    return (
      <div className="text-center py-8" role="status">
        <h3 className="text-2xl font-bold text-[#FF5000] mb-2">Thank you for your feedback</h3>
        <p className="text-gray-600">It goes straight to our operations team.</p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="w-full" noValidate>
      {trap}
      <input type="hidden" id="zc_gad" name="zc_gad" defaultValue="" />
      <div className="grid grid-cols-1 gap-8">
        <fieldset>
          <legend className="text-xl font-bold text-[#FF5000] mb-3">How satisfied were you with our service?</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {SATISFACTION.map((v) => (
              <label key={v} className="flex items-center gap-2">
                <input type="radio" name="satisfaction" value={v} checked={satisfaction === v} onChange={() => setSatisfaction(v)} />
                {v}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-xl font-bold text-[#FF5000] mb-1">How likely are you to refer us to your friends or family?</legend>
          <p className="text-xs text-gray-500 mb-3">1 = not likely, 10 = very likely</p>
          <div className="flex flex-wrap gap-4 text-sm">
            {REFERRAL.map((v) => (
              <label key={v} className="flex items-center gap-1">
                <input type="radio" name="referral" value={v} checked={referral === v} onChange={() => setReferral(v)} />
                {v}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label htmlFor="feedback-comment" className="block text-xl font-bold text-[#FF5000] mb-3">
            Any comment to help us improve your experience? <span className="text-sm font-normal text-gray-500">(optional)</span>
          </label>
          <textarea
            id="feedback-comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            maxLength={2000}
            rows={5}
            className="w-full p-3 border rounded-lg"
          />
        </div>

        <ReCAPTCHA ref={recaptchaRef} size="invisible" sitekey={process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY} />

        {error && <div className="text-red-600 text-sm" role="alert">{error}</div>}

        <div className="flex justify-end">
          <button type="submit" disabled={submitting} className="px-6 py-3 bg-[#FF5000] text-white rounded-full disabled:opacity-50">
            {submitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </div>
      </div>
    </form>
  )
}

export default FeedbackForm
