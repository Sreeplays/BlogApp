import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import CommentsForm from "./commentsForm";
import COMMENTS from "./COMMENTS";
import ConfirmationModal from "../ConfirmationModal";
import ErrorHandler from "../ErrorHandler";
import {
  createComment,
  deleteComment,
  getCommentsByPost,
  updateComment,
} from "../../services/index/comments";

const CommentsContainer = ({
  className = "",
  slug,
  loggedUserId,
  isAdmin = false,
}) => {
  const queryClient = useQueryClient();
  const [affectedComment, setAffectedComment] = useState(null);
  const [pendingDeleteId, setPendingDeleteId] = useState(null);

  const queryKey = ["comments", slug];

  const {
    data: comments = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey,
    queryFn: () => getCommentsByPost({ slug }),
    enabled: Boolean(slug),
  });

  const { mutate: addMutate, isPending: isAdding } = useMutation({
    mutationFn: ({ desc, parent = null, replyOnUser = null }) =>
      createComment({ desc, slug, parent, replyOnUser }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      setAffectedComment(null);
      toast.success("Comment posted!");
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: updateMutate, isPending: isUpdating } = useMutation({
    mutationFn: ({ commentId, desc }) => updateComment({ commentId, desc }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      setAffectedComment(null);
      toast.success("Comment updated");
    },
    onError: (err) => toast.error(err.message),
  });

  const { mutate: deleteMutate, isPending: isDeleting } = useMutation({
    mutationFn: ({ commentId }) => deleteComment({ commentId }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey });
      setPendingDeleteId(null);
      toast.success("Comment deleted");
    },
    onError: (err) => {
      setPendingDeleteId(null);
      toast.error(err.message);
    },
  });

  const commentList = Array.isArray(comments) ? comments : [];
  const modalRoot = document.getElementById("confirmationModal");

  return (
    <div className={className}>
      {modalRoot &&
        createPortal(
          <ConfirmationModal
            isOpen={Boolean(pendingDeleteId)}
            title="Delete Comment"
            message="Are you sure you want to delete this comment? Any replies to it will also be removed."
            onCancel={() => setPendingDeleteId(null)}
            onConfirm={() => {
              if (pendingDeleteId) {
                deleteMutate({ commentId: pendingDeleteId });
              }
            }}
          />,
          modalRoot
        )}

      <h2 className="text-xl font-bold font-roboto text-dark-hard mb-3">
        Comments ({commentList.length})
      </h2>

      {loggedUserId ? (
        <CommentsForm
          btnLabel={isAdding ? "Posting..." : "Send"}
          loading={isAdding}
          formSubmitHandler={(value) => addMutate({ desc: value })}
        />
      ) : (
        <div className="rounded-xl bg-slate-100 border border-gray-200 p-4 text-sm text-dark-light mb-5">
          <Link to="/login" className="text-primary font-semibold hover:underline">
            Log in
          </Link>{" "}
          to join the conversation.
        </div>
      )}

      <div className="space-y-4 px-1 md:px-3 mt-5 mb-5">
        {isLoading ? (
          <div className="space-y-3">
            <div className="h-20 skeleton rounded-xl" />
            <div className="h-20 skeleton rounded-xl" />
          </div>
        ) : isError ? (
          <ErrorHandler message={error?.message || "Could not load comments."} />
        ) : commentList.length === 0 ? (
          <p className="text-sm text-dark-light italic py-4">
            No comments yet. Be the first to share your thoughts!
          </p>
        ) : (
          commentList.map((item) => (
            <COMMENTS
              key={item._id}
              comment={item}
              loggedUserId={loggedUserId}
              isAdmin={isAdmin}
              affectedComment={affectedComment}
              setaffectedComment={setAffectedComment}
              addComment={(value, parent, replyOnUser) =>
                addMutate({ desc: value, parent, replyOnUser })
              }
              updateComment={(value, commentId) =>
                updateMutate({ commentId, desc: value })
              }
              deleteComment={(commentId) => setPendingDeleteId(commentId)}
              replies={Array.isArray(item.replies) ? item.replies : []}
              isSubmitting={isAdding || isUpdating || isDeleting}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default CommentsContainer;
