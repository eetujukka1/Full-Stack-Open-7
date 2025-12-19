import { Card } from '@blueprintjs/core'

const User = ({ user }) => {
  if (!user) {
    return null
  }
  return (
    <Card>
      <h2>{user.name}</h2>
      <div><b>added blogs</b></div>
      <ul>
        {user.blogs.map(blog => (
          <li key={blog.id}>
            {blog.title}
          </li>
        ))}
      </ul>
    </Card>
  )
}

export default User