// src/lib/auth.ts
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { db } from "./db"; // Your MongoDB connection (from your db file)
import { resend } from "@/lib/resend"; // Your Resend email client

export const auth = betterAuth({
  // Database setup with MongoDB
  database: mongodbAdapter(db),

  // Email & Password authentication (with Forgot/Reset Password fully enabled)
  emailAndPassword: {
    enabled: true,
    // Optional: Customize password requirements (uncomment if needed)
    // minPasswordLength: 8,
    // requireUppercase: true,
    // requireNumbers: true,
    // requireSpecialChars: true,

    // IMPORTANT: This enables the forgot-password flow
    sendResetPassword: async ({ user, url, token }, request) => {
      try {
        await resend.emails.send({
          from: "CarMarket <no-reply@carmarket.pk>", // Change to your domain
          to: user.email,
          subject: "Reset Your CarMarket Password",
          html: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
              <h2 style="color: #2563eb;">Hi ${user.name || "there"},</h2>
              <p>We received a request to reset your password.</p>
              <p>Click the button below to set a new password:</p>
              <a 
                href="${url}" 
                style="display: inline-block; padding: 12px 24px; background-color: #2563eb; color: white; border-radius: 6px; text-decoration: none; font-weight: bold; margin: 20px 0;"
              >
                Reset Password
              </a>
              <p>This link will expire in 2 hours for security reasons.</p>
              <p>If you didn't request a password reset, you can safely ignore this email.</p>
              <p style="margin-top: 30px; font-size: 14px; color: #666;">
                Best regards,<br>
                The CarMarket Team<br>
                <a href="https://carmarket.pk" style="color: #2563eb;">carmarket.pk</a>
              </p>
            </div>
          `,
        });
      } catch (error) {
        console.error("Failed to send reset password email:", error);
        // Optionally throw or handle error
      }
    },

    // Set token expiry to 2 hours (default is 1 hour)
    resetPasswordTokenExpiresIn: 7200, // 7200 seconds = 2 hours
  },

  // Social providers (Google & Facebook)
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      // Optional: Add scopes if needed
      // scopes: ["email", "profile"],
    },
    facebook: {
      clientId: process.env.FACEBOOK_CLIENT_ID,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    },
  },

  // Optional: Add base URL (recommended for production)
  baseURL: process.env.BETTER_AUTH_URL || "http://localhost:3000",

  // Optional: Secret for signing tokens (required in production)
  secret: process.env.BETTER_AUTH_SECRET,

  // Optional: Customize session if needed
  session: {
    strategy: "jwt", // or "database" if you prefer
  },

  // Optional: Enable email verification if you want (recommended)
  // emailVerification: {
  //   enabled: true,
  //   sendVerificationEmail: async ({ user, url }) => {
  //     await resend.emails.send({
  //       from: "CarMarket <no-reply@carmarket.pk>",
  //       to: user.email,
  //       subject: "Verify Your Email",
  //       html: `<p>Click <a href="${url}">here</a> to verify your email.</p>`,
  //     });
  //   },
  // },
});

// Export the client for use in pages/components
export const authClient = auth.createAuthClient();