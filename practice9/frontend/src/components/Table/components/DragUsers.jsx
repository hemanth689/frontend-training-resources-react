import React, { useState } from "react";
import '../styles/DragUsers.css';
import { updateData, deleteData } from '../../../network/services/user.service';
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import UserDialog from "../components/UserDialog";
import SortableRow from "./Sortable";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";

export default function UsersTable({ users }) {
  const { t } = useTranslation();
  const [openDialog, setOpenDialog] = useState(false);
  const [formData, setFormData] = useState({ username: "", email: "" });

  const handleEdit = (user) => {
    setFormData({ username: user.username, email: user.email });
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
      toast.success("User deleted successfully!");
    } catch (error) {
      console.error("Delete failed", error);
      toast.error("Failed to delete user");
    }
  };

  return (
    <>
      <table className="table" style={{ borderCollapse: 'collapse', width: '100%', marginLeft: '50px' }}>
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
        <SortableContext items={users.map(u => u.id)} strategy={verticalListSortingStrategy}>
          <tbody>
            {users.map((user) => (
              <SortableRow
                key={user.id}
                user={user}
                onEdit={handleEdit}
                onDelete={() => {handleDelete(user)}}
              />
            ))}
          </tbody>
        </SortableContext>
      </table>

      <UserDialog
        open={openDialog}
        formData={formData}
        onChange={handleChange}
        onClose={() => setOpenDialog(false)}
        onUpdate={handleUpdate}
      />
    </>
  );
}
