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
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 4000);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!name || !email || !password) {
      showToast("Please fill in all fields", "error");
      return;
    }

    if (password.length < 8) {
      showToast("Password must be at least 8 characters", "error");
      return;
    }

    setLoading(true);

    const res = await signUp.email({
      email,
      password,
      name,
      callbackURL: "/dashboard",
    });

    setLoading(false);

    if (res?.error) {
      showToast(res.error.message, "error");
    } else {
      showToast("Account created successfully! Redirecting...", "success");
      setTimeout(() => router.push("/dashboard"), 1500);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signIn.social({ 
        provider: "google", 
        callbackURL: "/dashboard" 
      });
    } catch (error) {
      showToast("Failed to sign in with Google", "error");
    }
  };

  return (
    <div style={styles.pageWrapper}>
      {/* Toast Notification */}
      {toast.show && (
        <div style={{
          ...styles.toast,
          ...(toast.type === "success" ? styles.toastSuccess : styles.toastError)
        }}>
          <div style={styles.toastIcon}>
            {toast.type === "success" ? "✓" : "✕"}
          </div>
          <span>{toast.message}</span>
        </div>
      )}

      <div style={styles.container}>
        {/* Left Side - Branding */}
        <div style={styles.leftSide}>
          <div style={styles.brandContent}>
            <div style={styles.logoContainer}>
              <div style={styles.carIcon}>🚗</div>
              <h1 style={styles.brandTitle}>CarMarket</h1>
            </div>
            <p style={styles.brandSubtitle}>
              Your trusted platform for buying and selling cars
            </p>
            <div style={styles.features}>
              <div style={styles.feature}>
                <span style={styles.featureIcon}>✓</span>
                <span>Verified Listings</span>
              </div>
              <div style={styles.feature}>
                <span style={styles.featureIcon}>✓</span>
                <span>Secure Transactions</span>
              </div>
              <div style={styles.feature}>
                <span style={styles.featureIcon}>✓</span>
                <span>Best Deals</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Form */}
        <div style={styles.rightSide}>
          <div style={styles.formContainer}>
            <div style={styles.formHeader}>
              <h2 style={styles.formTitle}>Create Account</h2>
              <p style={styles.formSubtitle}>
                Join thousands of car enthusiasts
              </p>
            </div>

            <form onSubmit={handleRegister} style={styles.form}>
              {/* Google Sign In */}
              <button
                type="button"
                onClick={handleGoogleSignIn}
                style={styles.googleButton}
              >
                <svg style={styles.googleIcon} viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Continue with Google
              </button>

              <div style={styles.divider}>
                <div style={styles.dividerLine}></div>
                <span style={styles.dividerText}>OR</span>
                <div style={styles.dividerLine}></div>
              </div>

              {/* Name Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              {/* Email Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              {/* Password Input */}
              <div style={styles.inputGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  required
                />
                <small style={styles.hint}>
                  Must be at least 8 characters
                </small>
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                style={{
                  ...styles.submitButton,
                  ...(loading ? styles.submitButtonDisabled : {})
                }} 
                disabled={loading}
              >
                {loading ? (
                  <span style={styles.spinner}>
                    <span style={styles.spinnerCircle}></span>
                    Creating account...
                  </span>
                ) : (
                  "Create Account"
                )}
              </button>

              {/* Sign In Link */}
              <p style={styles.footer}>
                Already have an account?{" "}
                <a href="/sign-in" style={styles.link}>
                  Sign in
                </a>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  pageWrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    position: "relative",
  },
  toast: {
    position: "fixed",
    top: "20px",
    right: "20px",
    padding: "16px 24px",
    borderRadius: "12px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
    zIndex: 1000,
    animation: "slideIn 0.3s ease",
    fontWeight: "500",
  },
  toastSuccess: {
    background: "#10b981",
    color: "white",
  },
  toastError: {
    background: "#ef4444",
    color: "white",
  },
  toastIcon: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  container: {
    display: "flex",
    maxWidth: "1200px",
    width: "100%",
    background: "white",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
  },
  leftSide: {
    flex: 1,
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "white",
  },
  brandContent: {
    maxWidth: "400px",
  },
  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    marginBottom: "24px",
  },
  carIcon: {
    fontSize: "48px",
  },
  brandTitle: {
    fontSize: "36px",
    fontWeight: "bold",
    margin: 0,
  },
  brandSubtitle: {
    fontSize: "18px",
    opacity: 0.9,
    marginBottom: "40px",
    lineHeight: "1.6",
  },
  features: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  feature: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "16px",
  },
  featureIcon: {
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.2)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
  },
  rightSide: {
    flex: 1,
    padding: "60px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  formContainer: {
    width: "100%",
    maxWidth: "400px",
  },
  formHeader: {
    marginBottom: "32px",
    textAlign: "center",
  },
  formTitle: {
    fontSize: "32px",
    fontWeight: "bold",
    color: "#1a202c",
    marginBottom: "8px",
  },
  formSubtitle: {
    fontSize: "16px",
    color: "#718096",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
  },
  googleButton: {
    width: "100%",
    padding: "14px",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    background: "white",
    color: "#1a202c",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
    transition: "all 0.2s",
  },
  googleIcon: {
    width: "20px",
    height: "20px",
  },
  divider: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
    margin: "8px 0",
  },
  dividerLine: {
    flex: 1,
    height: "1px",
    background: "#e2e8f0",
  },
  dividerText: {
    color: "#718096",
    fontSize: "14px",
    fontWeight: "500",
  },
  inputGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  label: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1a202c",
  },
  input: {
    padding: "14px 16px",
    border: "2px solid #e2e8f0",
    borderRadius: "12px",
    fontSize: "16px",
    transition: "all 0.2s",
    outline: "none",
  },
  hint: {
    fontSize: "13px",
    color: "#718096",
  },
  submitButton: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "12px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
    marginTop: "8px",
  },
  submitButtonDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
  },
  spinner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
  },
  spinnerCircle: {
    width: "16px",
    height: "16px",
    border: "2px solid rgba(255,255,255,0.3)",
    borderTop: "2px solid white",
    borderRadius: "50%",
    animation: "spin 0.8s linear infinite",
    display: "inline-block",
  },
  footer: {
    textAlign: "center",
    fontSize: "14px",
    color: "#718096",
  },
  link: {
    color: "#667eea",
    fontWeight: "600",
    textDecoration: "none",
  },
};