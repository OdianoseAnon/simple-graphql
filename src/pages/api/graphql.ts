import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import { resolvers } from "@/GraphQl-f/resolver";
import { typeDefs } from "@/GraphQl-f/schema";
import { NextApiRequest, NextApiHandler, NextApiResponse } from "next";

const server = new ApolloServer({
    resolvers,
    typeDefs
});

const handler = startServerAndCreateNextHandler(server)

const allowCors = (fn: NextApiHandler) =>
    async (req:  NextApiRequest, res: NextApiResponse)  =>{
        res.setHeader("Allow", "POST");
        res.setHeader("Access-Control-Allow-Origin", "*");
        res.setHeader("Access-Control-Allow-Methods", "POST");
        res.setHeader("Access-Control-Allow-Headers", "*");
        res.setHeader("Access-Control-Allow-Credential", "true");

        if(req.method === 'OPTIONS'){
            res.status(200).end();
        }
        return await fn(req, res);
    };

export default allowCors(handler)

