import React, { useState } from "react";

export default function TextForm(props) {
  const handleOnchange = (event) => {
    setText(event.target.value);
  };

  const handleUpClick = () => {
    setText(text.toUpperCase());
    props.showAlert("Converted to Uppercase", "success");
  };

  const handleLoClick = () => {
    setText(text.toLowerCase());
    props.showAlert("Converted to Lowercase", "success");
  };

  const handleClearClick = () => {
    setText("  ");
    props.showAlert("Text Cleared", "success");
  };

  const [text, setText] = useState("Enter The Text Here...");

  return (
    <>
      <div
        className={`container text-${props.mode === "dark" ? "light" : "dark"}`}
      >
        <div className="container my-3">
          <h1>Enter the text to analyze</h1>
          <div className="mb-3">
            <textarea
              className="form-control my-3"
              value={text}
              onChange={handleOnchange}
              style={{
                backgroundColor: props.mode === "dark" ? "black" : "white",
                color: props.mode === "dark" ? "white" : "black",
              }}
              id="myBox"
              rows="8"
            ></textarea>
          </div>
          <button className="btn btn-primary mx-2" onClick={handleUpClick}>
            Convert to Uppercase
          </button>
          <button className="btn btn-primary mx-2" onClick={handleLoClick}>
            Convert to Lowercase
          </button>
          <button className="btn btn-primary mx-2" onClick={handleClearClick}>
            Clear Text
          </button>
        </div>
        <div className="container my-3">
          <h2>Your Text Summary</h2>
          <p>        
            {/* {text.split("").length} words and {text.length} characters */}
          </p>
          <p>{0.008 * text.split("").length} Minutes read</p>
          <h2>Text Preview</h2>
          <p>{text}</p>
        </div> 
      </div>
    </>
  );
}
