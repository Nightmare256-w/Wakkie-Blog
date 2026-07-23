import React, { useState } from "react";
import Postform from "./Postform";

function Floatingbtn({ onPostCreated }) {
  const [showPostForm, setShowPostForm] = useState(false);

  const handleClose = () => setShowPostForm(false);

  return (
    <>
      <button
        type="button"
        title="Add Post"
        className="floating-button"
        onClick={() => setShowPostForm(true)}
        aria-label="Add post"
      >
        +
      </button>
      {showPostForm && (
        <Postform onClose={handleClose} onPostCreated={onPostCreated} />
      )}
    </>
  );
}

export default Floatingbtn;
