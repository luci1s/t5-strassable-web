import { createAuthClient } from "better-auth/react"

export const authClient = createAuthClient({
    baseURL: 'http://localhost:8000',
    basePath: 'auth',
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
