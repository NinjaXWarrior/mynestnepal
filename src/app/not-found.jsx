"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  useEffect(() => {
    // Redirect to "/" for all paths
    const handleRouteChange = () => {
      router.push("/");
    };

    handleRouteChange();
  }, []);
  return <div></div>;
}