"use client";
import SignInWithGoogle from "@/components/SignInWithGoogle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Login = () => {
  const { currentUser } = useAuth();
  const router = useRouter();
  useEffect(() => {
    if (currentUser) {
      router.push("/dashboard");
    }
  }, [currentUser]);
  return (
    <main className="w-full flex items-center justify-center bg-gray-200 h-screen">
      <section className="flex flex-col gap-3">
        <div className="flex justify-center">
          <Image src={"/logo.png"} alt="" height={200} width={200} />
        </div>
        <div className="flex flex-col gap-4 bg-white p-10 rounded-xl min-w-2xl">
          <h1 className="font-bold text-xl">Login With Email</h1>
          <form action="" className="flex flex-col gap-3">
            <input
              placeholder="Enter Your Email"
              type="email"
              name="user-email"
              id="user-email"
              className="w-full px-3 py-1 rounded-md border focus:outline-none"
            />
            <input
              placeholder="Enter Your Password"
              type="password"
              name="user-password"
              id="user-password"
              className="w-full px-3 py-1 rounded-md border focus:outline-none"
            />
            <Button>Login</Button>
          </form>
          <div className="flex items-center justify-between">
            <Link href={"/sign-up"}>
              <button className="text-sm font-medium text-gray-700 cursor-pointer">
                New? Create New Account
              </button>
            </Link>
            <Link href={"/forget-password"}>
              <button className="text-sm font-medium text-gray-700 cursor-pointer">
                Forget Password?
              </button>
            </Link>
          </div>
          <SignInWithGoogle />
        </div>
      </section>
    </main>
  );
};

export default Login;
