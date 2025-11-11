import React, { useState } from "react";

function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  const handleLike = () => {
    if (liked) {
      setCount(count - 1);
    } else {
      setCount(count + 1);
    }
    setLiked(!liked);
  };

  return (
    <button
      onClick={handleLike}
      style={{
        backgroundColor: liked ? "#ff4d4d" : "#eee",
        color: liked ? "white" : "black",
        border: "none",
        borderRadius: "10px",
        padding: "10px 20px",
        cursor: "pointer",
        fontSize: "16px",
        transition: "0.3s",
      }}
    >
      {liked ? "❤️ Liked" : "🤍 Like"} ({count})
    </button>
  );
}

export default LikeButton;
