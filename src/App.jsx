import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [toggle, setToggle] = useState(false);
  const [count, setCount] = useState(0);

  // 2 arguments:
  //  //  callback fn, of the code you want to run
  //  // (optional) - dependency array, list - when you want to run the code (listener)


  useEffect(
    () => {
    console.log(`Setup Function: Connected to Chat Room`);

    // return keyword signifies a cleanup function
    return ()=>{
      console.log(`CleanUp Function: Disconeccting from Chat room`)
    }

  }, [count]);

  return (
    <>
      <button
        onClick={() => {
          setToggle((t) => !t);
        }}
      >
        Toggle State
      </button>
      <button
        onClick={() => {
          setCount((c) => c + 1);
        }}
      >
        Count is {count}
      </button>
    </>
  );
}

export default App;