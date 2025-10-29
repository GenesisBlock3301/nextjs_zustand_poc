'use client';

import React, {useState} from 'react'
import {useUserStore} from "@/store/userStore";
import {useRouter} from "next/navigation";

const CreateUserPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const {addUser, users } = useUserStore();
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newUser = { id: users.length + 1, name, email };
        addUser(newUser);
        router.push('/users');
    }
    return (
        <div>
            <h1>Create user</h1>
            <p>----------------------</p>
            <form onSubmit={handleSubmit}>
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
                <button onClick={handleSubmit}>Submit</button>
            </form>
        </div>
    )
}
export default CreateUserPage;