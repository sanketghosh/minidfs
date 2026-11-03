import { lazy } from "react";

// pages
import SignIn from "@/pages/sign-in";
import SignUp from "@/pages/sign-up";
import Landing from "@/pages/landing";

const Dashboard = lazy(() => import("./dashboard"));
const Profile = lazy(() => import("./profile"));

export { SignIn, SignUp, Dashboard, Landing, Profile };
