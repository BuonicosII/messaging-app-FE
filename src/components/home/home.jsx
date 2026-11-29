import { useLoaderData, Link } from "react-router-dom";
import { useState } from "react";
import CurrentConversation from "../currentConversation/currentConversation";
import Header from "../header/header";
import style from "./home.module.css";

export default function Home() {
  console.log(useLoaderData());
  const user = useLoaderData()[0];
  const userConversations = useLoaderData()[1];
  const [currentConversationId, setCurrentConversationId] = useState(
    userConversations === null || userConversations.length === 0
      ? null
      : userConversations[0].conversationId,
  );

  if (user) {
    return (
      <>
        <Header user={user} />
        <main>
          <div id={style.leftpanel}>
            {!currentConversationId ||
              userConversations.map((conversation) => {
                return (
                  <div
                    className={style.conversationDiv}
                    onClick={() => {
                      setCurrentConversationId(conversation.conversationId);
                    }}
                    key={conversation.id}
                  >
                    {conversation.name ?? conversation.username}
                  </div>
                );
              })}
          </div>
          {!currentConversationId ? (
            <span>Find your friends and start a convo</span>
          ) : (
            <CurrentConversation
              currentConversationId={currentConversationId}
            />
          )}
        </main>
      </>
    );
  } else {
    return (
      <>
        <Link to="/signup">
          <button>Sign up</button>
        </Link>
        or
        <Link to="/login">
          <button>Login</button>
        </Link>
      </>
    );
  }
}
