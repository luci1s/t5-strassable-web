import { createAuthClient } from "better-auth/react"
import {adminClient, usernameClient} from "better-auth/client/plugins";

export const authClient = createAuthClient({
    baseURL: 'http://localhost:8000',
    basePath: 'auth',
    plugins: [
        adminClient(),
        usernameClient(),
    ],
    $InferAuth: {
        advanced: {
            disableOriginCheck: true,
        },
        user: {
            additionalFields: {
                role: {
                    type: "string",
                    returned: true,
                },
            },
        },
    },
})
