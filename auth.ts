// auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsed = z
                    .object({
                        email: z.string().email(),
                        password: z.string().min(6),
                    })
                    .safeParse(credentials);

                if (!parsed.success) return null;

                const { email, password } = parsed.data;
                const expectedEmail = process.env.BISHOPRIC_EMAIL?.trim().toLowerCase();
                const expectedHash = process.env.BISHOPRIC_PASSWORD_HASH;

                if (!expectedEmail || !expectedHash) return null;
                if (email.trim().toLowerCase() !== expectedEmail) return null;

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

