import { useState } from 'react'
import { Button } from 'react-bootstrap';
import Alert from 'react-bootstrap/Alert';

import './App.css'
import Collage from './collage'
import { SubjectContext } from './ContextData';

function App() {
  const [subject, setsubject] = useState();

  return (
    <>
    <div className="bg- text-white" style={{ backgroundColor: 'yellow', color: 'gray' ,padding:'10px'}}>
      <SubjectContext.Provider value={subject}>
        <select value={subject} onChange={(event)=>setsubject(event.target.value)}>
          <option value="">select option</option>
          <option value="histry">histry</option>
          <option value="math">math</option>
          <option value="english">english</option>
        </select>
      context api
      <button onClick={()=>{setsubject('')}}>clear subject</button>
 <Collage/>
</SubjectContext.Provider>
        </div>
    </>
  )
}

export default App
