import React, { useMemo, useState } from 'react';
import UsersTable from '../../../components/Table/index.jsx';
import Pagination from '../../../components/common/components/Pagination.jsx';
import useFetchUsers from '../hooks/useFetchUsers';
import { useTranslation } from 'react-i18next';


export default function Users() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(3);
    const users = useFetchUsers(import.meta.env.VITE_API_URL);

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
        <h1 style={{textAlign:'center', marginTop:'20px', marginLeft:'100px'}}>{t('Registered Users')}</h1>
        <div style={{ marginLeft: '50px', marginBottom: '10px' }}>
            <input
                type="text"
                placeholder={t('search by username...')}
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
