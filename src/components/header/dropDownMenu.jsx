import style from "./header.module.css";
import { Link } from "react-router-dom";

export default function DropDownMenu() {
  return (
    <div id={style.dropDownMenu}>
      <div>
        <Link to="/">Conversations</Link>
      </div>
      <div>
        <Link to="/profile">My profile</Link>
      </div>
      <div>
        <Link to="/">Contacts</Link>
      </div>
    </div>
  );
}
