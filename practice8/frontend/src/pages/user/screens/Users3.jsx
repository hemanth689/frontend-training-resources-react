import React, { useMemo, useState } from 'react';
import UsersTable from '../../../components/Table/index.jsx';
import CustomPagination from '../../../components/common/components/CustomPagination.jsx';
import useFetchUsers from '../hooks/useFetchUsers';
import { useTranslation } from 'react-i18next';


export default function Users() {
    const { t } = useTranslation();
    const [searchTerm, setSearchTerm] = useState('');
    const [page, setPage] = useState(0);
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

    const rowsPerPage = 5;

    const paginatedUsers = useMemo(() => {
        const start = page * rowsPerPage;
        return filteredUsers.slice(start, start+rowsPerPage);
    }, [filteredUsers, page, rowsPerPage]);

    const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);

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
        <CustomPagination
            page={page}
            totalPages={totalPages}
            onPageChange={setPage}
        />
    </>
  );
}