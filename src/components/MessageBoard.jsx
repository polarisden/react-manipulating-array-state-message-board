import { useState } from "react";

function MessageBoard() {
  const [input, setInput] = useState("")
  const [inputData, setInputData] = useState([])

  function handleAddContent(e){
    e.preventDefault()
    const newInputData = [...inputData,input]
    setInputData(newInputData)
    setInput("")
  }

  function handleDelContent(dataIndex){
    console.log("del")
    const newData = inputData.filter((value,index) => dataIndex !== index)
    setInputData(newData)
  }

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <div class="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleAddContent}>Submit</button>
      </div>
      <div class="board">
        {inputData.map((value,index) => 
          <div className="message" key={index}>
            <h1>{value}</h1>
            <button className="delete-button" onClick={() => handleDelContent(index)}>x</button>
          </div> 
        )}
      </div>
    </div>
  );
}

export default MessageBoard;
