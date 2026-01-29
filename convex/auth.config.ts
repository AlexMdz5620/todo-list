import { AuthConfig } from "convex/server";

const domain = process.env.CLERK_JWT_ISSUER_DOMAIN?.trim();

if (!domain) {
  throw new Error(
    "Missing CLERK_JWT_ISSUER_DOMAIN environment variable for Convex auth config.",
  );
}

export default {
  providers: [
    {
      domain,
      applicationID: "convex",
    },
  ],
} satisfies AuthConfig;
