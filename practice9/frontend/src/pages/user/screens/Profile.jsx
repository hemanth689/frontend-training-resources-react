/*
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "../../../redux/users/user.thunk";

export default function Profile() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);


  return (
    <div style={{ marginLeft: '500px' }}>
      <h1>Welcome to Your Profile</h1>
      <p><strong>UserID:</strong> {user.id}</p>
      <p><strong>UserName:</strong> {user.username}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Password:</strong> {user.password}</p>
      <p><strong>RegisteredAt:</strong> {user.createdAt}</p>
      <p><strong>RecentUpdatedAt:</strong> {user.updatedAt}</p>
    </div>
  );
}
*/
import React from 'react';
import { useTranslation } from 'react-i18next';

export default function Profile() {
  const { t } = useTranslation();

  return (
    <h1 style={{ marginLeft: '500px' }}>{t('Welcome to Your Profile')}</h1>
  );
}
