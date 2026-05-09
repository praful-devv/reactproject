import React from 'react'


import Cards from './components/cards';
import User from './components/user';

const App = () => {
const arr = [
  {
    name: "praful",
    age: 22,
    role: " Frontend-Developer",
    profile:
      "https://i.pinimg.com/736x/87/5b/4f/875b4fb82c44a038466807b0dcf884cc.jpg",
  },
  {
    name: "Atul",
    age: 21,
    role: "Backend-Developer",
    profile:
      "https://i.pinimg.com/1200x/69/78/19/69781905dd57ba144ab71ca4271ab294.jpg",
  },
  {
    name: "Vikram",
    age: 21,
    role: "FullStack-Developer",
    profile:
      "https://i.pinimg.com/1200x/70/38/80/703880553b7883b4122c551581d43927.jpggit ",
  },
];

  return (
    <div className="parent">
     {arr.map((elem)=>{
     return <Cards Details={elem} />
     })}

   
  
    </div>
  );
}

export default App