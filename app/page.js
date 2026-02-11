"use client";

import NavBar from "@/components/NavBar";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <>
      <NavBar />
      
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            Find Your Perfect Car
          </h1>
          <p style={styles.heroSubtitle}>
            Browse thousands of verified listings or sell your car with ease
          </p>
          <div style={styles.heroButtons}>
            <button 
              onClick={() => router.push("/browse")}
              style={styles.primaryButton}
            >
              Browse Cars 🚗
            </button>
            <button 
              onClick={() => router.push("/sell")}
              style={styles.secondaryButton}
            >
              Sell Your Car 💰
            </button>
          </div>
        </div>
        <div style={styles.heroImage}>
          <div style={styles.carEmoji}>🚗</div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.features}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>Why Choose CarMarket?</h2>
          <div style={styles.featuresGrid}>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>✓</div>
              <h3 style={styles.featureTitle}>Verified Listings</h3>
              <p style={styles.featureDescription}>
                All cars are verified to ensure quality and authenticity
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>🔒</div>
              <h3 style={styles.featureTitle}>Secure Transactions</h3>
              <p style={styles.featureDescription}>
                Safe and secure payment processing for peace of mind
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>💬</div>
              <h3 style={styles.featureTitle}>Direct Communication</h3>
              <p style={styles.featureDescription}>
                Connect directly with buyers and sellers instantly
              </p>
            </div>
            <div style={styles.featureCard}>
              <div style={styles.featureIcon}>📊</div>
              <h3 style={styles.featureTitle}>Best Prices</h3>
              <p style={styles.featureDescription}>
                Competitive pricing with detailed market insights
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section style={styles.howItWorks}>
        <div style={styles.container}>
          <h2 style={styles.sectionTitle}>How It Works</h2>
          <div style={styles.stepsGrid}>
            <div style={styles.step}>
              <div style={styles.stepNumber}>1</div>
              <h3 style={styles.stepTitle}>Create Account</h3>
              <p style={styles.stepDescription}>
                Sign up in seconds with email or Google
              </p>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>2</div>
              <h3 style={styles.stepTitle}>Browse or List</h3>
              <p style={styles.stepDescription}>
                Search for cars or create your listing
              </p>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>3</div>
              <h3 style={styles.stepTitle}>Connect</h3>
              <p style={styles.stepDescription}>
                Message sellers or buyers directly
              </p>
            </div>
            <div style={styles.step}>
              <div style={styles.stepNumber}>4</div>
              <h3 style={styles.stepTitle}>Complete Deal</h3>
              <p style={styles.stepDescription}>
                Finalize your transaction securely
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={styles.cta}>
        <div style={styles.ctaContent}>
          <h2 style={styles.ctaTitle}>Ready to Get Started?</h2>
          <p style={styles.ctaSubtitle}>
            Join thousands of happy car buyers and sellers today
          </p>
          <button 
            onClick={() => router.push("/sign-up")}
            style={styles.ctaButton}
          >
            Get Started Free
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.container}>
          <div style={styles.footerContent}>
            <div style={styles.footerSection}>
              <h4 style={styles.footerTitle}>CarMarket</h4>
              <p style={styles.footerText}>
                Your trusted platform for buying and selling cars
              </p>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerTitle}>Quick Links</h4>
              <a href="/browse" style={styles.footerLink}>Browse Cars</a>
              <a href="/sell" style={styles.footerLink}>Sell Car</a>
              <a href="/about" style={styles.footerLink}>About Us</a>
            </div>
            <div style={styles.footerSection}>
              <h4 style={styles.footerTitle}>Support</h4>
              <a href="/help" style={styles.footerLink}>Help Center</a>
              <a href="/contact" style={styles.footerLink}>Contact</a>
              <a href="/terms" style={styles.footerLink}>Terms</a>
            </div>
          </div>
          <div style={styles.footerBottom}>
            <p style={styles.copyright}>
              © 2026 CarMarket. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}

const styles = {
  hero: {
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    padding: "80px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: "600px",
    color: "white",
  },
  heroContent: {
    flex: 1,
    maxWidth: "600px",
  },
  heroTitle: {
    fontSize: "56px",
    fontWeight: "bold",
    marginBottom: "24px",
    lineHeight: "1.2",
  },
  heroSubtitle: {
    fontSize: "20px",
    marginBottom: "40px",
    opacity: 0.9,
  },
  heroButtons: {
    display: "flex",
    gap: "16px",
    flexWrap: "wrap",
  },
  primaryButton: {
    padding: "16px 32px",
    background: "white",
    color: "#667eea",
    border: "none",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  secondaryButton: {
    padding: "16px 32px",
    background: "transparent",
    color: "white",
    border: "2px solid white",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  heroImage: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  carEmoji: {
    fontSize: "200px",
    animation: "float 3s ease-in-out infinite",
  },
  features: {
    padding: "80px 24px",
    background: "white",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
  },
  sectionTitle: {
    fontSize: "42px",
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: "60px",
    color: "#1a202c",
  },
  featuresGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "32px",
  },
  featureCard: {
    padding: "32px",
    background: "#f7fafc",
    borderRadius: "16px",
    textAlign: "center",
    transition: "transform 0.2s",
  },
  featureIcon: {
    fontSize: "48px",
    marginBottom: "16px",
  },
  featureTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "12px",
    color: "#1a202c",
  },
  featureDescription: {
    fontSize: "16px",
    color: "#718096",
    lineHeight: "1.6",
  },
  howItWorks: {
    padding: "80px 24px",
    background: "#f7fafc",
  },
  stepsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "32px",
  },
  step: {
    textAlign: "center",
  },
  stepNumber: {
    width: "60px",
    height: "60px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "28px",
    fontWeight: "bold",
    margin: "0 auto 20px",
  },
  stepTitle: {
    fontSize: "22px",
    fontWeight: "bold",
    marginBottom: "12px",
    color: "#1a202c",
  },
  stepDescription: {
    fontSize: "16px",
    color: "#718096",
    lineHeight: "1.6",
  },
  cta: {
    padding: "80px 24px",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    color: "white",
  },
  ctaContent: {
    textAlign: "center",
    maxWidth: "600px",
    margin: "0 auto",
  },
  ctaTitle: {
    fontSize: "42px",
    fontWeight: "bold",
    marginBottom: "16px",
  },
  ctaSubtitle: {
    fontSize: "20px",
    marginBottom: "40px",
    opacity: 0.9,
  },
  ctaButton: {
    padding: "16px 48px",
    background: "white",
    color: "#667eea",
    border: "none",
    borderRadius: "12px",
    fontSize: "18px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.2s",
  },
  footer: {
    background: "#1a202c",
    color: "white",
    padding: "60px 24px 20px",
  },
  footerContent: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "40px",
    marginBottom: "40px",
  },
  footerSection: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  footerTitle: {
    fontSize: "18px",
    fontWeight: "bold",
    marginBottom: "8px",
  },
  footerText: {
    fontSize: "14px",
    opacity: 0.8,
    lineHeight: "1.6",
  },
  footerLink: {
    fontSize: "14px",
    color: "white",
    textDecoration: "none",
    opacity: 0.8,
    transition: "opacity 0.2s",
  },
  footerBottom: {
    borderTop: "1px solid rgba(255,255,255,0.1)",
    paddingTop: "20px",
    textAlign: "center",
  },
  copyright: {
    fontSize: "14px",
    opacity: 0.6,
  },
};

// Add keyframe animation
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
  `;
  document.head.appendChild(style);
}