import React from 'react';
import { useForm } from 'react-hook-form';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useNavigate } from "react-router-dom";
import { Link } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../../pages/auth/slices/authSlice.js';
import { useTranslation } from 'react-i18next';

export default function Login() {
  const { t } = useTranslation();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const onSubmit = async (values) => {
    try{
      const response = await axios.post(`${import.meta.env.VITE_API_URL}/login`, {
         email: values.email, 
         password: values.password
      });

      const {token} = response.data;

      if (token) {
        dispatch(loginSuccess(token));
        toast.success('Login successful');
        reset();
        navigate('/profile');
      }
    }
    catch(error)
    {
      toast.error('Invalid Credentials');
      navigate("/register");
    }
  };

  return (
    <Box component="form" sx={{ width: '500px', textAlign: 'center', marginLeft: '500px' }} onSubmit={handleSubmit(onSubmit)}>
      <h1>{t('Login Form')}</h1>
      <TextField
        fullWidth
        label={t("Email")}
        margin="normal"
        {...register('email')}
      />
      <TextField
        fullWidth
        label={t("Password")}
        margin="normal"
        type="password"
        {...register('password')}
      />
      <Button
        variant="contained"
        fullWidth
        type="submit"
        margin="normal"
        sx={{ marginTop: '10px' }}
      >
        {t('Login')}
      </Button>
      <Typography sx={{mt: 2}}>
        {t("Don't you have an account?")}
        <Link component={RouterLink} to="/register"
          sx={{ml:1}}
        >
          {t('Register')}
        </Link>
      </Typography>
    </Box>
  );
}
