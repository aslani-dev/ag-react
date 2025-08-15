import { AppProvider } from "@/providers/AppProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { Tickets } from "../Tickets//Tickets";

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppProvider>
        <main
          dir="rtl"
          className="h-full w-full flex items-center justify-center"
        >
          <Toaster dir="rtl" position="bottom-left" duration={2500} />
          <Tickets />
        </main>
      </AppProvider>
    </QueryClientProvider>
  );
}

export default App;
