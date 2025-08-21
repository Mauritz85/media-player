import { Header } from "./components/Header/Header";
import { Main } from "./components/Main/Main";
import { tracks } from "./utilities/mock";

function App() {
  return (
    <>
      <Header />
      <Main tracks={tracks} />
    </>
  );
}

export default App;
