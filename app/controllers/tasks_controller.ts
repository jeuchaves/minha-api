import type { HttpContext } from '@adonisjs/core/http'
import vine from '@vinejs/vine'

import { createTaskValidator, updateTaskValidator } from '#validators/task'
import Task from '#models/task'

export default class TasksController {
  async index({}: HttpContext) {
    return await Task.query().orderBy('id', 'asc')
  }

  async store({ request, response }: HttpContext) {
    const payload = await vine.validate({ schema: createTaskValidator, data: request.all() })
    const task = await Task.create(payload)
    return response.created(task)
  }

  async show({ params, response }: HttpContext) {
    const task = await Task.find(params.id)
    if (!task) return response.notFound({ message: 'Task not found' })
    return task
  }

  async update({ params, request, response }: HttpContext) {
    const task = await Task.find(params.id)
    if (!task) return response.notFound({ message: 'Task not found' })
    const payload = await vine.validate({ schema: updateTaskValidator, data: request.all() })
    task.merge(payload)
    await task.save()
    return task
  }

  async destroy({ params, response }: HttpContext) {
    const task = await Task.find(params.id)
    if (!task) return response.notFound({ message: 'Task not found' })
    await task.delete()
    return response.noContent()
  }
}
