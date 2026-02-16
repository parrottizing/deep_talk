import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import Main from "@/pages/Main";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Main} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Router />
      <Toaster />
      <style>{`
        /* Card flip animation */
        .card-container {
          perspective: 1000px;
        }
        
        .card-inner {
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }
        
        .card-inner.flipped {
          transform: rotateY(180deg);
        }
        
        .card-front, .card-back {
          backface-visibility: hidden;
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }
        
        .card-back {
          transform: rotateY(180deg);
        }

        /* Pulse animation for the draw button */
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(42, 171, 238, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(42, 171, 238, 0); }
          100% { box-shadow: 0 0 0 0 rgba(42, 171, 238, 0); }
        }
        
        .pulse {
          animation: pulse 2s infinite;
        }
      `}</style>
    </QueryClientProvider>
  );
}

export default App;
