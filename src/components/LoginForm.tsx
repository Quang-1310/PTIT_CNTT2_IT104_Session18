import React, { useCallback, useState } from 'react'

interface Login{
    email: string,
    password: string
}

export default function LoginForm() {
    const [login, setLogin] = useState<Login>({email: "", password: ""})

    const handleSubmit = useCallback((event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        console.log(login)
    },[login])

    const handleInput = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target
        setLogin((prev) => ({ ...prev, [name]: value }))
    }
  return (
    <div>
        <form onSubmit={handleSubmit} action="">
            <label htmlFor="">Email</label><br />
            <input type="email" name="email" id="" onChange={handleInput}/><br />
            <label htmlFor="">PassWord</label><br />
            <input type="password" name='password' onChange={handleInput}/><br />
            <button type='submit'>Submit</button>
        </form>

    </div>
  )
}
