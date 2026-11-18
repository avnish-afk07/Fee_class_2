import { useSelector } from "react-redux";

function App() {
  const count = useSelector((state) => state.counter.value);

  return (
    <div>
      <h1>App Component</h1>
      <h2>{count}</h2>
    </div>
  );
}

export default App;