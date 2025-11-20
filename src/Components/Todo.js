import useFetch from "../Hooks/useFetch";
import Error from "./Error";

const Todo = () => {

    const {data, error} = useFetch('https://jsonplaceholder.typicode.com/todos');
     if (error) {
        return <Error />;
    }
    return  (
        <>
            <ul>
                {data.map((user) => (
                    <li key={user.id}>{user.title}</li>
                ))}
            </ul>
        </>
    )
}
export default Todo;