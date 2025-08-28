import React, { useReducer } from 'react'

type Action = {type: "input", payload: string}

const reducer = (state: string, action: Action) => {
    switch(action.type){
        case "input":
            return action.payload
        default:
            return state
    }
}



export default function InputText() {
    const [input, dispatch] = useReducer(reducer, "");

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({type: "input", payload: event.target.value})
    }


  return (
    <div>
        <h1>{input}</h1>
        <input onChange={handleInput} type="text" />
    </div>
  )
}
