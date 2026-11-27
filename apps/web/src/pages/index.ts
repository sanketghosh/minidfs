import { lazy } from "react";

// pages
import SignIn from "@/pages/sign-in";
import SignUp from "@/pages/sign-up";
import Landing from "@/pages/landing";

const Upload = lazy(() => import("./upload"));
const Storage = lazy(() => import("./storage"));
const Profile = lazy(() => import("./profile"));
const Starred = lazy(() => import("./starred"));
const Dashboard = lazy(() => import("./dashboard"));

export {
  SignIn,
  SignUp,
  Dashboard,
  Landing,
  Profile,
  Starred,
  Storage,
  Upload,
};
