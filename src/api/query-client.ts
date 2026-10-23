import { QueryClient } from "@tanstack/react-query";

// Shared by React (QueryClientProvider in root.tsx) and route loaders
export const queryClient = new QueryClient();
