import { Resend } from "resend"

const resendApiKey = process.env.RESEND_API_KEY

// Initialize Resend. Falls back to dummy key if not set during build/development to avoid crashes
export const resend = new Resend(resendApiKey || "re_dummy_key_for_builds")
