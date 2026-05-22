// auth.js – Better Auth configuration with secure cookie handling and CORS origins
// ------------------------------------------------------------
// Imports
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";
import { decodeProtectedHeader, importJWK, jwtVerify } from "jose";

// ----------------------------------------------------------------
// MongoDB connection (singleton for serverless environments)
const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI is required");
}
const globalForMongo = globalThis;
if (!globalForMongo.__sportNestMongoClient) {
  globalForMongo.__sportNestMongoClient = new MongoClient(uri);
}
const client = globalForMongo.__sportNestMongoClient;
const db = client.db(process.env.MONGODB_DB || undefined);

// ----------------------------------------------------------------
// Google public key caching (per Google docs)
const googleKeysCache = {
  expiresAt: 0,
  keys: [],
};

const getGooglePublicKey = async (kid) => {
  const now = Date.now();
  if (!googleKeysCache.keys.length || googleKeysCache.expiresAt <= now) {
    const response = await fetch("https://www.googleapis.com/oauth2/v3/certs", {
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`Google certs request failed with ${response.status}`);
    }
    const cacheControl = response.headers.get("cache-control") ?? "";
    const maxAgeMatch = cacheControl.match(/max-age=(\d+)/);
    const maxAge = maxAgeMatch ? Number(maxAgeMatch[1]) : 3600;
    const data = await response.json();
    googleKeysCache.keys = data.keys ?? [];
    googleKeysCache.expiresAt = now + maxAge * 1000;
  }
  const jwk = googleKeysCache.keys.find((k) => k.kid === kid);
  if (!jwk) {
    googleKeysCache.expiresAt = 0;
    throw new Error("Matching Google signing key not found");
  }
  return importJWK(jwk, jwk.alg);
};

// ----------------------------------------------------------------
// Google ID token verification helper used by Better Auth
const verifyGoogleIdToken = async (token, nonce) => {
  try {
    const { kid, alg } = decodeProtectedHeader(token);
    if (!kid || !alg) {
      throw new Error("Google token header missing");
    }
    const publicKey = await getGooglePublicKey(kid);
    const { payload } = await jwtVerify(token, publicKey, {
      algorithms: [alg],
      issuer: ["https://accounts.google.com", "accounts.google.com"],
      audience: process.env.GOOGLE_CLIENT_ID,
      maxTokenAge: "1h",
    });
    if (nonce && payload.nonce !== nonce) {
      throw new Error("Nonce mismatch");
    }
    if (!payload.email || payload.email_verified !== true) {
      throw new Error("Email not verified");
    }
    return true;
  } catch (error) {
    console.error("Google ID token verification failed:", error.message);
    return false;
  }
};

// ----------------------------------------------------------------
// Trusted origins for Better Auth – supports env variable, localhost, and Vercel previews
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((o) => o.trim())
  : ["https://sportnest-client-coral.vercel.app", "http://localhost:3000"];
if (!allowedOrigins.includes("http://localhost:3000")) {
  allowedOrigins.push("http://localhost:3000");
}
// Allow any *.vercel.app subdomains (preview deployments)
allowedOrigins.push(/\.vercel\.app$/);

// ----------------------------------------------------------------
// Exported Better Auth instance – all production‑ready settings
export const auth = betterAuth({
  database: mongodbAdapter(db, { client, usePlural: false }),
  secret: process.env.BETTER_AUTH_SECRET,
  baseURL: process.env.BETTER_AUTH_URL,
  trustedOrigins: allowedOrigins,
  emailAndPassword: { enabled: true },
  user: { modelName: "user" },
  session: {
    modelName: "session",
    expiresIn: 60 * 60 * 24 * 7, // 1 week
    updateAge: 60 * 60 * 24, // 1 day
  },
  account: { modelName: "account" },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      verifyIdToken: verifyGoogleIdToken,
    },
  },
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
    defaultCookieAttributes: {
      sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
      secure: process.env.NODE_ENV === "production",
      httpOnly: true,
      path: "/",
    },
  },
});