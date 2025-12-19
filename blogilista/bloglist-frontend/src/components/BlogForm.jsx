import { createBlog } from '../reducers/blogReducer'
import { useDispatch } from 'react-redux'
import { Card, InputGroup, Button, Collapse } from '@blueprintjs/core'
import { useState } from 'react'
import { toast } from 'react-toastify'

const BlogForm = () => {
  const dispatch = useDispatch()

  const [collapsed, setCollapsed] = useState(true)

  const addBlog = async (event) => {
    event.preventDefault()
    const title = event.target.Title.value
    const author = event.target.Author.value
    const url = event.target.URL.value
    dispatch(createBlog({
      title: title,
      author: author,
      url: url
    }))
    event.target.Title.value = ''
    event.target.Author.value = ''
    event.target.URL.value = ''
    setCollapsed(true)
    toast('Blog added')
  }

  return (
    <>
    <Button icon={collapsed?'add':'cross'} onClick={() => setCollapsed(!collapsed)}>{collapsed ? 'Add new blog' : 'Cancel'}</Button>
      <Collapse isOpen={!collapsed}>
        <Card>
          <h2>Create new</h2>
          <form onSubmit={addBlog}>
            <div>
              Title:
              <InputGroup
                data-testid="titleInput"
                type="text"
                name="Title"
              />
            </div>
            <div>
              Author:
              <InputGroup
                data-testid="authorInput"
                type="text"
                name="Author"
              />
            </div>
            <div>
              URL:
              <InputGroup
                data-testid="urlInput"
                type="text"
                name="URL"
              />
            </div>
            <Button type="submit">Create</Button>
          </form>
        </Card>
      </Collapse>
    </>
  )
}

export default BlogForm
