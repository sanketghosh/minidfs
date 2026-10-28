import { lazy } from "react";

// pages
import SignIn from "@/pages/sign-in";
import SignUp from "@/pages/sign-up";
import Landing from "./landing";

const Dashboard = lazy(() => import("./dashboard"));

export { SignIn, SignUp, Dashboard, Landing };
