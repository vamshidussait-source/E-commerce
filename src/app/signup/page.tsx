"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppDispatch } from "@/store/hooks";
import { login } from "@/store/slices/userSlice";

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      dispatch(
        login({
          id: "user-1",
          name: name || "Avery Morgan",
          email,
          phone: "(555) 123-4567",
          address: "123 Fashion Ave, New York, NY",
          avatarUrl:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
        }),
      );
      router.push("/profile");
    },
    [dispatch, email, name, router],
  );

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:px-6 lg:px-8">
      <div className="border border-[#eee] bg-white p-8">
        <h1 className="text-2xl font-black uppercase tracking-wide text-[#496379]">
          Join WeShop
        </h1>
        <p className="mt-2 text-sm text-[#666]">
          Create an account and start shopping the latest fashion trends.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[#666]">
              Name
            </span>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              className="mt-2 w-full border border-[#ddd] px-4 py-3 text-sm text-[#1a1a1a] outline-none focus:border-[#496379]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[#666]">
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              className="mt-2 w-full border border-[#ddd] px-4 py-3 text-sm text-[#1a1a1a] outline-none focus:border-[#496379]"
            />
          </label>

          <label className="block">
            <span className="text-xs font-bold uppercase tracking-wider text-[#666]">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              className="mt-2 w-full border border-[#ddd] px-4 py-3 text-sm text-[#1a1a1a] outline-none focus:border-[#496379]"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-full bg-[#1a1a1a] py-3.5 text-xs font-bold uppercase tracking-widest text-white transition hover:bg-[#333]"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#666]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-bold text-[#496379] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
}
