import './App.css'
// import { useReducer, useState, useContext } from 'react';
// import { CountContext } from './CountContext.jsx';
// import CountDisplay from './CountDisplay.jsx';
// function App() {
//   // const [count, setCount] = useState(0);
//   // function handleInc(){
//   //   setCount(count + 1);
//   // }
//   // function handleDec(){
//   //   setCount(count - 1);
//   // }
//   // const [count, dispatch] = useReducer(reducer, 0);
//   // function reducer(state, action) {
//   //   switch (action.type) {
//   //     case 'inc':
//   //       return state + 1;

//   //     case 'dec':
//   //       return state - 1;

//   //     case 'double':
//   //       return state * 2;

//   //     case 'triple':
//   //       return state * 3;

//   //     case 'half':
//   //       return state / 2;

//   //     case 'reset':
//   //       return 0;

//   //     case 'payload':
//   //       return state + action.payload;

//   //     default:
//   //       return state;
//   //   }
//   // }

//   const { count, dispatch } = useContext(CountContext);
//   return (
//     <>
//       <div>
//         <title>Project 3</title>
//         <h2>Project 3</h2>
//       </div>
//       <div>
//         <p>{count}</p>
//         {/* <button onClick={handleInc}>Increase</button>
//         <button onClick={handleDec}>Decrease</button> */}
//         <button onClick={() => dispatch({ type: 'inc' })}>Increase</button>
//         <button onClick={() => dispatch({ type: 'dec' })}>Decrease</button>
//         <button onClick={() => dispatch({ type: 'reset' })}>Reset</button>
//         {/* <CountDisplay count={count} setCount = {setCount}/> */}
//         <CountDisplay count={count} dispatch={dispatch} />
//       </div>
//     </>
//   )
// }

// export default App



import './App.css';
import { useContext, useState } from 'react';
import { CountContext } from './CountContext.jsx';
import CountDisplay from './CountDisplay.jsx';

function App() {

    const { count, dispatch } = useContext(CountContext);
    // const [email, setMail] = useState("");
    // const [password, setPass] = useState("");
    // const [age, setAge] = useState(0);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        age: 0
    })
    function handleChange(e) {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    }
    // function handleMail(e) {
    //     // console.log(e.target.value);
    //     // setMail(e.target.value);

    // }
    // function handlePass(e) {
    //     // console.log(e.target.value);
    //     setPass(e.target.value);
    // }
    function handleSubmit(e) {
        // e.preventDefault();
        // console.log(email);
        // console.log(password);
            e.preventDefault();
            console.log(formData);
    }

    return (
        <>
            <div>
                <h2>Project 3</h2>
            </div>

            <div>
                <p>{count}</p>

                <button onClick={() => dispatch({ type: 'inc' })}>
                    Increase
                </button>

                <button onClick={() => dispatch({ type: 'dec' })}>
                    Decrease
                </button>

                <button onClick={() => dispatch({ type: 'reset' })}>
                    Reset
                </button>

                <CountDisplay />
            </div>
            {/* <div>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="">Email: </label>
                    <input type="email" name="" id="" onChange={handleMail} />
                    <label htmlFor="">Password: </label>
                    <input type="password" onChange={handlePass} />
                    <label htmlFor="">Age</label>
                    <input type="number" name="" id="" min="0" max="70" />
                    <button type="submit">Submit</button>
                </form>
            </div> */}
            <div>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="password">Password:</label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                    <label htmlFor="age">Age:</label>
                    <input
                        type="number"
                        id="age"
                        name="age"
                        value={formData.age}
                        onChange={handleChange}
                        min="0"
                        max="70"
                        required
                    />

                    <button type="submit">Submit</button>
                </form>
            </div>
        </>
    );
}

export default App;