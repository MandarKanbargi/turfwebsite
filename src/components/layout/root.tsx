import { Outlet } from "react-router";
import { Toaster } from "@/components/elements/sonner";

export const Root = () => {
  return (
    <main className="text-text-100 font-firasans bg-background-200 relative min-h-screen w-dvw antialiased">
      <Outlet />
      <Toaster position="top-center" />
    </main>
  );
};
