import style from "./header.module.css";
import { Link } from "react-router-dom";
import { useState } from "react";
import DropDownMenu from "./dropDownMenu";

export default function Header({ user }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <header>
        <Link to="/profile">
          <div id={style.userInfo}>
            <img
              src={
                user.avatar !== "" && user.avatar
                  ? user.avatar
                  : "https://cdn.openinary.dev/b/9758b483-0c6e-4833-97cb-8170374437a3/t/w_200,h_200,c_fill/products/clarity--avatar-solid.png"
              }
              alt=""
            />
            <span>{user.username}</span>
          </div>
        </Link>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="36"
          height="36"
          viewBox="0 0 24 24"
          onClick={() => {
            setOpen(!open);
          }}
        >
          {!open ? (
            <path
              fill="none"
              stroke="#fff"
              stroke-linecap="round"
              stroke-width="1.5"
              d="M20 7H4m16 5H4m16 5H4"
            />
          ) : (
            <path
              fill="none"
              stroke="#fff"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M18 6L6 18M6 6l12 12"
            />
          )}
        </svg>
        {!open ? (
          <></>
        ) : (
          <>
            <DropDownMenu />
          </>
        )}
      </header>
    </>
  );
}
