// Packages
import { cn } from "cn";
import { Link } from "react-router-dom";
import { IconFileShredder } from "@tabler/icons-react";

// Local Modules
import { useSessionStore } from "@/hooks/use-session-store";

// Components
import { buttonVariants } from "@/components/ui/button";

export default function Landing() {
  const { session } = useSessionStore();

  return (
    <div>
      <div className="mx-auto max-w-4xl space-y-5 py-10">
        <h1 className="flex items-center gap-1 text-2xl font-medium">
          <IconFileShredder size={30} />
          MiniDFS
        </h1>
        <p className="text-lg">
          A small-scale implementation of a distributed file storage system
          built using open-source technologies. It explores the fundamental
          concepts behind distributed storage systems, including file chunking,
          data distribution, fault tolerance, and metadata management. The
          system allows users to store and retrieve files through an API while
          distributing file data across multiple storage nodes. A metadata
          service keeps track of file information and the locations of its
          chunks, enabling the system to locate and reconstruct files when they
          are requested. The entire system can run locally using Docker, making
          it easy to experiment with distributed storage concepts without
          requiring cloud infrastructure or multiple physical machines. Each
          component runs as an independent service, providing a practical way to
          explore how distributed systems communicate, coordinate, and manage
          data.
        </p>
        {!session ? (
          <div>
            <Link
              to={"/auth/sign-up"}
              className={cn(
                buttonVariants({
                  size: "default",
                  variant: "secondary",
                }),
              )}
            >
              Sign Up
            </Link>
            <Link
              to={"/auth/sign-in"}
              className={cn(
                buttonVariants({
                  size: "default",
                  variant: "default",
                }),
              )}
            >
              Sign In
            </Link>
          </div>
        ) : (
          <div>
            <Link
              to={"/dashboard"}
              className={cn(
                buttonVariants({
                  size: "default",
                  variant: "default",
                }),
              )}
            >
              Dashboard
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
