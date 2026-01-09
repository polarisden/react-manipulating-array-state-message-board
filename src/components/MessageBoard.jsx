import { useState } from "react";

function MessageBoard() {
  const [inputMessage, setInputMessage] = useState("");
  const [messages, setMessages] = useState([
    "Hello all ! This is first message.",
  ]);

  const handleAddMessage = (event) => {
    event.preventDefault();
    setMessages([...messages, inputMessage]);
    setInputMessage("");
  };

  const handleDeleteMessage = (messsageIndex) => {
    const newMessage = messages.filter(
      (item, index) => index !== messsageIndex
    );
    setMessages(newMessage);
  };

  return (
    <div className="app-wrapper">
      <h1 class="app-title">Message board</h1>
      <form class="message-input-container" onSubmit={handleAddMessage}>
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            onChange={(e) => setInputMessage(e.target.value)}
            value={inputMessage}
          />
        </label>
        <button className="submit-message-button" type="submit">
          Submit
        </button>
      </form>

      <div class="board">
        {messages.map((message, index) => {
          return (
            <div key={index} className="message">
              <h1>{message}</h1>
              <button
                className="delete-button"
                onClick={() => handleDeleteMessage(index)}
              >
                x
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default MessageBoard;
