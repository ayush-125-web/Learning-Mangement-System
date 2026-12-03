import {ApolloServer} from '@apollo/server';
import {startStandaloneServer} from '@apollo/server/standalone';
import {typeDefs} from './schema.js';
import {resolver} from './resolver.js';
import {connectDB} from './config/db.js';
import User from './models/users.js';
import { getAuthCookie } from './utiles/cookie.js';
import { verifyToken } from './utiles/jwt.js';

const server=new ApolloServer({
    typeDefs,
    resolvers:resolver
});

const initServer=async()=>{
    await connectDB();

    const {url}=await startStandaloneServer(server,{

       listen:{port:4000},
        context: async ({ req, res }) => {
    
            const token=getAuthCookie(req)
            //console.log(token)
            
            let user = null;

            if (token) {
            try {
                const decoded = verifyToken(token);
                //console.log(decoded)
                user = await User.findById(decoded.userId);
                //console.log(user)
            } catch {
                user = null;
            }
            }

            return { user, res };
        }
    });


    console.log(`Server is running at ${url}`);
}


try{
    await initServer();
}
catch(error){
    console.error('Error starting the server:', error);
}



