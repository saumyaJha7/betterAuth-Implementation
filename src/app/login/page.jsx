import LoginForm from "@/components/login-form";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

async function Login() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (session) redirect("/");
  return (
    <>
      <LoginForm />
    </>
  );
}

export default Login;
