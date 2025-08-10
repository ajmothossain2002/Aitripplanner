"use client";

import React from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  CircularProgress,
  Input,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import toast from "react-hot-toast";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

interface RegisterFormInputs {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  profile_pic: FileList;
}

interface ApiResponse {
  token?: string;
  message?: string;
}

const schema = yup.object({
  first_name: yup.string().required("First name is required"),
  last_name: yup.string().required("Last name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
  profile_pic: yup
    .mixed()
    .test("required", "Profile picture is required", (value: any) => {
      return value && value.length > 0;
    }),
});

const RegisterForm: React.FC = () => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RegisterFormInputs>({
    resolver: yupResolver(schema),
    defaultValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      profile_pic: undefined as any,
    },
  });

  const mutation = useMutation<ApiResponse, Error, RegisterFormInputs>({
    mutationFn: async (formData) => {
      const payload = new FormData();
      payload.append("first_name", formData.first_name);
      payload.append("last_name", formData.last_name);
      payload.append("email", formData.email);
      payload.append("password", formData.password);
      payload.append("profile_pic", formData.profile_pic[0]);

      const res = await axios.post<ApiResponse>(
        "https://wtsacademy.dedicateddevelopers.us/api/user/signup",
        payload,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (typeof window !== "undefined" && res.data.token) {
        localStorage.setItem("token", res.data.token);
      }

      return res.data;
    },
    onSuccess: () => {
      toast.success("User registered successfully!");
      reset();
      router.push("/login");
    },
    onError: (error: any) => {
      toast.error(error.message || "Registration failed");
    },
  });

  const onSubmit = (data: RegisterFormInputs) => {
    mutation.mutate(data);
  };

  return (
    <Box maxWidth={400} mx="auto" mt={5}>
      <Typography variant="h5" gutterBottom>
        Register
      </Typography>

      <form onSubmit={handleSubmit(onSubmit)} noValidate aria-busy={mutation.isPending}>
        <Controller
          name="first_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="First Name"
              fullWidth
              margin="normal"
              error={!!errors.first_name}
              helperText={errors.first_name?.message}
              disabled={mutation.isPending}
            />
          )}
        />

        <Controller
          name="last_name"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Last Name"
              fullWidth
              margin="normal"
              error={!!errors.last_name}
              helperText={errors.last_name?.message}
              disabled={mutation.isPending}
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Email"
              type="email"
              fullWidth
              margin="normal"
              error={!!errors.email}
              helperText={errors.email?.message}
              disabled={mutation.isPending}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field }) => (
            <TextField
              {...field}
              label="Password"
              type="password"
              fullWidth
              margin="normal"
              error={!!errors.password}
              helperText={errors.password?.message}
              disabled={mutation.isPending}
            />
          )}
        />

        <Controller
          name="profile_pic"
          control={control}
          render={({ field }) => (
            <Input
              type="file"
              inputProps={{ accept: "image/*" }}
              onChange={(e) => field.onChange(e.target.files)}
              disabled={mutation.isPending}
            />
          )}
        />
        {errors.profile_pic && (
          <Typography color="error" variant="body2" sx={{ mt: 1 }}>
            {errors.profile_pic.message}
          </Typography>
        )}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          sx={{ mt: 2 }}
          disabled={mutation.isPending}
        >
          {mutation.isPending ? <CircularProgress size={24} /> : "Register"}
        </Button>
      </form>
    </Box>
  );
};

export default RegisterForm;
