// Local Modules
import { useSessionStore } from "@/hooks/use-session-store";

// Packages
import { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

// Components/Pages/Layouts
import { AuthLayout, MainLayout } from "@/layouts";
import { PublicRoute } from "@/components/route-guards/public-route";
import {
  Dashboard,
  Landing,
  Profile,
  SignIn,
  SignUp,
  Starred,
  Storage,
  Upload,
} from "@/pages";
import { ProtectedRoute } from "@/components/route-guards/protected-route";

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
      index: true,
      path: "/",
      element: (
        <PublicRoute>
          <Landing />
        </PublicRoute>
      ),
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
        {
          path: "/storage",
          element: <Storage />,
        },
        {
          path: "/starred",
          element: <Starred />,
        },
        {
          path: "/upload",
          element: <Upload />,
        },
      ],
    },
  ]);

  return <RouterProvider router={routers} />;
}
