const prisma = require('../db/prismaClient');

// 🟢 Create a new post
const createPost = async (postData) => {
	console.log(postData);
	return await prisma.blog.create({
		data: {
			title: postData.title,
			content: postData.content,
			authorId: postData.authorId
		},
		include: {
			author: {
				select: {
					id: true,
					firstname: true,
					lastname: true,
				}
			}
		}
	});
};

// 🔵 Get all posts with author and comments
const getAllPosts = async () => {
	return await prisma.blog.findMany({
		include: {
			author: {
				select: {
					id: true,
					firstname: true,
					lastname: true,
				}
			},
			comments: {
				include: {
					author: {
						select: {
							id: true,
							firstname: true,
							lastname: true,
						}
					}
				},
				orderBy: {
					createdAt: 'desc'
				}
			}
		},
		orderBy: {
			createdAt: 'desc'
		}
	});
};

// 🟡 Get post by ID with comments
const getPostById = async (id) => {
	return await prisma.blog.findUnique({
		where: { id },
		include: {
			author: {
				select: {
					id: true,
					firstname: true,
					lastname: true,
				}
			},
			comments: {
				include: {
					author: {
						select: {
							id: true,
							firstname: true,
							lastname: true,
						}
					}
				},
				orderBy: {
					createdAt: 'desc'
				}
			}
		}
	});
};

// 🟠 Update post
const updatePost = async (id, updatedData) => {
	return await prisma.blog.update({
		where: { id },
		data: updatedData,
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

// 🔴 Delete post
const deletePost = async (id) => {
	// First delete all comments associated with the post
	await prisma.comment.deleteMany({
		where: { postId: id }
	});

	// Then delete the post
	return await prisma.blog.delete({
		where: { id }
	});
};

module.exports = {
	createPost,
	getAllPosts,
	getPostById,
	updatePost,
	deletePost
};