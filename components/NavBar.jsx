"use client";

import { useSession, signOut } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NavBar() {
  const { data: session } = useSession();
  const router = useRouter();
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const [loading, setLoading] = useState(false);

  const showToast = (message, type) => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 3000);
  };

  const handleSignOut = async () => {
    setLoading(true);
    try {
      await signOut();
      showToast("Signed out successfully!", "success");
      setTimeout(() => {
        router.push("/sign-in");
      }, 1000);
    } catch (error) {
      showToast("Failed to sign out", "error");
      setLoading(false);
    }
  };

  return (
    <>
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

      <nav style={styles.nav}>
        <div style={styles.container}>
          {/* Logo */}
          <div style={styles.logo} onClick={() => router.push("/")}>
            <span style={styles.carIcon}>🚗</span>
            <span style={styles.brandName}>CarMarket</span>
          </div>

          {/* Navigation Links */}
          <div style={styles.navLinks}>
            <a href="/" style={styles.navLink}>Home</a>
            <a href="/browse" style={styles.navLink}>Browse Cars</a>
            <a href="/sell" style={styles.navLink}>Sell Car</a>
            <a href="/about" style={styles.navLink}>About</a>
          </div>

          {/* User Menu */}
          <div style={styles.userSection}>
            {session ? (
              <div style={styles.userMenu}>
                <div style={styles.userInfo}>
                  {session.user.image ? (
                    <img 
                      src={session.user.image} 
                      alt={session.user.name}
                      style={styles.avatar}
                    />
                  ) : (
                    <div style={styles.avatarPlaceholder}>
                      {session.user.name?.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <span style={styles.userName}>{session.user.name}</span>
                </div>
                <button 
                  onClick={handleSignOut} 
                  style={{
                    ...styles.signOutButton,
                    ...(loading ? styles.signOutButtonDisabled : {})
                  }}
                  disabled={loading}
                >
                  {loading ? (
                    <span style={styles.spinner}>
                      <span style={styles.spinnerCircle}></span>
                    </span>
                  ) : (
                    "Sign Out"
                  )}
                </button>
              </div>
            ) : (
              <div style={styles.authButtons}>
                <button 
                  onClick={() => router.push("/sign-in")}
                  style={styles.signInButton}
                >
                  Sign In
                </button>
                <button 
                  onClick={() => router.push("/sign-up")}
                  style={styles.signUpButton}
                >
                  Sign Up
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </>
  );
}

const styles = {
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
  nav: {
    background: "white",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    padding: "16px 0",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
  },
  carIcon: {
    fontSize: "32px",
  },
  brandName: {
    fontSize: "24px",
    fontWeight: "bold",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
  },
  navLinks: {
    display: "flex",
    gap: "32px",
    alignItems: "center",
  },
  navLink: {
    color: "#4a5568",
    textDecoration: "none",
    fontSize: "16px",
    fontWeight: "500",
    transition: "color 0.2s",
    cursor: "pointer",
  },
  userSection: {
    display: "flex",
    alignItems: "center",
  },
  userMenu: {
    display: "flex",
    alignItems: "center",
    gap: "16px",
  },
  userInfo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  avatar: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "2px solid #667eea",
  },
  avatarPlaceholder: {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    fontWeight: "bold",
  },
  userName: {
    fontSize: "16px",
    fontWeight: "600",
    color: "#1a202c",
  },
  signOutButton: {
    padding: "10px 24px",
    background: "#ef4444",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  signOutButtonDisabled: {
    opacity: 0.7,
    cursor: "not-allowed",
  },
  spinner: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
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
  authButtons: {
    display: "flex",
    gap: "12px",
  },
  signInButton: {
    padding: "10px 24px",
    background: "transparent",
    color: "#667eea",
    border: "2px solid #667eea",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  signUpButton: {
    padding: "10px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    border: "none",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
};