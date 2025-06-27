import React from "react"
import '../styles/Users.css';

export default function UsersTable({users}) {
    return (
        <table style={{ borderCollapse: 'collapse', width: '100%', marginLeft: '120px' }} className='table' >
            <thead>
                <tr>
                    <th>Id</th>
                    <th>UserName</th>
                    <th>EmailId</th>
                    <th>Password</th>
                    <th>createdAt</th>
                    <th>updatedAt</th>
                </tr>
            </thead>
            <tbody>
                {users.map((user) => (
                    <tr>
                        <td>{user.id}</td>
                        <td>{user.username}</td>
                        <td>{user.email}</td>
                        <td>{user.password}</td>
                        <td>{user.createdAt}</td>
                        <td>{user.updatedAt}</td>
                    </tr>
                ))}
            </tbody>
        </table>
    )
}