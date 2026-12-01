import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { authConfig } from './auth.config';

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