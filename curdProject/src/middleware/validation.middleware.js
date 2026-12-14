const Joi = require("joi");

const signupSchema = Joi.object({
  fullname: Joi.string().trim().min(2).max(30).required().messages({
    "string.empty": "Full name is required",
    "string.min": "Full name must be at least 2 characters",
  }),
  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Email is required",
    "string.email": "Please provide a valid email address",
  }),
  password: Joi.string().min(6).max(30).required().messages({
    "string.empty": "Password is required",
    "string.min": "Password must be at least 6 characters",
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email().lowercase().required().messages({
    "string.empty": "Email is required",
    "string.email": "Please provide a valid email address",
  }),
  password: Joi.string().required().messages({
    "string.empty": "Password is required",
  }),
});

const productSchema = Joi.object({
  productName: Joi.string().trim().min(2).max(100).required().messages({
    "any.required": "Product name is required",
    "string.empty": "Product name cannot be empty",
    "string.min": "Product name must be at least 2 characters",
    "string.max": "Product name cannot exceed 100 characters",
    "string.base": "Product name must be a string",
  }),

  category: Joi.string().trim().min(2).max(30).required().messages({
    "any.required": "Category is required",
    "string.empty": "Category cannot be empty",
    "string.min": "Category must be at least 2 characters",
    "string.max": "Category cannot exceed 30 characters",
  }),
  price: Joi.number().positive().required().messages({
    "any.required": "Price is required",
    "number.base": "Price must be a number",
    "number.positive": "Price must be greater than 0",
  }),

  quantity: Joi.number().integer().min(0).required().messages({
    "any.required": "Quantity is required",
    "number.base": "Quantity must be a number",
    "number.integer": "Quantity must be an integer",
    "number.min": "Quantity cannot be negative",
  }),

  brand: Joi.string().trim().min(1).max(50).required().messages({
    "any.required": "Brand name is required",
    "string.empty": "Brand name cannot be empty",
    "string.max": "Brand name cannot exceed 50 characters",
  }),
});

module.exports = { signupSchema, loginSchema, productSchema };
