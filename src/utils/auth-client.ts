import { createAuthClient } from "better-auth/react";
import { phoneNumberClient, adminClient } from "better-auth/client/plugins";
import { profileUpdateClient } from "./profile-update-client";

export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_BASE_API_URL,
  plugins: [phoneNumberClient(), profileUpdateClient(), adminClient()],
});
