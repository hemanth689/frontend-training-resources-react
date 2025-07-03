import React from 'react';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import { Link as RouterLink } from 'react-router-dom';
import { Link } from '@mui/material';
import { toast } from 'react-toastify';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Register() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: yupResolver(basicSchema) });
  const navigate = useNavigate();
  const { t } = useTranslation();

  const onSubmit = async (values) => {
    try{
          const response = await axios.post(`${import.meta.env.VITE_API_URL}/register`, {
          username: values.username,
          email: values.email,
          password: values.password,
        },
      );
      console.log(response.data.message);
      toast.success(response.data.message || 'Registration Successfull');
      reset();
      navigate('/login');
    }
    catch(error)
    {
      console.log(error.response.data.message || 'Registration Failed');
      toast.error('Registration Failed');
      reset();
    }
  };


  return (
    <Box component="section" sx={{ width: '500px', textAlign: 'center', marginLeft: '500px' }}>
      <h1>{t('Registration Form')}</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label={t("Username")}
          name="username"
          margin="normal"
          {...register('username')}
          error={!!errors.username}
          helperText={errors.username?.message}
        />
        <TextField
          fullWidth
          label={t("Email")}
          name="email"
          margin="normal"
          type="email"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          fullWidth
          label={t("Password")}
          name="password"
          margin="normal"
          type="password"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <TextField
          fullWidth
          label={t("ConfirmPassword")}
          name="confirmPassword"
          margin="normal"
          type="password"
          {...register('confirmPassword')}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />
        <Button
          variant="contained"
          fullWidth
          margin="normal"
          type="submit"
          sx={{ marginTop: '10px' }}
        >
          {t('Register')}
        </Button>
        <Typography sx={{ mt: 2 }}>
          {t('Already have an account?')}
          <Link component={RouterLink} to="/login"
            sx={{ml : 1}}
          >
            {t('Login')}
          </Link>
        </Typography>
      </form>
    </Box>
  );
}