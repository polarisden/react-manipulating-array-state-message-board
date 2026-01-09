import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState([
    {
      id: crypto.randomUUID(),
      text: "Hello all ! This is first message.",
    },
  ]);

  const [inputValue, setInputValue] = useState("");

  const handleInput = (e) => {
    setInputValue(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMessage = {
      id: crypto.randomUUID(),
      text: inputValue,
    };
    setMessage([...message, newMessage]);
    setInputValue("");
  };

  const handleDelete = (id) => {
    setMessage(message.filter((msg) => msg.id !== id));
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={inputValue}
            onChange={handleInput}
          />
        </label>
        <button className="submit-message-button" onClick={handleSubmit}>
          Submit
        </button>
      </div>
      <div className="board">
        {message.map((msg) => (
          <div key={msg.id} className="message">
            <h1>{msg.text}</h1>
            <button
              onClick={() => handleDelete(msg.id)}
              className="delete-button"
            >
              x
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
