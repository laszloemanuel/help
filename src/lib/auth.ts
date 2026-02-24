export const googleScopes = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/calendar",
  "https://www.googleapis.com/auth/calendar.events"
];

export const authNotes = {
  provider: "next-auth/google",
  tokenStorage: "store refresh token server-side only (Supabase encrypted column or KMS-backed secret store)",
  callbackUrl: "/api/auth/callback/google"
};
