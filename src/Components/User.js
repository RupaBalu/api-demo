import useFetch from "../Hooks/useFetch";
import Error from "./Error";

const User = () => {

    const { data , error } = useFetch('https://jsonplaceholder.typicode.com/users');

    if (error) {
        return <Error />;
    }
    return  (
        <>
            <ul>
                {data.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </>
    )
}
export default User;