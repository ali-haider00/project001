"use client";

import React from "react";
import Link from "next/link";
import { useSession, signOut } from "@/lib/auth-client";

const NavBar = () => {
  const { data: session } = useSession();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#333",
        color: "white",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        animation: "slideDown 0.5s",
      }}
    >
      {/* Logo */}
      <div style={{ fontSize: "1.5rem", fontWeight: "bold" }}>
        <Link href="/" style={{ color: "white", textDecoration: "none" }}>
          CarMarket
        </Link>
      </div>

      {/* Navigation Links */}
      <ul
        style={{
          display: "flex",
          listStyle: "none",
          margin: 0,
          padding: 0,
          alignItems: "center",
        }}
      >
        <li style={{ margin: "0 15px" }}>
          <Link href="/" style={{ color: "white", textDecoration: "none" }}>
            Home
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link href="/cars" style={{ color: "white", textDecoration: "none" }}>
            Cars
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link href="/sell" style={{ color: "white", textDecoration: "none" }}>
            Sell
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link href="/about" style={{ color: "white", textDecoration: "none" }}>
            About
          </Link>
        </li>
        <li style={{ margin: "0 15px" }}>
          <Link href="/contact" style={{ color: "white", textDecoration: "none" }}>
            Contact
          </Link>
        </li>
      </ul>

      {/* Auth Section */}
      <div>
        {session ? (
          <>
            <Link
              href="/dashboard"
              style={{
                marginRight: "10px",
                padding: "8px 16px",
                backgroundColor: "#28a745",
                color: "white",
                textDecoration: "none",
                borderRadius: "4px",
              }}
            >
              Dashboard
            </Link>

            <button
              onClick={() => signOut()}
              style={{
                padding: "8px 16px",
                backgroundColor: "#dc3545",
                border: "none",
                color: "white",
                cursor: "pointer",
                borderRadius: "4px",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/sign-in"
              style={{
                marginRight: "10px",
                padding: "8px 16px",
                backgroundColor: "#007bff",
                color: "white",
                textDecoration: "none",
                borderRadius: "4px",
              }}
            >
              Login
            </Link>
            <Link
              href="/sign-up"
              style={{
                padding: "8px 16px",
                backgroundColor: "#17a2b8",
                color: "white",
                textDecoration: "none",
                borderRadius: "4px",
              }}
            >
              Register
            </Link>
          </>
        )}
      </div>

      <style>{`
        @keyframes slideDown {
          from { transform: translateY(-100%); }
          to { transform: translateY(0); }
        }
      `}</style>
    </nav>
  );
};

export default NavBar;
