import React from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button } from "@mui/material";
import { useTranslation } from "react-i18next";

export default function UserDialog({ open, formData, onChange, onClose, onUpdate }) {
  const { t } = useTranslation();
  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>{t('Edit User')}</DialogTitle>
      <DialogContent>
        <TextField
          margin="dense"
          label={t("Username")}
          type="text"
          fullWidth
          name="username"
          value={formData.username}
          onChange={onChange}
        />
        <TextField
          margin="dense"
          label={t("Email")}
          type="email"
          fullWidth
          name="email"
          value={formData.email}
          onChange={onChange}
          disabled
        />
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>{t('Cancel')}</Button>
        <Button onClick={onUpdate} variant="contained">{t('Update')}</Button>
      </DialogActions>
    </Dialog>
  );
}
