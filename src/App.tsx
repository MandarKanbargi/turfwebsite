import {
  RouterProvider,
  createBrowserRouter,
  redirect,
} from "react-router-dom";

import { Root } from "@/components/layout/root";

// ✅ Auth pages
import { EnterPhoneNumber } from "@/pages/enter-phone-number";
import { VerifyOtp } from "@/pages/verify-otp";
import { CompleteSignup } from "@/pages/complete-signup";
import { Login } from "@/pages/login";
import { ForgotPassword } from "@/pages/forgot-password";
import { ResetPassword } from "@/pages/reset-password";

// ✅ Main pages
import TurfExplorer from "@/pages/TurfExplorer";
import TurfDetails from "@/pages/TurfDetails";
import BookingSlotSelection from "@/pages/BookingSlotSelection";
import BookingSummary from "@/pages/BookingSummary";
import ConnectAndPlay from "@/pages/ConnectAndPlay";
import MyBookings from "@/pages/MyBookings";
import BookingDetails from "@/pages/BookingDetails";
import { indianIntlPhoneSchema } from "@/utils/form-schemas";
import { authClient } from "@/utils/auth-client";
import BookingConfirmed from "./pages/BookingConfirmation";
import ProfilePage from "./pages/ProfilePage";
import ContactUs from "./pages/ContactUs";
import FAQs from "./pages/FAQs";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Dashboard from "./pages/Dasboard";
import UserBookingDetails from "./pages/UserBookings";
import AddTurf from "./pages/AddTurf";
import BookingsManagement from "./pages/TurfBookingsManage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        path: "auth",
        children: [
          { path: "enter-phone-number", Component: EnterPhoneNumber },
          {
            path: "verify-otp",
            Component: VerifyOtp,
            loader: ({ request }) => {
              const { searchParams } = new URL(request.url);
              if (
                !searchParams.get("phoneNumber") ||
                !indianIntlPhoneSchema.safeParse(
                  searchParams.get("phoneNumber")
                ).success
              ) {
                return redirect("/auth/enter-phone-number");
              }
            },
          },
          {
            path: "complete-signup",
            Component: CompleteSignup,
            loader: async () => {
              const { data: session } = await authClient.getSession();
              if (!session) return redirect("/auth/enter-phone-number");
            },
          },
          { path: "login", Component: Login },
          { path: "forgot-password", Component: ForgotPassword },
          {
            path: "reset-password",
            Component: ResetPassword,
            loader: ({ request }) => {
              const { searchParams } = new URL(request.url);
              if (
                !searchParams.get("phoneNumber") ||
                !indianIntlPhoneSchema.safeParse(
                  searchParams.get("phoneNumber")
                ).success
              ) {
                return redirect("/auth/forgot-password");
              }
            },
          },
        ],
      },
      // ✅ Main pages under "/"
      { index: true, Component: TurfExplorer },
      { path: "turf/:id", Component: TurfDetails },
      { path: "booking/:id", Component: BookingSlotSelection },
      { path: "booking-summary", Component: BookingSummary },
      { path: "connect-and-play", Component: ConnectAndPlay },
      { path: "my-bookings", Component: MyBookings },
      { path: "booking-details", Component: BookingDetails },
      { path: "booking-confirmation", Component: BookingConfirmed },
      { path: "profile", Component: ProfilePage },
      { path: "contact-US", Component: ContactUs },
      { path: "faqs", Component: FAQs },
      { path: "terms-conditions", Component: TermsConditions },
      { path: "privacy-policy", Component: PrivacyPolicy },
      { path: "dashboard", Component: Dashboard },
      { path: "user-bookings", Component: UserBookingDetails },
      { path: "add-turf", Component: AddTurf },
      { path: "turf-bookings", Component: BookingsManagement },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
