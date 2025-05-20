"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/userSlice";

export default function LogoutPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();

  useEffect(() => {
    dispatch(logout());
    router.replace("/");
  }, [dispatch, router]);

  return (
    <div className="mx-auto flex min-h-[60vh] max-w-3xl items-center justify-center px-4 py-16 text-center">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-xl">
        <p className="text-lg font-medium text-slate-950">Signing you out...</p>
      </div>
    </div>
  );
}
