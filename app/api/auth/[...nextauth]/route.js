import NextAuth from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import mongoose from 'mongoose';
import User from "@/models/User";
import Payment from "@/models/Payment";
import connectDb from "@/db/connectDb";
// import AppleProvider from "next-auth/providers/apple";
// import GoogleProvider from "next-auth/providers/google";
// import FacebookProvider from "next-auth/providers/facebook";
// import EmailProvider from "next-auth/providers/email";

export const authOptions = NextAuth({
    providers: [
        GitHubProvider({
            clientId: process.env.GITHUB_ID,
            clientSecret: process.env.GITHUB_SECRET,
        }),
        // AppleProvider({
        //   clientId: process.env.APPLE_ID,
        //   clientSecret: process.env.APPLE_SECRET,
        // }),
        // GoogleProvider({
        //     clientId: process.env.GOOGLE_ID,
        //     clientSecret: process.env.GOOGLE_SECRET,
        // }),
        // FacebookProvider({
        //     clientId: process.env.FACEBOOK_ID,
        //     clientSecret: process.env.FACEBOOK_SECRET,
        // }),
        // EmailProvider({
        //     server: process.env.EMAIL_SERVER,
        //     from: process.env.EMAIL_FROM,
        // }),
    ],
    callbacks: {
        async signIn({ user, account, profile }) {
            if (account.provider === 'github') {
                try {
                    await connectDb();
                    console.log('GitHub profile:', profile); // Debug profile data
                    console.log('User data:', user); // Debug user data

                    // Check if the user already exists
                    const currentUser = await User.findOne({ email: user.email });
                    console.log('Current user:', currentUser);

                    if(!currentUser){
                        // Get username from GitHub profile or fallback to email
                        const username = profile.login || user.name || user.email.split('@')[0];
                        
                        const userData = {
                            email: user.email,
                            username: username,
                            profilepic : user.image
                        };
                        console.log('Creating user with data:', userData); // Debug creation data
                        
                        const newUser = await User.create(userData);
                        // Convert to plain object to see all fields
                        const savedUser = newUser.toObject();
                        console.log('New user created:', savedUser);
                    }
                    return true;
                } catch (error) {
                    console.error('Error in signIn callback:', error);
                    return false;
                }
            }
            return true;
        },
        async session({ session, token }) {
            try {
                await connectDb();
                const dbUser = await User.findOne({ email: session.user.email });
                if (dbUser) {
                    session.user.username = dbUser.username;
                    // Keep both name and username for compatibility
                    session.user.name = dbUser.username;
                }
                return session;
            } catch (error) {
                console.error('Error in session callback:', error);
                return session;
            }
        },
    }
})

export { authOptions as GET, authOptions as POST };