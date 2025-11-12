import React,{useEffect, useState} from "react";
import "./style.css";
// https://jsonplaceholder.typicode.com/users
export default function App() {

const [users, setUsers] = useState([]);
const [searchKey, setSearchKey] = useState('');
const [filteredUsers, setFilteredUsers] = useState([]);
useEffect(()=>{

  fetch('https://jsonplaceholder.typicode.com/users').then((res)=>{
    return res.json();
  }).then((res)=>{
    console.log('res',res);
    setUsers(res)
  }).catch((error)=>{
    console.log('error',error);
  })

},[])

useEffect(()=>{

  const filterlList = users.filter((item)=>{
return  item.name.includes(searchKey);
  })
setFilteredUsers(filterlList)
},[searchKey, users])


  return (
    <div>
      <h1>Hello StackBlitz!</h1>
      <p>Start editing to see some magic happen :)</p>
      Search <input value={searchKey} onChange={(event)=>{
 
 setSearchKey(event.target.value);
      }}/>
<div>
  {filteredUsers && filteredUsers.map((user)=>{
    return <li key={user.id}> {user.name} </li>
  })}
</div>


    </div>
  );
}
