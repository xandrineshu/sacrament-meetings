<<<<<<< HEAD
﻿import NextAuth from 'next-auth';
=======
// auth.ts
import NextAuth from 'next-auth';
>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';

<<<<<<< HEAD
const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

function getBishopricHash(): string | undefined {
  if (process.env.BISHOPRIC_PASSWORD_HASH_B64) {
    return Buffer.from(process.env.BISHOPRIC_PASSWORD_HASH_B64.trim(), 'base64').toString('utf8');
  }
  return process.env.BISHOPRIC_PASSWORD_HASH?.trim();
}

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET,
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        const email = parsed.data.email.toLowerCase();
        const password = parsed.data.password;

        const expectedEmail = process.env.BISHOPRIC_EMAIL?.trim().toLowerCase();
        const expectedHash = getBishopricHash();

        if (!expectedEmail || !expectedHash || email !== expectedEmail) {
          return null;
        }

        const passwordsMatch = await bcrypt.compare(password, expectedHash);
        if (!passwordsMatch) return null;

        return {
          id: 'bishopric-admin',
          name: 'Muzon Ward Bishopric',
          email: expectedEmail,
        };
      },
    }),
  ],
});
=======
export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                console.log('AUTHORIZE TOP HIT:', typeof credentials, credentials);

                console.log('2. authorize called, credentials keys:', Object.keys(credentials ?? {}));
                console.log('3. env check:', {
                    hasEmail: Boolean(process.env.BISHOPRIC_EMAIL),
                    hasHash: Boolean(process.env.BISHOPRIC_PASSWORD_HASH),
                    hashLen: process.env.BISHOPRIC_PASSWORD_HASH?.length,
                });

                const parsed = z
                    .object({
                        email: z.string().email(),
                        password: z.string().min(6),
                    })
                    .safeParse(credentials);

                if (!parsed.success) {
                    console.log('AUTH FAIL: zod validation', {
                        hasEmail: typeof (credentials as Record<string, unknown>)?.email === 'string',
                        hasPassword: typeof (credentials as Record<string, unknown>)?.password === 'string',
                    });
                    return null;
                }

                const { email, password } = parsed.data;
                const expectedEmail = process.env.BISHOPRIC_EMAIL?.trim().toLowerCase();
                const expectedHash = process.env.BISHOPRIC_PASSWORD_HASH;

                if (!expectedEmail || !expectedHash) {
                    console.log('AUTH FAIL: missing env vars', {
                        hasExpectedEmail: Boolean(expectedEmail),
                        hasExpectedHash: Boolean(expectedHash),
                    });
                    return null;
                }

                if (email.trim().toLowerCase() !== expectedEmail) {
                    console.log('AUTH FAIL: email mismatch', {
                        submittedEmail: email.trim().toLowerCase(),
                        expectedEmail,
                    });
                    return null;
                }

                const passwordsMatch = await bcrypt.compare(password, expectedHash);
                if (!passwordsMatch)
                    return null;

                return {
                    id: 'bishopric-admin',
                    name: 'Muzon Ward Bishopric',
                    email: expectedEmail,
                };
            },
        }),
    ],
});

>>>>>>> efdb1e80443d7935186961cba302abbc965641b2
