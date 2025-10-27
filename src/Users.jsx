import React from 'react'
import useFetch from './useFetch'

function Users() {
    const allUsers = useFetch("https://jsonplaceholder.typicode.com/users")
    console.log(allUsers);

    return (
        <div>
            <h1 className='text-success my-5'>User's List</h1>
            <table className='table table-bordered'>
                <thead>
                    <tr>
                        <th>No</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Address</th>
                        <th>Phone</th>
                        <th>Website</th>
                        <th>Company</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        allUsers?.map((user, index) => (
                            <tr>
                                <td>{index+1}</td>
                                <td>{user?.name}</td>
                                <td>{user?.email}</td>
                                <td>{user?.address.street},{user?.address.suite},{user?.address.city},{user?.address.zipcode}</td>
                                <td>{user?.phone}</td>
                                <td>{user?.website}</td>
                                <td>{user?.company?.name}</td>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}

export default Users