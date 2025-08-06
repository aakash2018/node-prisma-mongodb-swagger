const prisma = require('../db/prismaClient');

// 🟢 Add comment to a post
const addComment = async (commentData) => {
  return await prisma.comment.create({
    data: {
      content: commentData.content,
      postId: commentData.postId,
      authorId: commentData.authorId
    },
    include: {
      author: {
        select: {
          id: true,
          username: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  });
};

// 🔵 Get all comments for a post
const getCommentsByPostId = async (postId) => {
  return await prisma.comment.findMany({
    where: { postId },
    include: {
      author: {
        select: {
          id: true,
          username: true
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  });
};

// 🟡 Get comment by ID
const getCommentById = async (id) => {
  return await prisma.comment.findUnique({
    where: { id },
    include: {
      author: {
        select: {
          id: true,
          username: true
        }
      },
      post: {
        select: {
          id: true,
          title: true
        }
      }
    }
  });
};

// 🟠 Update comment
const updateComment = async (id, updatedContent) => {
  return await prisma.comment.update({
    where: { id },
    data: { content: updatedContent },
    include: {
      author: {
        select: {
          id: true,
          username: true
        }
      }
    }
  });
};

// 🔴 Delete comment
const deleteComment = async (id) => {
  return await prisma.comment.delete({
    where: { id }
  });
};

module.exports = {
  addComment,
  getCommentsByPostId,
  getCommentById,
  updateComment,
  deleteComment
};