

import { Link } from "react-router-dom"

function UserListPage(props) {

  return (
    <div>
      
      <h4>List of users</h4>

      {props.userList.map((user) => {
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