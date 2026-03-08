import { useEffect, useRef, useState } from "react";
import useAuth from "../../hooks/useAuth";
import io from "socket.io-client";
import useAxios from "../../hooks/useAxios";

const socket = io("http://localhost:5000");

const Chat = () => {
  const { user, loading } = useAuth();
  const axios = useAxios();

  const [messages, setMessages] = useState([]);
  const [adminEmail, setAdminEmail] = useState("");
  const [text, setText] = useState("");

  const scrollRef = useRef();

  /* ⭐ Load Admin Email */
  useEffect(() => {
    axios.get("/admin-email").then((res) => setAdminEmail(res.data.email));
  }, [axios]);

  /* ⭐ Socket Listener */
  useEffect(() => {
    socket.on("receiveMessage", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  /* ⭐ Auto Scroll */
  useEffect(() => {
    scrollRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages]);

  /* ⭐ Send Message */
  const sendMessage = () => {
    if (!text.trim()) return;

    const messageData = {
      senderEmail: user.email,
      senderName: user.displayName || "User",
      message: text,
      time: new Date().toLocaleTimeString(),
    };

    socket.emit("sendMessage", messageData);

    setMessages((prev) => [...prev, messageData]);

    setText("");
  };

  if (loading || !user) return <div className="p-10">Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto bg-white shadow-xl rounded-2xl flex flex-col h-[80vh]">
      <div className="p-4 border-b font-bold">💬 Live Chat</div>

      {/* Message Box */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((msg, index) => {
          const isMe = msg.senderEmail === user.email;

          return (
            <div
              key={index}
              className={`flex ${isMe ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[75%] p-3 rounded-2xl shadow ${
                  isMe ? "bg-green-500 text-white" : "bg-gray-100"
                }`}
              >
                <p className="text-sm">{msg.message}</p>
                <div className="text-[10px] opacity-70 text-right">
                  {msg.time}
                </div>
              </div>
            </div>
          );
        })}

        <div ref={scrollRef} />
      </div>

      {/* Input */}
      <div className="p-3 border-t flex gap-2">
        <input
          className="flex-1 border rounded-full px-4 py-2 outline-none"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button
          onClick={sendMessage}
          className="bg-green-600 text-white px-5 rounded-full"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chat;
