import React, { useMemo } from 'react'

export default function UserList() {
    const users = [
        { id: 1, name: "Quang", age: 18 },
        { id: 2, name: "Hưng", age: 19 },
        { id: 3, name: "Huy", age: 20 },
    ]

    const filterUser = useMemo(() => {
        return users.filter(user => user.age > 18)
    }, [users])
  return (
    <div>
        {filterUser.map((user) => (
            <p key={user.id}>{user.name}</p>
        ))}
    </div>
  )
}
