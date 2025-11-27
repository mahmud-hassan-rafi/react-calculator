import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import ToggleTheme from "./components/ToggleTheme/ToggleTheme";
import Calculator from "./components/Calculator/Calculator";

function App() {
  return (
    <>
      <ToggleTheme />
      <Calculator />
    </>
  );
}

export default App;
