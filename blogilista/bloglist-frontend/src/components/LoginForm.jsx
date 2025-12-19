import { useState } from 'react'
import loginService from '../services/login'
import blogService from '../services/blogs'
import { useDispatch } from 'react-redux'
import { setUser } from '../reducers/userReducer'
import { Card, FormGroup, InputGroup, Button } from '@blueprintjs/core'
import { initializeBlogs } from '../reducers/blogReducer'
import { initializeUsers } from '../reducers/usersReducer'
import { toast } from 'react-toastify'

const LoginForm = () => {
  const dispatch = useDispatch()
  
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleLogin = async (event) => {
    event.preventDefault()

    try {
      const user = await loginService.login({
        username,
        password,
      })

      window.localStorage.setItem('loggedUser', JSON.stringify(user))
      blogService.setToken(user.token)
      dispatch(setUser(user))
      dispatch(initializeBlogs())
      dispatch(initializeUsers())
      setUsername('')
      setPassword('')
      toast('Logged in')
    } catch (exception) {
      console.log(exception)
    }
  }

  return (
    <>
      <Card>
        <h2>Log in</h2>
        <form onSubmit={handleLogin}>
          <FormGroup>
            <InputGroup
              data-testid="usernameInput"
              type="text"
              value={username}
              name="Username"
              placeholder='username'
              onChange={({ target }) => setUsername(target.value)}
          />
          <InputGroup
            data-testid="passwordInput"
            type="password"
            value={password}
            name="Password"
            placeholder='password'
            onChange={({ target }) => setPassword(target.value)}
          />
        </FormGroup>
        <Button type="submit">login</Button>
      </form>
      </Card>
    </>
  )
}

export default LoginForm
