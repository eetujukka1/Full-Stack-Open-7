import { useDispatch, useSelector } from 'react-redux'
import { likeBlog, removeBlog, commentBlog } from '../reducers/blogReducer'
import { useState } from 'react'
import { Card, Button, InputGroup } from '@blueprintjs/core'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const Blog = ({ blog }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const user = useSelector(state => state.user)

  const [comment, setComment] = useState('')

  const handleLike = (event) => {
    event.preventDefault()
    dispatch(likeBlog(blog))
    toast('Blog liked')
  }

  const handleRemove = async (event) => {
    event.preventDefault()
    if (window.confirm(`Remove blog ${blog.title}`)) {
      dispatch(removeBlog(blog))
      navigate('/blogs')
      toast('Blog removed')
    }
  }

  const handleComment = (event) => {
    event.preventDefault()
    dispatch(commentBlog(blog, comment))
    setComment('')
    toast('Comment added')
  }

  if (!blog || blog.comments === undefined) {
    return null
  }
  return (
    <Card>
      <h2>{blog.title}</h2>
      <a href={blog.url}>{blog.url}</a>
      <div>
        Likes {blog.likes}
        <Button onClick={handleLike}>Like</Button>
        {user.username === blog.user.username && (
          <Button onClick={handleRemove}>Remove</Button>
        )}
      </div>
      <div>
        Added by {blog.user.name}
      </div>
      <Card>
        <div>
          <b>Comments</b>
          <ul>
            {blog.comments.map(comment => (
              <li key={crypto.randomUUID()}>
                {comment}
              </li>
            ))}
          </ul>
        </div>
        <form onSubmit={handleComment}>
          <InputGroup
            type="text"
            value={comment}
            onChange={({ target }) => setComment(target.value)}
          />
          <Button type="submit">Add comment</Button>
        </form>
      </Card>
    </Card>
  )
}

export default Blog