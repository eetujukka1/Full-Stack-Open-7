import { useEffect } from 'react'
import { initializeBlogs } from './reducers/blogReducer'
import { initializeUsers } from './reducers/usersReducer'
import { useSelector, useDispatch } from 'react-redux'
import { Routes, Route, Link, useMatch } from 'react-router-dom'
import { setUser } from './reducers/userReducer'
import Blogs from './components/Blogs'
import Home from './components/Home'
import Users from './components/Users'
import LoginForm from './components/LoginForm'
import blogService from './services/blogs'
import User from './components/User'
import Blog from './components/Blog'
import { Navbar, NavbarGroup, NavbarHeading, Button, Alignment } from '@blueprintjs/core'
import { ToastContainer, Bounce } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

const App = () => {
  const padding = {
    padding: 5
  }

  const dispatch = useDispatch()

  useEffect(() => {
    const loggedUserJSON = window.localStorage.getItem('loggedUser')
    if (loggedUserJSON) {
      const user = JSON.parse(loggedUserJSON)
      dispatch(setUser(user))
      blogService.setToken(user.token)
      dispatch(initializeBlogs())
      dispatch(initializeUsers())
    }
  }, [])

  const user = useSelector(state => state.user)
  const blogs = useSelector(state => state.blogs)
  const users = useSelector(state => state.users)

  const userMatch = useMatch('/users/:id')
  const targetUser = userMatch 
    ? users.find(user => user.id === userMatch.params.id)
    : null

  const blogMatch = useMatch('/blogs/:id')
  const targetBlog = blogMatch
    ? blogs.find(blog => blog.id === blogMatch.params.id)
    : null
  
  const handleLogout = (event) => {
    event.preventDefault()
    window.localStorage.removeItem('loggedUser')
    dispatch(setUser(null))
  }

  return (
    <div>
      {!user && <LoginForm />}
      {user && (
        <>
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
          <Navbar>
            <NavbarGroup>
              <NavbarHeading>Blog List</NavbarHeading>
              <Button variant="minimal">
                <Link style={padding} to='/'>Home</Link>
              </Button>
              <Button variant="minimal">
                <Link style={padding} to='/blogs'>Blogs</Link>
              </Button>
              <Button variant="minimal">
                  <Link style={padding} to='/users'>Users</Link>
              </Button>
            </NavbarGroup>
            <NavbarGroup align={Alignment.END}>
              {user.name} logged in
              <Button onClick={handleLogout}>Log out</Button>
            </NavbarGroup>
          </Navbar>
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path='/blogs' element={<Blogs />}/>
            <Route path='/users' element={<Users />}/>
            <Route path='/users/:id' element={<User user={targetUser} />}/>
            <Route path='/blogs/:id' element={<Blog blog={targetBlog} />}/>
          </Routes>
        </>
      )}
    </div>
  )
}

export default App
