
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useStore } from "@/components/StoreProvider";

export default function SignIn() {
  const { signIn } = useStore();
  const router = useRouter();

  const [f, setF] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const set = (k) => (e) =>
    setF({ ...f, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    signIn({ name: f.name, email: f.email });
    router.push("/dashboard");
  };

  return (
    <div className="container narrow">
      <div className="signin-card">
        <div className="signin-icon">🛍️</div>

        <h1 className="pagetitle signin-title">
          Sign In
        </h1>

        <p className="signin-subtitle">
          Welcome back! Please sign in to continue.
        </p>

        <form onSubmit={submit} className="form signin-form">

          <label>
            Name
            <input
              type="text"
              placeholder="Enter your name"
              value={f.name}
              onChange={set("name")}
              required
            />
          </label>

          <label>
            Email Address
            <input
              type="email"
              placeholder="Enter your email address"
              value={f.email}
              onChange={set("email")}
              required
            />
          </label>

          <label>
            Password

            <div className="password-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={f.password}
                onChange={set("password")}
                minLength={4}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <button
            className="btn big signin-btn"
            type="submit"
          >
            Sign In →
          </button>
        </form>

        <div className="signin-footer">
          <span>New here?</span>{" "}
          <Link href="/products">
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}


