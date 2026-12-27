import { type Components } from "../../../../components/Documentation"

export const ExjsSessions: Components[] = [
    {
        title: 'What is Sessions?', definitions: [
            'Sessions are server-side storage mechanisms that allow stateless HTTP servers to remember user data across multiple requests.',
            'Instead of sending all user data back and forth, the server sends a unique, encrypted Session ID to the client\'s cookie.',
            'When the client returns, the server uses this ID to recall the user\'s data.'
        ]
    }
]