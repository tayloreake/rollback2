// Client feedback intake: 3 questions -> Zoho Creator (Client_Feedback_Client_facing).
// Creator is the system of record. If the Creator write fails, the answers are
// emailed to staff so nothing is lost, and the failure is logged.
import { rateLimiter } from "./middleware/rateLimiter";
import { verifyRecaptcha, sendSalesEmail } from "../../utils/leadNotify";
import { recaptchaVerdict, captchaOptions, botSignals } from "../../utils/spamGuard";
import { validateFeedback, submitFeedbackToCreator, warmCreatorToken } from "../../utils/zohoCreator";

const limiter = rateLimiter({ windowMs: 15 * 60 * 1000, max: 5 });

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ success: false, message: "Method not allowed" });
  }
  try {
    await limiter(req);
    const body = req.body || {};

    if (!body.recaptchaToken) {
      return res.status(400).json({ success: false, message: "reCAPTCHA token is required" });
    }
    const [captcha] = await Promise.all([verifyRecaptcha(body.recaptchaToken), warmCreatorToken()]);
    const verdict = recaptchaVerdict(captcha, captchaOptions());
    if (!verdict.ok) {
      console.warn(`Feedback blocked (${verdict.reason})`);
      return res.status(400).json({ success: false, message: "reCAPTCHA verification failed" });
    }
    // Bots get a fake success and nothing is written.
    if (botSignals(body).length) return res.status(200).json({ success: true });

    const v = validateFeedback(body);
    if (!v.ok) return res.status(400).json({ success: false, message: v.error });

    const result = await submitFeedbackToCreator(v.value);
    if (result.ok) return res.status(200).json({ success: true });
    if (result.error === "invalid_link") {
      return res.status(400).json({ success: false, message: "This feedback link is invalid or has already been used. Please contact us if you need a new one." });
    }

    console.error("Creator feedback write failed:", result.error, result.detail || "");
    const mail = await sendSalesEmail(
      [
        "Client feedback (Zoho Creator write FAILED, please enter manually)",
        "",
        `Feedback token: ${v.value.token}`,
        `Satisfaction: ${v.value.satisfaction}`,
        `Referral likelihood (1-10): ${v.value.referral}`,
        `Comment: ${v.value.comment || "-"}`,
        "",
        `Reason: ${result.error || "unknown"} ${result.detail || ""}`.slice(0, 400),
      ].join("\n"),
      {},
      { to: ["marykc@taylorea.com", "stephaniem@taylorea.com"], subject: "Client feedback (Creator write failed)" }
    );
    if (mail.ok) return res.status(200).json({ success: true, zoho: "pending", zohoError: result.error });
    return res.status(502).json({ success: false, message: "We could not save your feedback. Please try again." });
  } catch (error) {
    if (error?.message === "Too many requests") {
      return res.status(429).json({ success: false, message: "Too many requests. Please try again later." });
    }
    console.error("feedback handler error:", error?.message);
    return res.status(500).json({ success: false, message: "Failed to submit feedback" });
  }
}
