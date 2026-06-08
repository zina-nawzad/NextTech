import toast from "react-hot-toast/headless";
import { Button } from "./ui/button";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { useState } from "react";
import { auth } from "@/lib/firebase/firebase";

const SignInWithGoogle = () => {
  const [isLoading, setIsLoading] = useState(false);
  const handleLogin = async () => {
    setIsLoading(true);
    try {
      await signInWithPopup(auth, new GoogleAuthProvider());
      toast.success("Successfully signed in!");
    } catch (error) {
      const errorMessage = (error as Error)?.message || "Something Went Wrong";
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <Button disabled={isLoading} onClick={handleLogin} variant={"secondary"}>
      Sign In With Google
    </Button>
  );
};
export default SignInWithGoogle;
