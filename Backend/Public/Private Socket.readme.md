sequenceDiagram
    participant Client
    participant Server

    Client->>Server: Connect to /public socket (no auth)
    Server-->>Client: Emits timer/candle events every minute

    Client->>Server: Connect to /private socket (with JWT/cookie)
    Server-->>Client: Authenticates socket
    Server-->>Client: Emits user-specific events (bets, notifications, etc.)