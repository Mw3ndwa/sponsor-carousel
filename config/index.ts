export const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

// Emails
export const EMAIL_HOST = process.env.EMAIL_HOST;
export const EMAIL_PORT = process.env.EMAIL_PORT;
export const EMAIL_USER = process.env.EMAIL_USER;
export const EMAIL_PASSWORD = process.env.EMAIL_PASSWORD;
export const EMAIL_ENCRYPTION = process.env.EMAIL_ENCRYPTION;
export const EMAIL_FROM = process.env.EMAIL_FROM;
export const EMAIL_TO = process.env.EMAIL_TO;

export const APP_NAME = "Coach Ben";

export const CONTACT_EMAIL = "info@coachbenafrica.org";
export const CONTACT_PHONE = "+254711416352";

// Paystack
export const PAYSTACK_TEST_SECRET_KEY = process.env.PAYSTACK_TEST_SECRET_KEY;
export const PAYSTACK_LIVE_SECRET_KEY = process.env.PAYSTACK_LIVE_SECRET_KEY;
export const PAYSTACK_CURRENT_SECRET_KEY = PAYSTACK_LIVE_SECRET_KEY;
export const paystackUrl = "https://api.paystack.co/transaction";

// CMS
export const CMS_URL = "https://cms.coachbenafrica.org";
export const CMS_ASSETS_URL = "https://cms.coachbenafrica.org/assets";
