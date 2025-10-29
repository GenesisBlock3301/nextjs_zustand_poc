'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import {useUserStore} from "@/store/userStore";

const UsersPage = ()=> {
    const users = useUserStore((state) => state.users);
    const fetchUsers = useUserStore((state)=> state.fetchUsers)
    const deleteUser = useUserStore((state)=> state.deleteUser)

    useEffect(() => {
        if(users.length == 0){
            fetchUsers()
        }
    }, [users.length, fetchUsers]);
    console.log("updated users", users);

    return (
        <div>
            <h1>Users</h1>
            <p>---------------</p>
            <Link href="/users/create">Add User</Link>
            <p>-----------------</p>
            <ul>
                {users.map((user) => (
                    <li key={user.id}>
                        <Link href={`/users/${user.id}`}>{user.name}</Link>
                        {' | '}
                        <Link href={`/users/${user.id}/edit`}>Edit</Link>
                        {' | '}
                        <button onClick={() => deleteUser(user.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
}
export default UsersPage;