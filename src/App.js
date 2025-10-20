import logo from './logo.svg';
import './App.css';
import Info from "./components/Info";
import { useState } from "react"; 

function App() {
  // setInfo never used, but this way, we can adjust the state of info
  const [info, setInfo] = useState({
    course: "Fullstack Development - I",
    student_num: "101510305",
    name: "Matthew Macalalad",
    school: "George Brown College",
    city: "Toronto"
  })

  return (
    <div className="App">
      <div className="Outline">
        <img src={logo} className="App-logo" alt="logo" />
        <Info info={info} />
      </div>
    </div>
  );
}

export default App;
