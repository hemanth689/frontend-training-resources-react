import React from 'react';
import { Box, TextField, Button, Typography, Link, CircularProgress } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { basicSchema } from '../schemas/validation';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/auth/auth.thunk';
import { toast } from 'react-toastify';
import { useTranslation } from 'react-i18next';
import { Backdrop} from '@mui/material';

export default function Register() {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({ resolver: yupResolver(basicSchema) });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t } = useTranslation();

  const { loading } = useSelector((state) => state.auth);

  const onSubmit = async (values) => {
    const result = await dispatch(registerUser(values));
    if (registerUser.fulfilled.match(result)) {
      toast.success(result.payload || t("Registration successful"));
      reset();
      navigate('/login');
    } else {
      toast.error(result.payload || t("Registration failed"));
      reset();
    }
  };

  return (
    <>
    <Backdrop
          sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
          open={loading}
        >
          <CircularProgress color="inherit" />
    </Backdrop>
    <Box component="section" sx={{ width: '500px', textAlign: 'center', marginLeft: '500px' }}>
      <h1>{t('Registration Form')}</h1>
      <form onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          label={t("Username")}
          margin="normal"
          {...register('username')}
          error={!!errors.username}
          helperText={errors.username?.message}
        />
        <TextField
          fullWidth
          label={t("Email")}
          margin="normal"
          type="email"
          {...register('email')}
          error={!!errors.email}
          helperText={errors.email?.message}
        />
        <TextField
          fullWidth
          label={t("Password")}
          margin="normal"
          type="password"
          {...register('password')}
          error={!!errors.password}
          helperText={errors.password?.message}
        />
        <TextField
          fullWidth
          label={t("ConfirmPassword")}
          margin="normal"
          type="password"
          {...register('confirmPassword')}
          error={!!errors.confirmPassword}
          helperText={errors.confirmPassword?.message}
        />

        <Button
          variant="contained"
          fullWidth
          type="submit"
          sx={{ marginTop: '10px' }}
          disabled={loading}
        >
          {t('Register')}
        </Button>

        <Typography sx={{ mt: 2 }}>
          {t('Already have an account?')}
          <Link component={RouterLink} to="/login" sx={{ ml: 1 }}>
            {t('Login')}
          </Link>
        </Typography>
      </form>
    </Box>
    </>
  );
}
