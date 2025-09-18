import React, { Suspense } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "antd/dist/reset.css";
import "./index.css";
import App from "./App";
import ErrBoundaries from "./components/err/ErrBoundries";
import Skeletons from "./utils/Skeletons";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <ErrBoundaries>
        <Suspense fallback={<Skeletons />}>
          <App />
        </Suspense>
        </ErrBoundaries>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>
);
