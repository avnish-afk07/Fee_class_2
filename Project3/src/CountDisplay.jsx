// // function CountDisplay({ count, setCount }) {
// function CountDisplay({ count, dispatch }) {
//     // function handleDouble(){
//     //     setCount(count * 2);
//     // }
//     return (
//         <>
//             <div>
//                 <h2>Count Display</h2>
//                 <p>{count}</p>
//                 {/* <button onClick={handleDouble}>Double Count</button> */}
//                 <button onClick={() => dispatch({ type: 'double' })}>Double Count</button>
//                 <button onClick={() => dispatch({ type: 'triple' })}>Triple Count</button>
//                 <button onClick={() => dispatch({ type: 'half' })}>Half Count</button>
//                 <button onClick={() => dispatch({ type: 'payload', payload : 10})}>Add Payload</button>
//             </div>
//         </>
//     )
// }
// export default CountDisplay;


import { useContext } from 'react';
import { CountContext } from './CountContext.jsx';

function CountDisplay() {

    const { count, dispatch } = useContext(CountContext);

    return (
        <div>
            <h2>Count Display</h2>

            <p>{count}</p>

            <button onClick={() => dispatch({ type: 'double' })}>
                Double Count
            </button>

            <button onClick={() => dispatch({ type: 'triple' })}>
                Triple Count
            </button>

            <button onClick={() => dispatch({ type: 'half' })}>
                Half Count
            </button>

            <button
                onClick={() =>
                    dispatch({
                        type: 'payload',
                        payload: 10
                    })
                }
            >
                Add Payload
            </button>
        </div>
    );
}

export default CountDisplay;