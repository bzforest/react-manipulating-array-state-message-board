import { useState } from "react";

function MessageBoard() {
  const [message, setMessage] = useState(["Hello all ! This is first message."]);
  const [inputMessage, setInputMessage] = useState("");

  const handleMessage = (event) => {
    setInputMessage(event.target.value);
  };

  const addMessage = (event) => {
    event.preventDefault();
    const newMessage = [...message];
    newMessage.push(inputMessage);
    setMessage(newMessage);
    setInputMessage("");
  };

  const subMessage = (messageIndex) => {
    const newMessage = [...message];
    newMessage.splice(messageIndex, 1);
    setMessage(newMessage);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

      {/* 1. ย้าย <form> ให้ครอบแค่ส่วน Input ก็พอ (กันปุ่ม Delete ไป Trigger Submit) */}
      <form onSubmit={addMessage}> 
        <div className="message-input-container">
          <label>
            <input
              id="message-text"
              name="message-text"
              type="text"
              placeholder="Enter message here"
              value={inputMessage}
              onChange={handleMessage}
            />
          </label>
          <button className="submit-message-button" type="submit">
            Submit
          </button>
        </div>
      </form>

      <div className="board">
        {/* 2. ลบ <ul> <li> และ <div className="message"> เดิมออก */}
        {/* 3. เริ่มวนลูปตรงนี้เลย */}
        {message.map((msg, index) => {
          return (
            /* 4. สร้างกล่อง message ให้แต่ละข้อความ "ข้างใน" ลูป */
            <div key={index} className="message">
              <h1>{msg}</h1>
              <button
                className="delete-button"
                onClick={() => {
                  subMessage(index);
                }}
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