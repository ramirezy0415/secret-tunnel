import { useAuth } from "./AuthContext";

import Entrance from "./Entrance";
import Tablet from "./Tablet";
import Tunnel from "./Tunnel";

export default function App() {
  const { signup, location, authenticate, token } = useAuth();

  if (location === "GATE") return <Entrance signup={signup} />;
  if (location === "TABLET")
    return <Tablet authenticate={authenticate} token={token} />;
  return <Tunnel />;
}
