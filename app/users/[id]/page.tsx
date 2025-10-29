import {useParams} from "next/navigation";
import {useUserStore} from "@/store/userStore";


const UserPage = () =>{
    const {id} = useParams();
    const {users} = useUserStore();
    const user = users.find((s) => s.id === Number(id));

    if(!user) return <p>No such user found</p>;
    return (
        <div>
            <h1>{user.name}</h1>
            <p>Email: {user.email}</p>
        </div>
    )
}
export default UserPage