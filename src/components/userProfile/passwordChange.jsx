import { useState } from "react";
import { useNavigate } from "react-router-dom";
//import style from "./userProfile.module.css";
import PropTypes from "prop-types";

export default function PasswordChange({
  editPwd,
  setEditUsrnm,
  setEditAvtr,
  setEditPwd,
}) {
  const [newPwdPayload, setNewPwdPayload] = useState({});
  const [pwdErrMsg, setPwdErrMsg] = useState();
  const navigate = useNavigate();

  function formUpdate(e) {
    e.preventDefault();

    const newPayload = {
      ...newPwdPayload,
      oldPassword: document.querySelector("#oldPassword").value,
      password: document.querySelector("#password").value,
      passwordConfirm: document.querySelector("#passwordConfirm").value,
    };

    if (pwdErrMsg !== null) {
      setPwdErrMsg(null);
    }

    setNewPwdPayload(newPayload);
  }

  async function formSubmit(e) {
    e.preventDefault();

    if (pwdErrMsg !== null) {
      setPwdErrMsg(null);
    }

    try {
      const json = await fetch(
        `http://${import.meta.env.VITE_BACKEND}/users/password`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${JSON.parse(localStorage.getItem("token"))}`,
          },
          body: JSON.stringify(newPwdPayload),
        },
      );

      const res = await json.json();

      if (Array.isArray(res)) {
        setPwdErrMsg(res[0]);
        console.log(res[0].msg);
      } else {
        setEditUsrnm(false);
        setEditAvtr(false);
        setEditPwd(false);
        navigate("/profile");
      }
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <>
      {!editPwd ? (
        <button
          onClick={() => {
            setEditPwd(!editPwd);
            setEditUsrnm(false);
            setEditAvtr(false);
          }}
        >
          Change Password
        </button>
      ) : (
        <>
          <form id="newPasswordForm">
            <label htmlFor="password">Old Password</label>
            <input
              type="passsword"
              name="oldPassword"
              id="oldPassword"
              onChange={formUpdate}
            />
            <label htmlFor="password">New Password</label>
            <input
              type="password"
              id="password"
              name="password"
              onChange={formUpdate}
            />
            <label htmlFor="passwordConfirm">New Password Confirm</label>
            <input
              type="password"
              id="passwordConfirm"
              name="passwordConfirm"
              onChange={formUpdate}
            />
          </form>
          <button onClick={formSubmit}>Submit</button>
          <button
            onClick={() => {
              setEditPwd(!editPwd);
              setEditUsrnm(false);
              setEditAvtr(false);
            }}
          >
            Cancel
          </button>
        </>
      )}
    </>
  );
}

PasswordChange.PropTypes = {
  editPwd: PropTypes.bool,
  setEditUsrnm: PropTypes.func,
  setEditAvtr: PropTypes.func,
  setEditPwd: PropTypes.func,
};
