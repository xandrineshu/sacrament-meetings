<<<<<<< HEAD
﻿// auth.config.ts
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const pathname = nextUrl.pathname;

      const isProtectedRoute =
        pathname === '/meetings/new' ||
        /^\/meetings\/[^/]+\/edit\/?$/.test(pathname);

      if (isProtectedRoute) {
        return isLoggedIn;
      }

      if (isLoggedIn && pathname === '/login') {
        return Response.redirect(new URL('/meetings', nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
=======
// auth.config.ts
import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const { pathname } = nextUrl;

            // Protect admin routes: /meetings/new and /meetings/[id]/edit
            const isProtected =
                pathname === '/meetings/new' ||
                /^\/meetings\/[^/]+\/edit$/.test(pathname);

            if (isProtected) {
                if (isLoggedIn) return true;
                return false; // Automatically redirects unauthenticated users to /login
            }

            // Redirect already-signed-in users away from /login
            if (isLoggedIn && pathname === '/login') {
                return Response.redirect(new URL('/meetings', nextUrl));
            }

            return true;
        },
    },
    providers: [], // Configured in auth.ts
} satisfies NextAuthConfig;
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
