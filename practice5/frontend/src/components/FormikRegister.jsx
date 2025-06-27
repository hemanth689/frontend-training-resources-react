import React from 'react';
import { Box, TextField, Button } from '@mui/material';
import { useFormik } from 'formik';
import { basicSchema } from '../schemas/validation';


export default function Register() {
  const {values, errors, handleChange, handleBlur} = useFormik({
    initialValues: {
      username:"",
      email:"",
      password:"",
      confirmPassword:"",
    },
    validationSchema:basicSchema,
  })
  
console.log(errors);
console.log(values);

  return (
      <Box component="section" sx={{width :'500px', textAlign:'center', marginLeft:'500px'}}>
        <h1>Registration Form</h1>
        <TextField
          fullWidth
          label="Username"
          name="username"
          margin="normal"
          value={values.username}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <TextField
          fullWidth
          label="Email"
          name="email"
          margin="normal"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <TextField
          fullWidth
          label="Password"
          name="password"
          margin="normal"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <TextField
          fullWidth
          label="ConfirmPassword"
          name="confirmPassword"
          margin="normal"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        <Button 
          variant="contained"
          fullWidth
          margin="normal"
          type="submit"
          sx={{marginTop:'10px'}}
        >
        Register
        </Button>
      </Box>
  );
}