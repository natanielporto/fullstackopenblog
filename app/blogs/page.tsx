import { getBlogs } from "../services/blogs"

type BlogTypes = {
  id: number,
  title: string,
  author: string,
  url: string,
  likes: number
}

const Blogs = async ({ searchParams }: { searchParams: { term: string } }) => {
  const { term } = await searchParams
  const blogs = getBlogs()
  const blogsToShow = term ? blogs.filter(blog => blog.title.toLowerCase().includes(term.toLocaleLowerCase())) : blogs

  return (
    <div>
      <h2>Blogs</h2>

      <label htmlFor="search">Search Blogs:</label>
      <form action="/blogs">
        <input type="text" name="term" placeholder="Search by title" />
        <button type="submit">Search</button>
        <button type="submit" formAction="/blogs">Clear</button>
      </form>
      <ul>
        {blogsToShow.map((blog: BlogTypes) => (
          <li key={blog.id}>
            <h3>{blog.title}</h3>
            <p>Author: {blog.author}</p>
            <a href={blog.url}>Read more</a>
            <p>Likes: {blog.likes}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Blogs