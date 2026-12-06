/** The tRPC server's port; Vite's proxy reads it too. Override with the PORT env var. */
export const SERVER_PORT = Number(process.env.PORT ?? 4747);
