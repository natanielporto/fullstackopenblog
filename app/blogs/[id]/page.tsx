import { likeBlogs } from "@/app/actions/blogs";
import { getBlogById } from "@/app/services/blogs"

const BlogPage = async ({ params }: { params: { id: string } }) => {
  const { id } = await params
  const blog = getBlogById(Number(id))
  if (!blog) {
    return <div>Blog not found</div>
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>Author: {blog.author}</p>
      <a href={blog.url}>Read more</a>
      <p>Likes: {blog.likes}</p>
      <form action={likeBlogs}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">Like</button>
      </form>
    </div>
  )
}

export default BlogPage