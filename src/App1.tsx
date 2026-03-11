import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [users,setUsers] = useState<any[]>([]);
    const getUsers = async () => {
    try {
      const response = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(()=>{
    // fetch("https://jsonplaceholder.typicode.com/users")
    // .then((response)=>response.json()) //convert the response to json
    // .then((data)=>{

    //   setUsers(data)
    getUsers();
  }, []);

  return (
      <div>
        <h2>
          user LIst
        </h2>
        {users.map((user)=>(
          <div style={{border:"1px solid black"}}>
            <strong>{user.username}</strong>
            <p>{user.name}</p>
            <em>{user.email}</em>
            <p>{user.address.zipcode}</p>
</div>
        ))}
      </div>
  )
}

export default App
