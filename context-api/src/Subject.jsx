import React, { useContext } from 'react'
import { SubjectContext } from './ContextData';

const Subject = () => {
    const subjectText = useContext(SubjectContext);
  return (
  
    <div style={{backgroundColor:'red', padding:"10px"}}>
      subject compoment : {subjectText}
    </div>
  )
}

export default Subject