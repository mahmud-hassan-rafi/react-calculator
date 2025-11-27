import { useState } from "react";

export default function ToggleTheme() {
  let body = document.querySelector("body");

  // styles section start from here
  const toggleStylesDayMode = {
    display: "flex",
    alignItems: "center",
    height: "30px",
    width: "65px",
    borderRadius: "50px",
    border: "1px solid #222",
    cursor: "pointer",
    marginLeft: "auto",
  };

  const toggleStylesDarkMode = {
    display: "flex",
    alignItems: "center",
    height: "30px",
    width: "65px",
    borderRadius: "50px",
    border: "1px solid #fff",
    cursor: "pointer",
    marginLeft: "auto",
  };

  const lightMode = {
    height: "90%",
    width: "40%",
    borderRadius: "50%",
    backgroundColor: "coral",
    transform: "translateX(8%)",
    transition: "transform 0.4s, background-color 0.1s, color 0.1s",
    color: "white",
    textAlign: "center",
  };

  const darkMode = {
    height: "90%",
    width: "40%",
    borderRadius: "50%",
    backgroundColor: "#fff",
    margin: "auto 3px",
    transform: "translateX(130%)",
    transition: "transform 0.4s, background-color 0.4s, color 0.2s",
    color: "black",
    textAlign: "center",
  };
  // styles section end from here

  let [mode, setMode] = useState(true);
  function toggle() {
    setMode(!mode);
    body.style.transition = "background-color 0.3s";
    mode
      ? (body.style.backgroundColor = "#222")
      : (body.style.backgroundColor = "rgba(256, 256, 256, 0.9)");
  }

  return (
    <div
      style={mode ? toggleStylesDayMode : toggleStylesDarkMode}
      onClick={toggle}
    >
      <span style={mode ? lightMode : darkMode}>{mode ? "D" : "N"}</span>
    </div>
  );
}
