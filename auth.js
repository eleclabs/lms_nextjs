import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { User } from "./model/user-model";
import bcrypt from 'bcryptjs';
import { authConfig } from "./auth.config";
import { dbConnect } from "./service/mongo";
 
export const {
    handlers: {GET, POST},
    auth,
    signIn,
    signOut,
} = NextAuth({
     ...authConfig,
    providers: [
        CredentialsProvider({
            async authorize(credentials) {
                if (credentials == null) return null; 

        try {
            await dbConnect();
            const user = await User.findOne({email: credentials?.email });
            //console.log(user);

            if (user) {
                const isMatch = await bcrypt.compare(credentials.password, user.password )

                if (isMatch) {
                    return {
                        id: user._id.toString(),
                        email: user.email,
                        name: `${user.firstName} ${user.lastName}`,
                        firstName: user.firstName,
                        lastName: user.lastName,
                        role: user.role,
                        profilePicture: user.profilePicture,
                    };
                } else {
                    console.error("Password Mismatch");
                    return null;
                } 

            } else {
                console.error("User not found");
                return null;
            } 

        } catch (err) {
            console.error(err);
            return null;
        }  

            }
        })

    ]
})
