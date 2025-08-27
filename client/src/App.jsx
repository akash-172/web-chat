import { Loader } from "lucide-react";
import { useAuth } from "./hooks/useAuth";
import ChatPage from "./pages/ChatPage";
import { SocketProvider } from "./providers/SocketProvider";
import AuthenticationPage from "./pages/AuthenticationPage";

function App() {
  const { loggedIn } = useAuth();

  if (loggedIn === null) {
    return (
      <div className="flex h-screen w-full justify-center items-center">
        <Loader size={100} className="animate-spin" />
      </div>
    );
  }

  return (
    <>
      {loggedIn ? (
        <SocketProvider>
          <ChatPage />
        </SocketProvider>
      ) : (
        <AuthenticationPage />
      )}
    </>
  );
}

export default App;
