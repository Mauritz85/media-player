import { Header } from "./components/Header";
import { Main } from "./components/Main";
import { songs } from "./utilities/mock";

function App() {
  return (
    <>
      <Header />
      <Main songs={songs} />
    </>
  );
}

export default App;
