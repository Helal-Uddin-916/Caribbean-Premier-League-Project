import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function InpageNavigate({ teams, children }) {
  const [index, setIndex] = useState(0);
  let tabLineRef = useRef();
  let btnRef = useRef();

  function togglebtn(btn, i) {
    let { offsetWidth, offsetLeft } = btn;
    tabLineRef.current.style.width = offsetWidth + "px";
    tabLineRef.current.style.left = offsetLeft + "px";
    setIndex(i);
  }

  useEffect(() => {
    togglebtn(btnRef.current, 0);
  }, []);

  return (
    <div className="w-full">
      <div
        className={
          "bg-blue-800 w-full flex items-end relative " +
          (teams.length > 2
            ? "h-[100px] justify-between"
            : "h-[50px] justify-evenly")
        }
      >
        {teams.length > 2
          ? teams.map(({ path, title }, i) => (
              <Link to={path}>
                <button
                  ref={i == 0 ? btnRef : null}
                  key={i}
                  className={
                    " mr-1 font-bold px-7 py-5 lg:px-16 rounded-xl text-sm hover:bg-gray-200/20 " +
                    (index == i
                      ? "text-white bg-gray-200/20 "
                      : "text-gray-200")
                  }
                  onClick={(e) => togglebtn(e.target, i)}
                >
                  {title}
                </button>
              </Link>
            ))
          : teams.map((data, i) => (
              <button
                ref={i == 0 ? btnRef : null}
                key={i}
                className={
                  " h-[50px] mr-1 font-bold px-7 w-[50%] py-5 lg:px-16 rounded-xl text-sm hover:bg-gray-200/20 " +
                  (index == i ? "text-white bg-gray-200/20 " : "text-gray-200")
                }
                onClick={(e) => togglebtn(e.target, i)}
              >
                {data}
              </button>
            ))}

        <hr
          ref={tabLineRef}
          className="border-white absolute border-2 duration-500"
        />
      </div>
      {teams.length > 2 ? "" : children[index]}
    </div>
  );
}

export default InpageNavigate;
