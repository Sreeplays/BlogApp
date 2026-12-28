import React from "react";
import { FiMessageSquare } from "react-icons/fi";
import { FaEdit } from "react-icons/fa";
import { MdDeleteOutline } from "react-icons/md";
import { images, stables } from "../../constants";
import CommentsForm from "./commentsForm";

const COMMENTS = ({
  comment,
  loggedUserId,
  isAdmin = false,
  affectedComment,
  setaffectedComment,
  addComment,
  parentId = null,
  updateComment,
  deleteComment,
  replies = [],
  isSubmitting = false,
}) => {
  const author = comment?.user || {};
  const authorId = author._id || null;
  const isUserLogged = Boolean(loggedUserId);
  const isOwner = isUserLogged && authorId && loggedUserId === authorId;
  const canDelete = isOwner || (isUserLogged && isAdmin);

  const isReplying =
    affectedComment?.type === "replying" &&
    affectedComment?._id === comment._id;
  const isEditing =
    affectedComment?.type === "editing" &&
    affectedComment?._id === comment._id;

  const repliedParentId = parentId || comment._id;
  const repliedUserId = authorId;
  const avatarSrc = author.avatar
    ? stables.getProfilePicUrl(author.avatar)
    : images.sampleUserImage;

  return (
    <div className="flex flex-nowrap items-start p-3 md:p-4 rounded-xl bg-[#F2F4F5] gap-x-3">
      <img
        src={avatarSrc}
        alt={author.name || "Commenter"}
        className="w-9 h-9 object-cover rounded-full shrink-0"
      />
      <div className="flex-1 min-w-0 flex flex-col">
        <h4 className="text-dark-hard text-xs md:text-sm font-semibold">
          {author.name || "Anonymous"}
        </h4>
        {comment?.createdAt && (
          <span className="text-xs text-dark-light italic">
            {new Date(comment.createdAt).toLocaleString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        )}
        {!isEditing && (
          <p className="text-dark-light text-xs md:text-xm font-opensans mt-2 mb-2 break-words">
            {comment.desc}
          </p>
        )}

        {isEditing && (
          <CommentsForm
            btnLabel="Update"
            loading={isSubmitting}
            formSubmitHandler={(value) => updateComment(value, comment._id)}
            formCancelHandler={() => setaffectedComment(null)}
            initialText={comment.desc}
          />
        )}

        <div className="flex items-center gap-x-4 mt-2 mb-2 text-dark-light font-roboto text-xs md:text-sm">
          {isUserLogged && !parentId && (
            <button
              type="button"
              className="flex items-center space-x-1.5 hover:text-primary transition-colors"
              onClick={() =>
                setaffectedComment({ type: "replying", _id: comment._id })
              }
            >
              <FiMessageSquare className="w-3.5 h-auto" />
              <span>Reply</span>
            </button>
          )}
          {isOwner && (
            <button
              type="button"
              className="flex items-center space-x-1.5 hover:text-primary transition-colors"
              onClick={() =>
                setaffectedComment({ type: "editing", _id: comment._id })
              }
            >
              <FaEdit className="w-3.5 h-auto" />
              <span>Edit</span>
            </button>
          )}
          {canDelete && (
            <button
              type="button"
              className="flex items-center space-x-1.5 hover:text-red-500 transition-colors"
              onClick={() => deleteComment(comment._id)}
            >
              <MdDeleteOutline className="w-4 h-auto" />
              <span>Delete</span>
            </button>
          )}
        </div>

        {isReplying && (
          <CommentsForm
            btnLabel="Submit"
            loading={isSubmitting}
            formSubmitHandler={(value) =>
              addComment(value, repliedParentId, repliedUserId)
            }
            formCancelHandler={() => setaffectedComment(null)}
          />
        )}

        {replies.length > 0 && (
          <div className="mt-3 space-y-3 border-l-2 border-gray-300 pl-3">
            {replies.map((reply) => (
              <COMMENTS
                key={reply._id}
                comment={reply}
                loggedUserId={loggedUserId}
                isAdmin={isAdmin}
                affectedComment={affectedComment}
                setaffectedComment={setaffectedComment}
                addComment={addComment}
                deleteComment={deleteComment}
                replies={[]}
                updateComment={updateComment}
                parentId={comment._id}
                isSubmitting={isSubmitting}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default COMMENTS;
