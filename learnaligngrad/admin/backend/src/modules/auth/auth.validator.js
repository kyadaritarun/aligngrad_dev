const { z } = require('zod');

exports.loginSchema = {
  body: z.object({
    email: z.string().trim().email('Enter a valid email address.'),
    password: z.string().min(1, 'Password is required.')
  }).strict()
};
