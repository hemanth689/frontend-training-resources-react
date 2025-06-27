import React, { useEffect, useMemo, useState } from 'react';
import UsersTable from '../components/UsersTable';
import Pagination from '../components/Pagination';
import axios from 'axios';

export default function Users() {
    const [users, setUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(3);
    useEffect(() => {
        axios.get('http://localhost:5000/api/users')
        .then((response) => setUsers(response.data))
        .catch((error) => console.error("Error Fetching Users : ", error));
    }, []);

    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setPage(0);
    }

    const filteredUsers = useMemo(() => {
        const term = searchTerm.trim().toLowerCase();
        if(!term) return users;
        return users.filter((user) => {
            return user.username.toLowerCase().includes(term);
        })
    }, [users, searchTerm]);

    const paginatedUsers = useMemo(() => {
        const start = page * rowsPerPage;
        return filteredUsers.slice(start, start+rowsPerPage);
    }, [filteredUsers, page, rowsPerPage]);

    const handleChangePage = (_, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        //here 10 represents radix to tell parseInt interpret the string as a base 10 - decimal.
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

  return (
    <>
        <h1 style={{textAlign:'center', marginTop:'20px', marginLeft:'100px'}}>Registered Users</h1>
        <div style={{ marginLeft: '120px', marginBottom: '10px' }}>
            <input
                type="text"
                placeholder='search by username...'
                value={searchTerm}
                onChange={handleSearch}
                style={{ width:'300px', height:'30px', padding:'20px', fontSize:'18px'}}
            />
        </div>
        <UsersTable users={paginatedUsers}/>
        <Pagination 
            count={filteredUsers.length}
            page={page}
            rowsPerPage={rowsPerPage}
            onPageChange={handleChangePage}
            onRowsPerPageChange={handleChangeRowsPerPage}
        />
    </>
  );
}
