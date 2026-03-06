import { Switch, Route } from "wouter";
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
    <Router />
  );
}

export default App;
