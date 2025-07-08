import React, { useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "../../../redux/users/user.thunk";
import '../styles/profile.css';

export default function Profile() {
  const dispatch = useDispatch();
  const { user, loading, error } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(fetchCurrentUser());
  }, [dispatch]);

  //throw new Error("Oops! This error is on purpose");

  if (loading) {
    return <div>Loading profile...</div>;
  }

  if (error) {
    return <div>Error loading profile: {error}</div>;
  }

  if (!user) {
    return <div>No user data available.</div>;
  }

  const avatarUrl = `https://randomuser.me/api/portraits/lego/${user.id % 10}.jpg`;

  return (
    <div className="div1">
      <div className="card">
        <h2>Welcome to Your Profile</h2>
        <img
          src={avatarUrl}
          alt="Profile Avatar"
          className="avatar"
        />
        <p><strong>ID:</strong> {user.id}</p>
        <p><strong>Name:</strong> {user.username}</p>
        <p><strong>EmailID:</strong> {user.email}</p>
        <p><strong>PhoneNo:</strong> {user.phoneNo.slice(-10)}</p>
        <p><strong>Registered:</strong> {new Date(user.createdAt).toLocaleDateString()}</p>
        <p><strong>Updated:</strong> {new Date(user.updatedAt).toLocaleDateString()}</p>
      </div>
    </div>
  );
}

