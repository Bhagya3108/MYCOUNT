
import React, { useEffect ,useState} from 'react'


function Counter() {
    const[count,setCount]=useState(0);
    useEffect(()=>{
        const timer = setInterval(()=>{
            setCount((count)=>count+1);
        },400);
        return()=>clearInterval(timer);
    },[]);

  return (
   <div style={{ textAlign: 'center', marginTop: '50px' }}>
       <h1 style={{fontWeight:'bold',color:'green'}}>Auto Counter</h1>
      < h2 style={{fontSize:'90px',fontWeight:'bold'}}>Count: {count}</h2>
    </div>

  )
}

export default Counter

