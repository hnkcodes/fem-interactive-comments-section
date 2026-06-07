let state = {};

const resetBtn = document.querySelector(".reset");
resetBtn.addEventListener("click", () => {
  localStorage.removeItem("comment");
  init();
});

const storeState = function (state) {
  console.log(state);
  return localStorage.setItem("comment", JSON.stringify(state));
};

const deleteState = function () {
  localStorage.removeItem("comment");
};

const postContainer = document.querySelector(".post-container");

const getTimeAgo = function (comment) {
  if (typeof comment.createdAt === "string") return comment.createdAt;

  const currentTimeStamp = Date.now();
  const timeGap = currentTimeStamp - comment.createdAt;

  if (timeGap > 365 * 24 * 60 * 60 * 1000) {
    return Math.floor(timeGap / (365 * 24 * 60 * 60 * 1000)) + " years ago";
  } else if (timeGap > 30 * 24 * 60 * 60 * 1000) {
    return Math.floor(timeGap / (30 * 24 * 60 * 60 * 1000)) + " months ago";
  } else if (timeGap > 24 * 60 * 60 * 1000) {
    return Math.floor(timeGap / (24 * 60 * 60 * 1000)) + " days ago";
  } else if (timeGap > 60 * 60 * 1000) {
    return Math.floor(timeGap / (60 * 60 * 1000)) + " hours ago";
  } else if (timeGap > 60 * 1000) {
    return Math.floor(timeGap / (60 * 1000)) + " mins ago";
  } else {
    return "now";
  }
};

const generatePostMarkup = function (comments) {
  const markup = comments
    .map((comment) => {
      const post = createPostMarkup(comment);
      const replies = createReplyMarkup(comment);

      return post + replies;
    })
    .join("");
  // console.log(markup);
  return markup;
};

const createPostMarkup = function (comment) {
  const diffTime = getTimeAgo(comment);

  return `
        
        <div class="post-medium-container">
        <div class="post-box post-grid post-original" id=${comment.id}>
        <div class="post-interaction">
          <button class="plus-btn vote-btn">
          <img src="images/icon-plus.svg" alt="plus vote" />
          </button>
          <p class="vote-number">${comment.score}</p>
          <button class="minus-btn vote-btn">
          <img src="images/icon-minus.svg" alt="minus vote" />
          </button>
        </div>
        <div class="post-info">
          <img
            src="${comment.user.image.png}"
            alt="${comment.user.username}"
            class="author-img"
          />
          <p class="post-author">${comment.user.username}</p>
          ${state.currentUser.username === comment.user.username ? '<p class="user-is-you">you</p>' : ""}
          <p class="post-date">${diffTime}</p>
          <div class="btn-container">


            ${state.currentUser.username === comment.user.username ? '<button class="edit-btn btn"><img src="images/icon-edit.svg" alt="edit-icon" class="action-icon" />Edit</button><button class="delete-btn btn"><img src="images/icon-delete.svg" alt="delete-icon" class="action-icon" />Delete</button>' : '<button class="reply-btn btn"><img src="images/icon-reply.svg" alt="reply-icon" class="action-icon reply-icon" />Reply</button>'}
          </div>
        </div>
        <p class="post-text">${comment.content}</p>
      </div>


      <div class="post-box reply-hidden form-box">
        <form class="form-reply form-grid" id=${comment.id}>
            <img
                src="images/avatars/image-${state.currentUser.username}.png"
                alt="${state.currentUser.username}"
                class="author-img"
              />
              <textarea
                name=""
                id=""
                placeholder="Add a comment"
                required
                class="form-input">
              </textarea>
              <button type="submit" class="form-submit-btn">Submit</button>
          </form>
       </div>


      ${
        state.currentUser.username === comment.user.username
          ? `
      <div class="post-box post-grid edit-post-box edit-post-box-grid edit-hidden" id=${comment.id}>
        <div class="post-interaction">
          <button class="plus-btn vote-btn">
          <img src="images/icon-plus.svg" alt="plus vote" />
          </button>
          <p class="vote-number">${comment.score}</p>
          <button class="minus-btn vote-btn">
          <img src="images/icon-minus.svg" alt="minus vote" />
          </button>
        </div>
        <div class="post-info">
          <img
            src="${comment.user.image.png}"
            alt="${comment.user.username}"
            class="author-img"
          />
          <p class="post-author">${comment.user.username}</p>
          <p class="user-is-you">you</p>
          <p class="post-date">${diffTime}</p>
          <div class="btn-container">


            <button class="edit-btn btn"><img src="images/icon-edit.svg" alt="edit-icon" class="action-icon edit-icon" />Edit</button><button class="delete-btn btn"><img src="images/icon-delete.svg" alt="delete-icon" class="action-icon delete-icon" />Delete</button>
          </div>
        </div>
      


        
        <form class="form-edit" id=${comment.id}>
              <textarea
                name=""
                id=""
                required
                class="form-input edit-form-input"
                >${comment.content}</textarea>
              <button type="submit" class="form-submit-btn edit-update-btn">Update</button>
          </form>
     

      </div>`
          : ""
      }

      </div>      
        `;
};

const createReplyMarkup = function (comment) {
  const replies = comment.replies
    .map((reply) => {
      const diffTime = getTimeAgo(reply);

      return `
                <div class="post-medium-container">
                <div class="post-box post-grid post-original reply" id=${reply.id} data-comment-id=${comment.id}>
        <div class="post-interaction">

          <button class="plus-btn vote-btn">
          <img src="images/icon-plus.svg" alt="plus vote" />
          </button>
          <p class="vote-number">${reply.score}</p>
          <button class="minus-btn vote-btn">
          <img src="images/icon-minus.svg" alt="minus vote" />
          </button>
        </div>
        <div class="post-info">
          <img
            src="${reply.user.image.png}"
            alt="${reply.user.username}"
            class="author-img"
          />
          <p class="post-author">${reply.user.username}</p>
          ${state.currentUser.username === reply.user.username ? '<p class="user-is-you">you</p>' : ""}
          <p class="post-date">${diffTime}</p>
          <div class="btn-container">
            ${state.currentUser.username === reply.user.username ? '<button class="edit-btn btn"><img src="images/icon-edit.svg" alt="edit-icon" class="action-icon edit-icon" />Edit</button><button class="delete-btn btn"><img src="images/icon-delete.svg" alt="delete-icon" class="action-icon delete-icon" />delete</button>' : '<button class="reply-btn btn"><img src="images/icon-reply.svg" alt="reply-icon" class="action-icon reply-icon" />Reply</button>'}
          </div>
        </div>
        <p class="post-text"><span class= "replyingTo">@${reply.replyingTo} </span>${reply.content}</p>
      </div>

       <div class="post-box reply-hidden reply form-box">
        <form class="form-reply form-grid" id=${comment.id}>
            <img
                src="images/avatars/image-${state.currentUser.username}.png"
                alt="${state.currentUser.username}"
                class="author-img"
              />
              <textarea
                type="text"
                name=""
                id=""
                placeholder="Add a comment"
                required
                class="form-input">
              </textarea>
              <button type="submit" class="form-submit-btn">Submit</button>
          </form>
       </div>

        ${
          state.currentUser.username === reply.user.username
            ? `
      <div class="post-box post-grid edit-post-box edit-hidden reply" id=${reply.id}>
        <div class="post-interaction">
          <button class="plus-btn vote-btn">
          <img src="images/icon-plus.svg" alt="plus vote" />
          </button>
          <p class="vote-number">${reply.score}</p>
          <button class="minus-btn vote-btn">
          <img src="images/icon-minus.svg" alt="minus vote" />
          </button>
        </div>
        <div class="post-info">
          <img
            src="${reply.user.image.png}"
            alt="${reply.user.username}"
            class="author-img"
          />
          <p class="post-author">${reply.user.username}</p>
          <p class="user-is-you">you</p>
          <p class="post-date">${diffTime}</p>
          <div class="btn-container">


            <button class="edit-btn btn"><img src="images/icon-edit.svg" alt="edit-icon" class="action-icon" />Edit</button><button class="delete-btn btn"><img src="images/icon-delete.svg" alt="delete-icon" class="action-icon" />Delete</button>
          </div>
        </div>
      


        
        <form class="form-edit" id=${reply.id}>
              <textarea
                type="text"
                name=""
                id=""
                required
                class="form-input edit-form-input"
              
              >${reply.content}</textarea>
              <button type="submit" class="form-submit-btn edit-update-btn">Update</button>
          </form>
     

      </div>`
            : ""
        }
      </div>
    
      
      
      `;
    })
    .join("");
  return replies;
};

const renderPostMarkup = function (markup) {
  postContainer.innerHTML = "";
  postContainer.insertAdjacentHTML("afterbegin", markup);
};

///////VOTE FUNCTION/////////////

postContainer.addEventListener("click", (e) => {
  const vote = e.target.closest(".vote-btn");
  if (!vote) return;

  const id = +vote.closest(".post-box").id;

  if (vote.classList.contains("plus-btn")) {
    state = updateVote(id, state, true);
  }
  if (vote.classList.contains("minus-btn")) {
    state = updateVote(id, state, false);
  }

  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
  storeState(state);
});

const updateVote = function (id, state, upvote) {
  const change = upvote ? 1 : -1;
  return {
    ...state,

    comments: state.comments.map((comment) => {
      if (comment.id === id) {
        return {
          ...comment,
          score: comment.score + change,
        };
      }

      return {
        ...comment,
        replies: comment.replies.map((reply) => {
          if (reply.id === id) {
            return {
              ...reply,
              score: reply.score + change,
            };
          }
          return reply;
        }),
      };
    }),
  };
};

///////SUBMIT NEW COMMENT FUNCTION/////////////

const form = document.querySelector(".form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = form.querySelector(".form-input").value;

  if (!value) return;
  if (value.length > 140) {
    alert("Please enter within 140 letters");
    return;
  }

  form.querySelector(".form-input").value = "";

  state = createNewComment(state, value);
  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
  storeState(state);
});

const createNewComment = function (state, value) {
  const currentTimeStamp = Date.now();

  const newComment = {
    id: Date.now(),
    content: value,
    createdAt: currentTimeStamp,
    score: 0,
    user: {
      image: {
        png: `./images/avatars/image-${state.currentUser.username}.png`,
        webp: `./images/avatars/image-${state.currentUser.username}.webp`,
      },
      username: state.currentUser.username,
    },
    replies: [],
  };
  return {
    ...state,
    comments: [...state.comments, newComment],
  };
};

///////DELETE POST FUNCTION/////////////

const modal = document.querySelector(".modal");
const modalCancelBtn = document.querySelector(".modal-cancel-btn");
const modalDeleteBtn = document.querySelector(".modal-delete-btn");

modal.addEventListener("click", (e) => {
  console.log(e.target);
  if (!e.target.closest(".modal-card")) {
    modal.classList.add("modal-hidden");
  }
});

modalCancelBtn.addEventListener("click", () => {
  modal.classList.add("modal-hidden");
});

let deleteTargetId;

postContainer.addEventListener("click", (e) => {
  const deleteBtn = e.target.closest(".delete-btn");
  if (!deleteBtn) return;
  console.log(deleteBtn);

  deleteTargetId = +deleteBtn.closest(".post-box").id;
  console.log(deleteTargetId);

  modal.classList.remove("modal-hidden");
});

modalDeleteBtn.addEventListener("click", () => {
  if (deleteTargetId == null) return;
  state = deletePost(state, deleteTargetId);

  console.log(state);
  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
  storeState(state);

  modal.classList.add("modal-hidden");
});

const deletePost = function (state, id) {
  return {
    ...state,
    comments: state.comments
      .filter((comment) => comment.id !== id)
      .map((comment) => {
        return {
          ...comment,
          replies: comment.replies.filter((reply) => reply.id !== id),
        };
      }),
  };
};

///////REPLY FUNCTION/////////////

let postId;
let replyingTo;

postContainer.addEventListener("click", (e) => {
  const replyBtn = e.target.closest(".reply-btn");
  if (!replyBtn) return;

  //display or hide relevant form

  const target = replyBtn.closest(".post-box").nextElementSibling;
  const isOpen = !target.classList.contains("reply-hidden");

  if (isOpen) {
    target.classList.add("reply-hidden");
    return;
  }

  const replyboxes = postContainer.querySelectorAll(".form-box");
  replyboxes.forEach((el) => el.classList.add("reply-hidden"));
  target.classList.remove("reply-hidden");

  //mark id
  if (replyBtn.closest(".post-box").classList.contains("reply")) {
    postId = +replyBtn.closest(".post-box").dataset.commentId;
  } else {
    postId = +replyBtn.closest(".post-box").id;
  }

  replyingTo = replyBtn
    .closest(".post-box")
    .querySelector(".post-author").textContent;
});

postContainer.addEventListener("submit", (e) => {
  e.preventDefault();
  const submitForm = e.target.closest(".form-reply");
  if (!submitForm) return;

  const replyValue = submitForm.querySelector(".form-input").value;

  state = createNewReply(state, replyValue, postId, replyingTo);
  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
  storeState(state);
});

const createNewReply = function (state, value, postId, replyingTo) {
  const currentTimeStamp = Date.now();
  return {
    ...state,
    comments: state.comments.map((comment) => {
      if (comment.id === postId) {
        return {
          ...comment,
          replies: [
            ...comment.replies,
            {
              id: Math.random() * max,
              content: value,
              createdAt: currentTimeStamp,
              score: 0,
              replyingTo: replyingTo,
              user: {
                image: {
                  png: `./images/avatars/image-${state.currentUser.username}.png`,
                  webp: `./images/avatars/image-${state.currentUser.username}.webp`,
                },
                username: state.currentUser.username,
              },
            },
          ],
        };
      }
      return comment;
    }),
  };
};

///////EDIT COMMENT FUNCTION/////////////

postContainer.addEventListener("click", (e) => {
  const editBtn = e.target.closest(".edit-btn");
  if (!editBtn) return;

  const editBox = editBtn
    .closest(".post-medium-container")
    .querySelector(".edit-post-box");
  const postOriginal = editBtn
    .closest(".post-medium-container")
    .querySelector(".post-original");

  const isOpen = !editBox.classList.contains("edit-hidden");

  if (isOpen) {
    editBox.classList.add("edit-hidden");
    postOriginal.classList.remove("edit-hidden");
    return;
  }

  postContainer
    .querySelectorAll(".edit-post-box")
    .forEach((el) => el.classList.add("edit-hidden"));
  editBox.classList.remove("edit-hidden");
  postOriginal.classList.add("edit-hidden");
});

postContainer.addEventListener("submit", (e) => {
  const submitForm = e.target.closest(".form-edit");
  if (!submitForm) return;

  const editTargetId = +submitForm.closest(".post-box").id;
  const updatedValue = submitForm.querySelector(".edit-form-input").value;

  state = updateEditedPost(state, updatedValue, editTargetId);

  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
  storeState(state);
});

const updateEditedPost = function (state, inputValue, id) {
  return {
    ...state,
    comments: state.comments.map((comment) => {
      if (comment.id === id) {
        return {
          ...comment,
          content: inputValue,
        };
      } else {
        return {
          ...comment,
          replies: comment.replies.map((reply) => {
            if (reply.id === id) {
              return {
                ...reply,
                content: inputValue,
              };
            }

            return reply;
          }),
        };
      }
    }),
  };
};

///////RETRIEVE DATA/////////////

const getLocalData = function () {
  const jsonString = localStorage.getItem("comment");
  const data = JSON.parse(jsonString);

  if (data === null) {
    console.log("no data in local storage");
    return false;
  }

  state.currentUser = data.currentUser;
  state.comments = data.comments;

  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
  return true;
};

const fetchData = async function () {
  const response = await fetch("./data.json");
  const data = await response.json();

  state.currentUser = data.currentUser;
  state.comments = data.comments;
};

const init = async function () {
  await fetchData();

  const markup = generatePostMarkup(state.comments);
  renderPostMarkup(markup);
};

if (!getLocalData()) {
  init();
}
