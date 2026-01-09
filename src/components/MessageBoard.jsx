import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const handleInputText = (event) => {
    setInputText(event.target.value);
  };

  const addMessage = (event) => {
    event.preventDefault();
    const newMessage = [...messages];
    newMessage.push(inputText);
    setMessages(newMessage);
    setInputText("");
  };

  const deleteMessage = (messageIndex) => {
    const newMessage = [...messages];
    newMessage.splice(messageIndex, 1);
    setMessages(newMessage);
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
            value={inputText}
            onChange={handleInputText}
          />
        </label>
        <button className="submit-message-button" onClick={addMessage}>
          Submit
        </button>
      </div>
      {messages.map((message, index) => (
        <div key={index} className="board">
          <div className="message">
            <h1>{message}</h1>
            <button
              className="delete-button"
              onClick={() => deleteMessage(index)}
            >
              x
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default MessageBoard;
