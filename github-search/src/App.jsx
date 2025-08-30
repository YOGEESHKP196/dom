import axios from 'axios';
import { useState} from "react";

const App =()=>{
  const [username, setUsername] = useState('');
  const [user, setUser] = useState({});
  const searchgithub = async(name)=>{
    const { data } = await axios.get(`https://api.github.com/users/${name}`);
  console.log(data);
  setUser(data);
  }
  const searchUser = ()=>{
    console.log(username);
  searchgithub(username);
  }
  return(
    <>
    <h1>Github Search</h1>
    <input onChange={(e)=>setUsername(e.target.value)} type="text" placeholder='Search' />
    <button onClick={searchUser}>Search</button>
    <img src={user.avatar_url} alt="" width="100%"/>
    <h2>{user.name}</h2>
    <h2>{user.company}</h2>
    <h2>{user.bio}</h2>
    <h2>{user.location}</h2>
    </>
  )
}
export default App;
