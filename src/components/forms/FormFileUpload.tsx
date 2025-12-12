"use client";

import { getFieldError, hasFieldError, zodValidator } from "@/lib/validations";
import { AttachFile, CloudUpload, Delete } from "@mui/icons-material";
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  IconButton,
  Paper,
  Typography,
} from "@mui/material";
import { useField } from "@tanstack/react-form";
import React, { useRef } from "react";
import { z } from "zod";

interface FormFileUploadProps {
  name: string;
  form: any; // FormApi type
  validator?: z.ZodType<any>;
  label: string;
  accept?: string;
  multiple?: boolean;
  maxSize?: number; // in MB
  allowedTypes?: string[];
}

export function FormFileUpload({
  name,
  form,
  validator,
  label,
  accept,
  multiple = false,
  maxSize,
  allowedTypes,
}: FormFileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const field = useField({
    form,
    name,
    ...(validator && {
      validators: {
        onChange: zodValidator(validator),
      },
    }),
  });

  const hasError = hasFieldError(field);
  const errorMessage = getFieldError(field);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      if (multiple) {
        field.handleChange(Array.from(files));
      } else {
        field.handleChange(files[0] || null);
      }
    }
  };

  const handleRemoveFile = (indexToRemove?: number) => {
    if (multiple && typeof indexToRemove === "number") {
      const currentFiles = (field.state.value as File[]) || [];
      const newFiles = currentFiles.filter((_, index) => index !== indexToRemove);
      field.handleChange(newFiles.length > 0 ? newFiles : null);
    } else {
      field.handleChange(null);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const renderFileInfo = (file: File, index?: number) => (
    <Paper
      key={index || 0}
      elevation={1}
      sx={{ p: 2, mt: 1, display: "flex", alignItems: "center", gap: 1 }}
    >
      <AttachFile color="primary" />
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="body2" noWrap>
          {file.name}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {formatFileSize(file.size)}
        </Typography>
      </Box>
      <IconButton size="small" onClick={() => handleRemoveFile(index)} color="error">
        <Delete />
      </IconButton>
    </Paper>
  );

  const files = field.state.value as File[] | File | null;
  const hasFiles = multiple ? files && Array.isArray(files) && files.length > 0 : !!files;

  return (
    <FormControl fullWidth margin="normal" error={hasError}>
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleFileSelect}
        style={{ display: "none" }}
      />

      <Box>
        <Typography variant="subtitle2" gutterBottom>
          {label}
        </Typography>

        <Button
          variant="outlined"
          startIcon={<CloudUpload />}
          onClick={() => fileInputRef.current?.click()}
          fullWidth
          sx={{ mb: 1 }}
        >
          {hasFiles ? "Change File(s)" : "Select File(s)"}
        </Button>

        {maxSize && (
          <Typography variant="caption" color="text.secondary" display="block">
            Maximum file size: {maxSize}MB
          </Typography>
        )}

        {allowedTypes && (
          <Typography variant="caption" color="text.secondary" display="block">
            Allowed types: {allowedTypes.join(", ")}
          </Typography>
        )}

        {hasFiles && (
          <Box sx={{ mt: 1 }}>
            {multiple
              ? (files as File[]).map((file, index) => renderFileInfo(file, index))
              : renderFileInfo(files as File)}
          </Box>
        )}
      </Box>

      {errorMessage && <FormHelperText>{errorMessage}</FormHelperText>}
    </FormControl>
  );
}
