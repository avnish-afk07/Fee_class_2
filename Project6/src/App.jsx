import { useState, useEffect } from 'react'
import InfiniteScroll from './InfiniteScroll.jsx';
// function App() {
//   return (
//     <>
//     <h2>P6</h2>
//     <
//   )
// }

function App() {
  const [name, setName] = useState("");
  const [getbyname, setgetbyname] = useState([]);

  const [debouncename, setdebouncename] = useState("");

  useEffect(() => {
    let timer = setTimeout(() => {
      setdebouncename(name);
    }, 780);
    return () => clearTimeout(timer);
  }, [name]);

  useEffect(() => {
    if (name.trim() === "") {
      setgetbyname([]);
      return;
    }
    fetch(`https://dummyjson.com/users/search?q=${debouncename}`)
      .then(res => res.json())
      .then((data) => {
        setgetbyname(data.users);
      });
  }, [debouncename]);

  return (
    <>
      <h1>All Users</h1>
      <input type="text" placeholder='Search name' value={name} onChange={(e) => setName(e.target.value)} />
      <ol>
        {getbyname.map((user) => {
          return (
            <li key={user.id}>
              {user.firstName} {user.lastName}
            </li>
          );
        })}
      </ol>
      <InfiniteScroll />
    </>
  );
}

export default App
