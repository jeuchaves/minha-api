import vine from '@vinejs/vine'

export const createTaskValidator = vine.object({
  title: vine.string().trim().minLength(3),
  done: vine.boolean().optional(),
})

export const updateTaskValidator = vine.object({
  title: vine.string().trim().minLength(3).optional(),
  done: vine.boolean().optional(),
})
