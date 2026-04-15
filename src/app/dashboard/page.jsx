"use client";

import { authClient } from "@/lib/auth-client";
import { redirect } from "next/navigation";
function page() {
  const signOutUser = () => {
    authClient.signOut();
    redirect("/login");
  };

  const { data: session } = authClient.useSession();

  if (!session) {
    return (
      <div className="h-screen flex justify-center items-center">
        Please login first{" "}
      </div>
    );
  }
  return (
    <>
      <div>Dashboard Page</div>
      <button onClick={signOutUser}>Signout</button>
    </>
  );
}

export default page;
