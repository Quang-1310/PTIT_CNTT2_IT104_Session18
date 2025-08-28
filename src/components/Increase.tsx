import React, { useReducer } from 'react'
const initialState = 0

type Action = {type?: "increase", payload?: unknown}

const reducer = (state: number, action: Action) => {
    switch (action.type){
        case "increase":
            return (state += 1)
    }
    return state;
} 

export default function Increase() {
    const [count, dispatch] = useReducer(reducer, initialState);
    const handleIncrease = ():void => {
        dispatch({type: "increase"})
    }
  return (
    <div>
        <p>{count}</p>
        <button onClick={handleIncrease}>Increase</button>
    </div>
  )
}
