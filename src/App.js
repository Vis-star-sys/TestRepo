import "./App.css";
import { useState } from "react";

function App() {
  const [task, setTask] = useState("");
  const [list, setList] = useState([]);

  const addTask = () => {
    setList([...list, task]);
    setTask("");
  };

  const removeTask = (index) => {
    setList(list.filter((_,i) => i !== index));
    setTask("");
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <div style={{ display: "flex", marginBottom: "20px" }}>
        <div className="card">
          <input
            type="text"
            name="list"
            value={task}
            className="input"
            placeholder="Enter Your Task"
            onChange={(e) => setTask(e.target.value)}
          ></input>
          <button className="btn" onClick={addTask}>
            Add Task
          </button>
        </div>
      </div>
      <div className="card" style={{padding: "10px", overflow:"hidden", overflowY:"scroll", scrollbarWidth:"none"}}>
        <div className="fl" style={{display:"flex", height:"100%", width: "100%", justifyContent:"center",}}>
          <ul style={{paddingLeft: 0}}>
            {list.map((item, index) => {
              return (
                <li style={{ listStyle: "none", display:"flex", margin:"20px"}} key={index}>
                  <label className="checkbox" htmlFor={`checkbox${index}`}>
                    <span className="label">{item}</span>
                    <input id={`checkbox${index}`} type="checkbox" />
                    <span className="checkmark"></span>
                  </label>
                  <div className="del" onClick={() => removeTask(index)}>
                    <div>Delete</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
