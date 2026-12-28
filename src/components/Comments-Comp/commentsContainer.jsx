import React, { useEffect, useState } from "react";
import CommentsForm from "./commentsForm";
import { getCommentsData } from "../../data/comments";
import COMMENTS from "./COMMENTS";

const CommentsContainer = ({ className = "", loggedUserId }) => {
  const [comment, setComment] = useState([]);
  const mainComment = comment.filter((comments) => comments.parent == null);
  const [affectedComment, setaffectedComment] = useState(null);

  useEffect(() => {
    (async () => {
      const commentData = await getCommentsData();
      setComment(commentData);
    })();
  }, []);

  const addComentHandler = (value, parent = null, replyOnUser = null) => {
    const newComment = {
      _id: Math.random().toString(),
      user_id: loggedUserId || "a",
      username: "Mohammad Rezaii",
      des: value,
      post: "1",
      parent,
      replyOnUser,
      createdAt: new Date().toISOString(),
    };
    setComment((currentState) => [newComment, ...currentState]);
    setaffectedComment(null);
  };

  const updateCommentHandler = (value, commentId) => {
    const updatedComment = comment.map((comments) =>
      comments._id === commentId ? { ...comments, des: value } : comments
    );
    setComment(updatedComment);
    setaffectedComment(null);
  };

  const deleteCommentHandler = (commentId) => {
    const updatedComment = comment.filter(
      (comments) => comments._id !== commentId
    );
    setComment(updatedComment);
  };

  const getrepliesHandler = (commentId) => {
    return comment
      .filter((comments) => comments.parent === commentId)
      .sort(
        (a, b) =>
          new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
      );
  };

  return (
    <div className={className}>
      <CommentsForm
        btnLabel="Send"
        formSubmitHandler={(value) => addComentHandler(value)}
      />
      <div className="space-y-4 px-5 mt-5 mb-5">
        {mainComment.map((item) => (
          <COMMENTS
            key={item._id}
            comment={item}
            loggedUserId={loggedUserId}
            affectedComment={affectedComment}
            setaffectedComment={setaffectedComment}
            addComment={addComentHandler}
            updateComment={updateCommentHandler}
            deleteComment={deleteCommentHandler}
            replies={getrepliesHandler(item._id)}
          />
        ))}
      </div>
    </div>
  );
};

export default CommentsContainer;
