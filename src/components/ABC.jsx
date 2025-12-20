import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "bootstrap/dist/css/bootstrap.min.css";

const User = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/getall");
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
        if (error.response?.status === 401) {
          toast.error("Unauthorized. Please log in again.", {
            position: "top-right",
          });
        } else {
          toast.error(
            error.response?.data?.msg || "Failed to fetch user data.",
            { position: "top-right" }
          );
        }
      }
    };

    fetchData();
  }, []);

  const deleteUser = async (userId) => {
    try {
      await axios.delete(`http://localhost:3000/api/delete/${userId}`);
      setUsers((prevUsers) => prevUsers.filter((user) => user._id !== userId));
      toast.success("User deleted successfully!", { position: "top-right" });
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error(error.response?.data?.msg || "Failed to delete user.", {
        position: "top-right",
      });
    }
  };

  return (
    <div>
      <div>
        <div>
          <div>
            <div>
              <h3>User List</h3>
              <Link to={"/add"}>
                <i></i> Add User
              </Link>
            </div>
            <div>
              <table>
                <thead>
                  <tr>
                    <th>S.No.</th>
                    <th>User Name</th>
                    <th>User Email</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user._id}>
                      <td>{index + 1}</td>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>
                        <div>
                          <button onClick={() => deleteUser(user._id)}>
                            <i>Delete</i>
                          </button>
                          <Link to={`/edit/${user._id}`}>
                            <i>Edit</i>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {users.length === 0 && (
                    <tr>
                      <td colSpan="4">No Users Available</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
