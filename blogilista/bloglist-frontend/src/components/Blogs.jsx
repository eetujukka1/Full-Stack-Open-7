import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Card, CardList } from '@blueprintjs/core'
import BlogForm from './BlogForm'

const Blogs = () => {

  const blogs = useSelector(state => state.blogs)
  
  return (
    <Card>
      <h2>Blogs</h2>
      <BlogForm />
      <CardList>
        {blogs.map((blog) => (
          <Card key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>{blog.title}</Link>
          </Card>
        ))}
      </CardList>
    </Card>
  )
}

export default Blogs
