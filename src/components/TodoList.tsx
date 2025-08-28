import React, { useEffect, useReducer, useState } from "react";

type Action =  {type: "init"; payload: string[]} | {type: "add", payload: string} | {type: "delete", payload: number}

const reducer = (state: string[], action: Action): string[] => {
    switch(action.type){
        case "init": 
            return action.payload
        case "add":
            if(action.payload.trim() === ""){
                return state;
            }    
            return [...state, action.payload]
        case "delete":
            return state.filter((_,index) => index !== action.payload)
        default: 
            return state
        
    }
}


export default function TodoList() {
    const [tasks, dispatch] = useReducer(reducer, JSON.parse(localStorage.getItem("tasks") || "[]"));
    const [task, setTask] = useState("");

    useEffect(() => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }, [tasks]);

    const handleAdd = () => {
        if(task.trim() === ""){
            return
        }
        dispatch({type:"add", payload: task});
        setTask("");
    }

    const handleDelete = (index: number) => {
        const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa công việc này?");
        if (confirmDelete) {
            dispatch({ type: "delete", payload: index });
        }
    }

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTask(event.target.value);
    }

  return (
    <div style={{ width: "300px", margin: "20px auto"}}>
      <div style={{ display: "flex", marginBottom: "10px" }}>
        <input type="text" placeholder="Nhập tên công việc" style={{flex: 1,padding: "8px",border: "1px solid #ccc",borderRadius: "4px", marginRight: "8px"}} value={task} onChange={handleInput}/>
        <button style={{ backgroundColor: "green", color: "white", border: "none", borderRadius: "4px", padding: "8px 12px", cursor: "pointer", }} onClick={handleAdd}> Thêm </button>
      </div>

      <div>
        {tasks.map((task, index) => (
          <div key={index}  style={{ display: "flex",  justifyContent: "space-between",   alignItems: "center",   border: "1px solid #ddd",   padding: "8px",   marginBottom: "5px",   borderRadius: "4px", }} >
            <span>{task}</span>
            <button style={{ backgroundColor: "#d9534f", color: "white", border: "none", borderRadius: "4px", padding: "6px 12px", cursor: "pointer"}} onClick={() => handleDelete(index)}> Xóa </button>
          </div>
        ))}
      </div>
    </div>
  );
}
