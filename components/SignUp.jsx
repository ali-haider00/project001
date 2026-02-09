"use client";

import { useState } from "react";
import { signUp, signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = async () => {
    setLoading(true);
    setError("");

    const res = await signUp.email({
      email,
      password,
      name,
      callbackURL: "/dashboard",
    });

    setLoading(false);

    if (res?.error) {
      setError(res.error.message);
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <div style={styles.container}>
      <h2>Create Account</h2>
      <p style={styles.description}>
        Enter your information to create an account
      </p>

      {/* Google Sign In Button */}
      <button
        type="button"
        onClick={() => signIn.social({ provider: "google", callbackURL: "/dashboard" })}
        style={styles.googleButton}
      >
        Continue with Google
      </button>

      <div style={styles.divider}>
        <span style={styles.dividerText}>OR</span>
      </div>

      <input
        type="text"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      {error && <p style={{ color: "red" }}>{error}</p>}

      <button onClick={handleRegister} style={styles.button} disabled={loading}>
        {loading ? "Creating account..." : "Sign Up"}
      </button>

      <p style={styles.footer}>
        Already have an account? <a href="/sign-in">Sign In</a>
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "400px",
    margin: "100px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  description: {
    color: "#666",
    fontSize: "14px",
    marginBottom: "10px",
  },
  googleButton: {
    padding: "10px",
    background: "white",
    color: "#333",
    border: "1px solid #ddd",
    cursor: "pointer",
    fontSize: "16px",
    borderRadius: "4px",
    fontWeight: "500",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    textAlign: "center",
    margin: "10px 0",
  },
  dividerText: {
    padding: "0 10px",
    color: "#666",
    fontSize: "12px",
    background: "white",
    position: "relative",
    zIndex: 1,
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    border: "1px solid #ddd",
    borderRadius: "4px",
  },
  button: {
    padding: "10px",
    background: "#28a745",
    color: "white",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    borderRadius: "4px",
    fontWeight: "500",
  },
  footer: {
    textAlign: "center",
    fontSize: "14px",
    marginTop: "10px",
  },
};