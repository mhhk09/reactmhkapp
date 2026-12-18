import "./App.css";
import React, { useState } from "react";

//import React from "react";
//import Resturant from "./component/Basics/Resturant";
//import UseState from "./component/Hooks/useState";
//import UseEffect from "./component/Hooks/useEffect";
//import UseReducer from "./component/Hooks/useReducer";
//import Todo from "./component/todoreact/todo.js";
import Navbar from "./component/Navbar";
import TextForm from "./component/TextForm";
import Alert from "./component/Alert";
// import About from "./component/About";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

const App = () => {
  const [mode, setMode] = useState("light");
  const [alert, setAlert] = useState(null);

  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };
  const toggleMode = () => {
    if (mode === "dark") {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    } else {
      setMode("dark");
      document.body.style.backgroundColor = "black";
      showAlert("Dark mode has been enabled", "success");
    }
  };
  return (
    <>
      {/* <Router> */}
        <Navbar
          title="TextUtils"
          // aboutText="About"
          mode={mode}
          toggleMode={toggleMode}
        />
        <Alert alert={alert} />
        <div className="container my-3">
          {/* <Routes>
            <Route exact path="/about" element={<About />} />

            {/* <Route
              exact
              path="/"
              element={<TextForm mode={mode} showAlert={showAlert} />}
            />
          </Routes> */}
          <TextForm mode={mode} showAlert={showAlert} />
        </div>
      {/* </Router> */}
    </>
  );
};

export default App;
