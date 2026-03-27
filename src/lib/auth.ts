import { Lucia, type SessionCookieOptions } from "lucia";
import { D1Adapter } from "@lucia-auth/adapter-sqlite";

export interface DatabaseUser {
  id: string;
  name: string;
  email: string;
  hashed_password: string | null;
  image: string | null;
  role: "user" | "admin";
}

declare module "lucia" {
  interface Register {
    Lucia: ReturnType<typeof createAuth>;
    DatabaseUserAttributes: Omit<DatabaseUser, "id">;
  }
}

export function createAuth(d1: D1Database) {
  const adapter = new D1Adapter(d1, {
    user: "users",
    session: "sessions",
  });

  return new Lucia(adapter, {
    sessionCookie: {
      name: "session",
      expires: false,
      attributes: {
        secure: true,
        sameSite: "lax",
      },
    } satisfies SessionCookieOptions,

    getUserAttributes: (attributes) => ({
      name: attributes.name,
      email: attributes.email,
      image: attributes.image,
      role: attributes.role,
    }),
  });
}

export function getAuth() {
  const { getCloudflareContext } = require("@opennextjs/cloudflare");
  const ctx = getCloudflareContext({ async: false });
  return createAuth(ctx.env.DB as D1Database);
}
