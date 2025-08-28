import React, { useReducer } from 'react'

type Action = {type: "select", payload: string}

const reducer = (state: string, action: Action) => {
    switch(action.type){
        case "select":
            return action.payload
        default :
            return state
    }
}

export default function InputRadio() {
    const [radio, dispatch] = useReducer(reducer, "Nam")    

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        dispatch({ type: "select", payload: event.target.value });
    };

  return (
    <div>
        <input name='gender' type="radio" value="Nam" checked={radio === "Nam"} onChange={handleChange}/>
        <label htmlFor="">Nam</label><br />
        <input name='gender' type="radio" value="Nữ" checked={radio === "Nữ"} onChange={handleChange}/>
        <label htmlFor="">Nữ</label><br />
        <input name='gender' type="radio" value="Khác" checked={radio === "Khác"} onChange={handleChange}/>
        <label htmlFor="">Khác</label><br />
        <p>Selected gender: {radio}</p>
    </div>
  )
}
