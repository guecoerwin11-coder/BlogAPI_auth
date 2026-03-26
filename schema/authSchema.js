const { z } = require('zod')

const registerSchema = z.object({
    name: z.string({
        required_error: "must be a true name"
    })
    .min(10)
    .max(100)
    .trim(),

    email: z.string({
        required_error: "email must be required"
    })
    .email('provide a valid email')
    .toLowerCase(),

    password: z.string({
        required_error: 'must be valid credentials'
    })
    .min(8, 'must at least 8 characters')
    .max(64, 'maximum characters is 64')
})

const loginSchema = z.object({
    email: z.string({
        required_error: 'must be registered email'
    })
    .email('email is required'),

    password: z.string({
        required_error: "password is required input"
    })
    .min(8,'must at least 8 characters' )
    .max(64, 'maximum characters is 64')
})


module.exports = {
    registerSchema,
    loginSchema
}