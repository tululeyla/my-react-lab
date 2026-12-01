import ProfileCard from "./ProfileCard";
import { useState } from "react";
export default function App(){
  const [ searchQuery, setSearchQuery] = useState('');
  const [ name, setName] = useState("");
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
const [profileData, setProfileData] = useState(profile);

  const filteredProfile = profileData.filter(user => user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.role.toLowerCase().includes(searchQuery.toLowerCase())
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
      <form action = "#"
      onSubmit = {(e) => {
        e.preventDefault();
        name.trim() === "" || role.trim() === "" || location.trim() === "" ? alert("Please fill all the fields") :  
        setProfileData(prev => [...prev, {id: Date.now(), name, role, location}]);
        setName("");
        setRole("");
        setLocation("");
      }}
      >
        <label>name</label>
        <input type="text" value={name} 
        onChange={(e) => setName(e.target.value)}
        />
        <label>role</label>
        <input type="text" value={role} 
        onChange={(e) => setRole(e.target.value)}
        />
        <label>location</label>
        <input type="text" value={location} 
        onChange={(e) => setLocation(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </main>
  );
}