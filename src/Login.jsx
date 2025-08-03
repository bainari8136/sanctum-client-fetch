//import axios from "axios";
import { useState } from "react";

export default function Login(){

    const [formData,setFormData]=useState({
        email:'',
        password:''
    });
    const [data,setData]=useState('');
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit=async(e)=>{

         e.preventDefault();

         try {

           
           const response=await fetch('http://localhost:8000/api/login',{
             method:'POST',
             headers:{ 'Content-Type':'application/json'},
             body:JSON.stringify(formData),
          
           });

            //localStorage.setItem('sanctum_token',response.data.token)
            const data=await response.json();
            localStorage.setItem('sanctum_token',data.token);
           //console.log(response.data.token)
           console.log(data)

         }catch(error){
            console.log(error);
         }

    }


    const fetchData=async()=>{

        try{
            
            const token=localStorage.getItem('sanctum_token');

            const response=await fetch("http://localhost:8000/api/user",{
                headers:{
                    'Authorization':`Bearer ${token}`,
                }
            }); 
            
            const data=await response.json();
            console.log(data);
            setData(data.name);
        }
        catch(error){
            console.log(error)
        }
    };
    return (
        <form onSubmit={handleSubmit}>
           <input 
           type="email"
           name="email"
           value={formData.email}
           onChange={handleChange}/>

           <input 
           type="password"
           name="password"
           value={formData.password}
           onChange={handleChange}/>

           <button type="submit">Login</button>
           <button type="button" onClick={fetchData}>click</button>
           <p>data :{data}</p>
        </form>
    );
}