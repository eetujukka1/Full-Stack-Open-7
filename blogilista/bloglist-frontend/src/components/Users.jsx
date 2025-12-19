import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { Card, CardList } from '@blueprintjs/core'

const Users = () => {

  const users = useSelector(state => state.users)
  
  return (
    <Card>
      <h2>Users</h2>
      <CardList>
        <table>
        <thead>
            <tr>
              <th></th>
              <th>blogs created</th>
            </tr>
          </thead>
          <tbody>
            {[...users].sort((a, b) => b.blogs.length - a.blogs.length).map((user) => (
              <tr key={user.id}>
                <td>
                  <Link to={`/users/${user.id}`}>{user.name}</Link>
                </td>
                <td>
                  {user.blogs.length}
                </td>
              </tr>
            ))}
          </tbody>
          </table>
        </CardList>
    </Card>
  )
}

export default Users
