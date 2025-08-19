import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import Register from './Register';
import axios from 'axios';
import  { useState, useEffect} from 'react';

function App() {

  const [data,setdata]=useState([]);
  const getData = async()=>{
    const response=await axios.get("http://localhost:5000/");
    setdata(response.data);
    console.log(response.data);
  }
  useEffect(()=>{
      getData();
  },[]);

  return (
    <div className="App">
      <Register/>
    </div>
  );
}

export default App;


