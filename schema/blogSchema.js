const { z } = require('zod')

const createSchema = z.object({
    title: z.string({
        required_error: "head title is required"
    })
    .min(10)
    .max(100)
    .trim(),

    content: z.string({
        required_error: 'this required contents fields'
    })
    .min(10)
    .max(100)
    .trim()
})

const updateSchema = z.object({
     title: z.string({
        required_error: "head title is required"
    })
    .min(10)
    .max(100)
    .trim()
    .optional(),

    content: z.string({
        required_error: 'this required contents fields'
    })
    .min(10)
    .max(100)
    .trim()
    .optional()
})

module.exports = {
    createSchema,
    updateSchema
}