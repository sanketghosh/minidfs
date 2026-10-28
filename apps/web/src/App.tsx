// packages
import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// components/pages/layouts
import { Dashboard, Landing, SignIn, SignUp } from "@/pages";
import { AuthLayout } from "@/layouts";

// local modules
import { useSessionStore } from "@/hooks/use-session-store";
import { ProtectedRoute } from "./components/route-guards/protected-route";
import MainLayout from "./layouts/main-layout";
import { PublicRoute } from "./components/route-guards/public-route";
import Profile from "./pages/profile";

export default function App() {
  const fetchSession = useSessionStore((s) => s.fetchSession);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  const routers = createBrowserRouter([
    {
      path: "/",
      element: (
        <PublicRoute>
          <AuthLayout />
        </PublicRoute>
      ),
      children: [
        {
          path: "/auth/sign-in",
          element: <SignIn />,
        },
        {
          path: "/auth/sign-up",
          element: <SignUp />,
        },
      ],
    },
    {
      path: "/",
      element: (
        <ProtectedRoute>
          <MainLayout />
        </ProtectedRoute>
      ),
      children: [
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
        {
          path: "/profile",
          element: <Profile />,
        },
      ],
    },
    {
      index: true,
      path: "/",
      element: <Landing />,
    },
  ]);

  return <RouterProvider router={routers} />;
}
