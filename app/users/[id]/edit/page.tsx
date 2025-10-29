'use client';

import React, {useEffect} from 'react'
import {useParams, useRouter} from "next/navigation";
import {useUserStore} from "@/store/userStore";

const EditUserPage = () => {
    const {id} = useParams();
    const {users, updateUser} = useUserStore();
    const router = useRouter();

    const user = users.find((u) => u.id === Number(id));

    const [name, setName] = React.useState(user?.name || '');
    const [email, setEmail] = React.useState(user?.email || '');

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateUser(Number(id), {name, email});
        router.push('/users');
    }

    return (
        <div>
            <h1>Edit user</h1>
            <form onSubmit={handleSubmit}>
                <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)}/>
                <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)}/>
                <button type="submit">Update</button>
            </form>
        </div>
    )
}
export default EditUserPage;
