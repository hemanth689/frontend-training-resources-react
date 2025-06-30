import React, { useState } from "react";
import './styles/Users.css';
import { Button } from "@mui/material";
import { deleteData, updateData } from '../../network/services/user.service';
import { toast } from "react-toastify";
import UserDialog from "./components/UserDialog";
import { useTranslation } from "react-i18next";

export default function UsersTable({users}) {
    const { t } = useTranslation();
    const [openDialog, setOpenDialog] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
    });

    const handleEdit = (user) => {
        setFormData({
          username: user.username,
          email: user.email,
        });
        setOpenDialog(true);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async () => {
        try {
          await updateData(formData.email, formData.username);
          toast.success("User updated successfully!");
          setOpenDialog(false);
        } catch (error) {
          console.error("Update failed", error);
          toast.error("Failed to update user");
        }
    };

    const handleDelete = async (user) => {
        if (!window.confirm(`Delete user "${user.username}"?`)) return;
    
        try {
          await deleteData(user.email);
          toast.success("User deleted Successfully!");
        } catch (error) {
          console.error("Delete failed", error);
          toast.error("Failed to delete user");
        }
    };

    return (
        <>
        <table style={{ borderCollapse: 'collapse', width: '100%', marginLeft: '50px' }} className='table' >
            <thead>
                <tr>
                    <th>{t('Id')}</th>
                    <th>{t('UserName')}</th>
                    <th>{t('EmailId')}</th>
                    <th>{t('Password')}</th>
                    <th>{t('createdAt')}</th>
                    <th>{t('updatedAt')}</th>
                    <th>{t('Actions')}</th>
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
                        <td>
                            <Button variant="outlined" sx={{ mr: 1 }} onClick={() => handleEdit(user)}>{t('Edit')}</Button>
                            <Button variant="outlined" onClick={() => handleDelete(user)}>{t('Delete')}</Button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        <UserDialog
        open={openDialog}
        formData={formData}
        onChange={handleChange}
        onClose={() => setOpenDialog(false)}
        onUpdate={handleUpdate}
      />
      </>
    )
}