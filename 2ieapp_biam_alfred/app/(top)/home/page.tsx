"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import Home from "@/components/home";

const Page = () => {
  const router = useRouter();

  useEffect(() => {
    const isAuthenticated = sessionStorage.getItem("isAuthenticated") === "true";

    if (!isAuthenticated) {
      router.replace("/");
    }
  }, [router]);

  return (
    <div className="min-h-screen bg-slate-950">
      <Home />
    </div>
  );
};

export default Page;
