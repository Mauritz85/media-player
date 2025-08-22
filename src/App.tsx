import { Header } from "./components/Header/Header";
import { Main } from "./components/Main/Main";
import { PlayerProvider } from "./context/PlayerContext";

function App() {
  return (
    <PlayerProvider>
      <Header />
      <Main />
    </PlayerProvider>
  );
}

export default App;
