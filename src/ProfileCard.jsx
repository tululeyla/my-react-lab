 import { useState } from "react";

 export default function ProfileCard({name,role,location}){
const [ endorsed , setEndorsed] = useState(false);


return (

<div>

<h1>{name}</h1>

<p>{role}</p>

<p>{location}</p>
<button 
onClick={() =>
  setEndorsed(prev => !prev)
}
>{endorsed ? "Endorsed" : "Endorse"}</button>
</div>

)

}