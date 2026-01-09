import { useState } from "react";

function MessageBoard() {
  const [messages, setMessage] = useState([]);

  const [messageText, setMessageText] = useState("");

  function handleAddMessage(event) {
    event.preventDefault();

    if (messageText === "") return;

    setMessage([...messages, messageText]);
    setMessageText("");
  }

  function handleDeleteMessage(messageIndex) {
    const newMessages = messages.filter(
      (item, index) => index !== messageIndex
    );
    setMessage(newMessages);
  }

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

      <form
        className="message-input-container"
        onSubmit={handleAddMessage}
      >
        <input
          id="message-text"
          name="message-text"
          type="text"
          placeholder="Enter message here"
          value={messageText}
          onChange={(event) => setMessageText(event.target.value)}
        />
        <button className="submit-message-button" type="submit">
          Submit
        </button>
      </form>

      <div className="board">
        {messages.map((item, index) => (
          <div key={index} className="message">
            <h1>{item}</h1>
            <button
              className="delete-button"
              onClick={() => handleDeleteMessage(index)}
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
