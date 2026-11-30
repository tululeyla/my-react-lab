import ProfileCard from "./ProfileCard";
import { useState } from "react";
export default function App(){
  const [ searchQuery, setSearchQuery] = useState('');
  const [ name, setName] = useState("leyla,nezifa,");
  const [ role, setRole] = useState("");
  const [ location, setLocation] = useState("");
  const profile = [
    {
      id:1,
      name:"Leyla",
      role:"manager",
      location:"Addis Ababa"
    },
     {
      id:2,
      name:"Nezifa",
      role:"programmer",
      location:"Shashemene"
    },
     {
      id:3,
      name:"Sekina",
      role:"tester",
      location:"Arba minch"
    }
  ]
  const filteredProfile = profile.filter(user => user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.role.toLowerCase().includes(searchQuery.toLowerCase())
    )

  return (
    <main style = {{ maxWidth: "600px", margin: "40px auto", fontFamily: "sans-serif" }}>
      <h1>React Practice Lab</h1>
      <p>Ready to build.</p>
      <input 
      value={searchQuery}
      placeholder="Search here..."
      onChange={(e) => setSearchQuery(e.target.value)}
      />
      
      {
       filteredProfile.length === 0 ?<p style = {{ padding: "20px" }}>No match</p>  : filteredProfile.map(pro => (
          <ProfileCard key = {pro.id} name = {pro.name} role = {pro.role} location = {pro.location}/>
        ))
      }
      <form action = "#">
        <label>name</label>
        <input type="text" value={name} />
        <label>role</label>
        <input type="text" value={role} />
        <label>location</label>
        <input type="text" value={location}/>
        <button type="submit">Submit</button>
      </form>
    </main>
  );
}