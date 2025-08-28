import React, { useCallback, useState } from 'react'

export default function ColorPicker() {
    const [color, setColor] = useState("white")

    const handleChangeColor = useCallback((event:React.ChangeEvent<HTMLInputElement>) => {
        setColor(event.target.value)
    },[])
  return (
    <div>
    <form action="">

    </form>
        <p>Màu người dùng chọn</p>
        <input type="color" onChange={handleChangeColor}/>
        <p>Màu hiển thị</p>
        <p style={{padding:"10px", border:"1px solid black", width:"100px", height:"100px", backgroundColor:color}}></p>
    </div>
  )
}
