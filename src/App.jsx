import React, { useCallback, useMemo, useRef } from "react";
import { useState } from "react";
import Recipe from "./Recipe";
import styled from "styled-components";

const App = () => {
  //  const MyH1 = styled.h1`
  // color:white;
  // font-size: 100px;
  // background-color: ${(props) => props.bg};
  // `;
  const c = "red";
  const MyH1 = styled.h1({
    color: "white",
    fontSize: "100px",
    backgroundColor: c,
  });

  const inputRef = useRef();
  console.log(inputRef);
  const WatchHandler = () => {
    if (inputRef.current.value.length < 4) {
      inputRef.current.style.borderBottom = "2px solid tomato";
    } else {
      inputRef.current.style.borderBottom = "2px solid green";
    }
  };

  // const [add, setadd] = useState(0);
  // const [sub, setsub] = useState(99);
  // const ingredients = useCallback(() => {
  //   console.log("Recipe ingredients here");
  // }, [sub]);

  return (
    // <div className="px-[10%] py-10 text-white h-screen w-screen bg-gray-800">
    //   <button
    //     onClick={() => setadd(add + 1)}
    //     className="mr-10 font-black p-2 text-5xl rounded bg-blue-400"
    //   >
    //     {" "}
    //     {add}{" "}
    //   </button>
    //   <button
    //     onClick={() => setsub(sub - 1)}
    //     className="font-black p-2 text-5xl rounded bg-blue-400"
    //   >
    //     {" "}
    //     {sub}{" "}
    //   </button>

    // <br />
    // <br />
    // <Recipe ing={ingredients} />
    // <br />
    // <br />
    // <hr />

    //
    <div className="px-[10%] py-10 text-white h-screen w-screen bg-gray-800">
      <MyH1 bg="tomato">Let's learn useRef</MyH1>
      <h1 className="text-3xl">{import.meta.env.VITE_APP_TIMEPASS}</h1>
      <input
        ref={inputRef}
        type="text"
        placeholder="Enter something..."
        className="my-10 block border-b outline-0 p-2 text-5xl"
      />
      <button onClick={WatchHandler}>See value</button>
    </div>
  );
};

export default App;

// import React, { useMemo } from "react";
// import { useState } from "react";

// const App = () => {
//   const [add, setadd] = useState(0);
//   const [sub, setsub] = useState(99);
//   const product = useMemo(() =>{
//     return add*2;
//   }, [add]);

//   return (
//     <div className="px-[10%] py-10 text-white h-screen w-screen bg-gray-800">
//       <h1 className="mt-10 mb-10 text-6xl">{product}</h1>
//       <div>
//         <button onClick={()=>setadd(add+1)} className="font-black p-2 text-5xl rounded bg-blue-400">
//           {" "}
//           +{" "}
//         </button>
//         <span className="ml-5 text-5xl font-bold">{add}</span>
//         <br />
//         <br />
//         <button onClick={()=> setsub(sub-1)} className="font-black p-2 text-5xl rounded bg-red-400">
//           {" "}
//           -{" "}
//         </button>
//         <span className="ml-5 text-5xl font-bold">{sub}</span>
//       </div>
//     </div>
//   );
// };

// export default App;
