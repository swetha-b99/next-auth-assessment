"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { auth } from "@/lib/firebaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  setPersistence,
} from "firebase/auth";


export default function LoginPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState("");
  const [rememberMe, setRememberMe] = useState(false);


  const evaluateStrength = (pwd) => {
  if (pwd.length < 6) {
    setPasswordStrength("weak");
  } else if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/) && pwd.length >= 8) {
    setPasswordStrength("strong");
  } else {
    setPasswordStrength("medium");
  }
};


  const router = useRouter();

  const handleSubmit = async (e) => {
    
    e.preventDefault();
    setError("");
    

    if (!fullName.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
        
      setLoading(true);
      await setPersistence(
  auth,
  rememberMe ? browserLocalPersistence : browserSessionPersistence
);


      // Try login first
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch {
      // If login fails → register new user
      try {
        const userCred = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        await updateProfile(userCred.user, {
          displayName: fullName,
        });
        router.push("/");
      } catch (registerErr) {
        setError(registerErr.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f7f7f7",
        padding: "20px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "32px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          width: "100%",
          maxWidth: "400px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            marginBottom: "20px",
            fontSize: "24px",
            fontWeight: "bold",
            color: "#333",
          }}
        >
          Welcome Back
        </h2>

        <p style={{ marginBottom: "24px", color: "#666", fontSize: "16px" }}>
          Login or create a new account
        </p>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            width: "100%",
          }}
        >
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              fontSize: "15px",
            }}
          />

          <div style={{ position: "relative" }}>
            {password && (
  <div style={{ marginTop: "6px", height: "6px", borderRadius: "4px", background: "#ddd" }}>
    <div
      style={{
        height: "100%",
        width:
          passwordStrength === "weak"
            ? "33%"
            : passwordStrength === "medium"
            ? "66%"
            : "100%",
        background:
          passwordStrength === "weak"
            ? "red"
            : passwordStrength === "medium"
            ? "orange"
            : "green",
        borderRadius: "4px",
        transition: "width 0.3s ease",
      }}
    ></div>
   
 </div>
  
  

)}

  <input
    type={showPassword ? "text" : "password"}
    placeholder="Password (min 6 characters)"
    value={password}
    onChange={(e) => {
  setPassword(e.target.value);
  evaluateStrength(e.target.value);
}}

    style={{
      padding: "12px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      fontSize: "15px",
      width: "100%",
      paddingRight: "40px",
    }}
  />

  <span
    onClick={() => setShowPassword(!showPassword)}
    style={{
      position: "absolute",
      right: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      cursor: "pointer",
      fontSize: "14px",
      color: "#555",
      userSelect: "none",
    }}
  >
    {showPassword ? "Hide" : "Show"}
  </span>
   <div style={{ display: "flex", alignItems: "center", marginTop: "10px" }}>
  <input
    type="checkbox"
    checked={rememberMe}
    onChange={(e) => setRememberMe(e.target.checked)}
    style={{ marginRight: "8px", cursor: "pointer" }}
  />
  
<label style={{ color: "#555", fontSize: "14px", cursor: "pointer" }}>
    Remember me
  </label></div>
</div>


          <button
            type="submit"
            disabled={loading}
            style={{
              background: "#4A90E2",
              color: "white",
              border: "none",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "16px",
              cursor: "pointer",
              marginTop: "8px",
            }}
          >
            {loading ? "Please wait..." : "Continue"}
          </button>
        </form>

        {error && (
          <p
            style={{
              color: "red",
              marginTop: "16px",
              fontSize: "14px",
            }}
          >
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
