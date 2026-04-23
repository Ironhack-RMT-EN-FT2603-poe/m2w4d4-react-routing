
import { useState } from "react"
import { Link } from "react-router-dom"

function UserListPage(props) {

  const [course, setCourse] = useState("")
  console.log(course)

  const handleSelectCourse = (event) => {
    console.log("selecting a course", event.target.value)

    // ... modify the query in the URL
    setCourse(event.target.value)
  }

  const usersToDisplay = props.userList.filter((user) => {
    return user.course === course
  })

  return (
    <div>
      
      <h4>List of users</h4>

      <select onChange={handleSelectCourse}>

        <option value="">All</option>
        <option value="web">Web Dev</option>
        <option value="ux">UX/UI</option>
        <option value="data">Data</option>

      </select>

      {usersToDisplay.map((user) => {
        return (
          <p key={user.id}>
            <Link to={`/user/${user.id}`}>{user.username}</Link>
          </p>
        )
      })}

    </div>
  )
}
export default UserListPage