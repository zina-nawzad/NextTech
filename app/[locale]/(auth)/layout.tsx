"use client";

import AuthContextProvider from "@/context/AuthContext";

const layout = ({ children }: { children: React.ReactNode }) => {
  return <AuthContextProvider>{children}</AuthContextProvider>;
};

export default layout;
