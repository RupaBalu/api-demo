import { useState } from "react";
import User from './User'
import Todo from './Todo'
import Error from './Error'

const Dashboard = () => {

    // const [users, setUser] = useState([]);
    // const [todos, setTodos] = useState([]);
    const [userSelected, setUserSelected] = useState(null);
    // const [error, setError] = useState(false);

    // const fetchUser = () => {
    //     fetch('https://jsonplaceholder.typicode.com/userss')
    //     .then(response => response.json())
    //     .then(data => setUser(data))
    //     .catch((error) => setError(true))
    //     showUserc(true);
    // }

    // note
    // to handle error, .catch alone not enough bcz fetch behaves in this way,
    // we have to manually handle reponse.ok and else part also along with catch
    // wheras in axios it is not the case

    // const fetchUser = () => {
    //     fetch('https://jsonplaceholder.typicode.com/users')
    //     .then(response => {
    //         if(response.ok){
    //             return response.json();
    //         }else{
    //             throw new Error("Error!")
    //         }
    //     })
    //     .then(data => setUser(data))
    //     .catch((error) => setError(true))
    //     showUserc(true);
    // }

    // const fetchTodo = () => {
    //     fetch('https://jsonplaceholder.typicode.com/todos')
    //     .then(response => response.json())
    //     .then(data => setTodos(data));
    //     showUserc(false);
    // }
    // if(error){
    //     return <Error />
    // }
    
    return (
       <>
        <div className="topNav"></div>
        <div className="sub-ctr">
            <button onClick={() => setUserSelected('user')}>User</button>
            <button onClick={() => setUserSelected('todo')}>Todo</button>
        </div>

         <div>
            { userSelected === 'user' && <User /> }
            { userSelected === 'todo' && <Todo /> }
        </div>

       </>
    )
}

export default Dashboard;