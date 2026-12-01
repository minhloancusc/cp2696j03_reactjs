import {useNavigate} from "react-router-dom"
import User from "./User";
function UserList({ users }) {  
  const navigate = useNavigate();
  const deleteUser = (id) => {
    fetch(`https://68365c23664e72d28e408c5d.mockapi.io/users/${id}`, {
      method: "DELETE",
    }).then((data) => data.json()).then(() => navigate("/users"));
  };
  return (
    <div className="user-list-container">
      {users.map((usr, index) => (
        <User
          name={usr.name}
          pic={usr.pic}
          id={index}
          deleteButton={<button onClick={() => deleteUser(usr.id)}>Delete</button>}
        />
      ))}
    </div>
  );
}

export default UserList;
