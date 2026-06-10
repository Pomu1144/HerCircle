import { z } from 'zod'

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})

export const contactSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  organization: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters').max(2000),
  eventInterest: z.string().optional(),
})

export const eventRegistrationSchema = z.object({
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  organization: z.string().optional(),
  notes: z.string().optional(),
})

export const newsletterSchema = z.object({
  email: z.string().email('Invalid email address'),
  firstName: z.string().optional(),
})

export const donationSchema = z.object({
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Invalid email address'),
  amount: z.number().min(1, 'Minimum donation is $1'),
  type: z.enum(['ONE_TIME', 'MONTHLY', 'ANNUAL']),
  message: z.string().optional(),
  isAnonymous: z.boolean().default(false),
})

export const eventSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().min(1, 'Description is required'),
  shortDescription: z.string().optional(),
  category: z.string().min(1, 'Category is required'),
  location: z.string().min(1, 'Location is required'),
  isVirtual: z.boolean().default(false),
  virtualLink: z.string().url().optional().or(z.literal('')),
  startDate: z.string(),
  endDate: z.string(),
  capacity: z.number().optional(),
  price: z.number().default(0),
  status: z.enum(['DRAFT', 'PUBLISHED', 'CANCELLED', 'COMPLETED']),
  isFeatured: z.boolean().default(false),
})
