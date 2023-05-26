"use client";

import React from "react";
import { signIn } from "next-auth/react";
import Image from "next/image";

function Login() {
  return (
    <div className="bg-[#11A37F] h-screen flex flex-col items-center justify-center text-center">
      <Image
        src="https://assets.stickpng.com/images/63c52af590250dd34bd6a9ab.png"
        width={300}
        height={300}
        alt="ChatGPT logo"
      />
      <button
        className="text-white font-bold text-3xl animate-pulse"
        onClick={() => signIn("google")}
      >
        Please log in to access this page
      </button>
    </div>
  );
}

export default Login;
