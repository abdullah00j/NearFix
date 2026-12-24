import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Amplify } from "aws-amplify";

import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { queryClient } from "./lib/queryClient.ts";

const outputs = import.meta.glob("../amplify_outputs.json", {
  eager: true,
  import: "default",
})["../amplify_outputs.json"] as
  Parameters<typeof Amplify.configure>[0] | undefined;
if (outputs) Amplify.configure(outputs);
createRoot(document.getElementById("root")!).render(
  outputs ? (
    <QueryClientProvider client={queryClient}>
      <App />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  ) : (
    <main style={{ padding: 24, fontFamily: "sans-serif" }}>
      <h1>NearFix backend configuration required</h1>
      <p>
        Use the generated development amplify_outputs.json in the project root
        before running live tests.
      </p>
    </main>
  ),
);
