"use client";

import { useEffect, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export function PageLoader() {
  const [loading, setLoading] = useState(false);
  const pathname = usePathname();
  const searchParams = useSearchParams();

  useEffect(() => {
    // Start loading
    setLoading(true);

    // Simulate loading completion after a short delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 500);

    return () => clearTimeout(timer);
  }, [pathname, searchParams]);

  if (!loading) return null;

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 right-0 z-[9999] h-1 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-[#357a38] via-[#3ca0c1] to-[#357a38] animate-progress"
          style={{
            animation: "progress 0.5s ease-in-out",
          }}
        />
      </div>

      {/* Optional Spinner Overlay */}
      <div className="fixed inset-0 z-[9998] bg-white/50 backdrop-blur-sm flex items-center justify-center">
        <div className="relative">
          {/* Spinning Circle */}
          <div className="w-16 h-16 border-4 border-[#f5f6f7] border-t-[#357a38] rounded-full animate-spin" />
          {/* Inner Pulse */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 bg-gradient-to-br from-[#357a38] to-[#3ca0c1] rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes progress {
          0% {
            width: 0%;
          }
          50% {
            width: 70%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </>
  );
}
