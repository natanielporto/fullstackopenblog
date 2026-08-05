const blogs = [
  {
    id: 1,
    title: "First Blog Post",
    author: "John Doe",
    url: "/blogs/1",
    likes: 10
  },
  {
    id: 2,
    title: "Second Blog Post",
    author: "Jane Smith",
    url: "/blogs/2",
    likes: 15
  }
]

export const getBlogs = () => {
  return blogs.sort((a, b) => b.likes - a.likes)
}

export const addBlogs = (title: string, author: string, url: string) => {
  const newBlog = {
    id: blogs.length + 1,
    title,
    author,
    url,
    likes: 0
  }
  blogs.push(newBlog)
}

export const getBlogById = (id: number) => {
  return blogs.filter(blog => blog.id === id)[0]
}

export const likeBlog = (id: number) => {
  const blog = blogs.filter(blog => blog.id === id)[0]
  if (blog) {
    blog.likes += 1
  }
}