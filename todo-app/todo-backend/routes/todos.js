const express = require('express');
const { Todo } = require('../mongo');
const { get, set } = require('../redis') 
const router = express.Router();

const ADDED_TODOS_REDIS_KEY = "added_todos"

/* GET todos listing. */
router.get('/', async (_, res) => {
  const todos = await Todo.find({})
  res.send(todos);
});

/* POST todo to listing. */
router.post('/', async (req, res) => {
  const todo = await Todo.create({
    text: req.body.text,
    done: false
  })

  const addedTodos = Number(await get(ADDED_TODOS_REDIS_KEY)) ?? 0 // 0 if no ADDED_TODOS_REDIS_KEY value exist in Redis yet
  set(ADDED_TODOS_REDIS_KEY, addedTodos + 1) 

  res.send(todo);
});

const singleRouter = express.Router();

const findByIdMiddleware = async (req, res, next) => {
  const { id } = req.params
  req.todo = await Todo.findById(id)
  if (!req.todo) return res.sendStatus(404)

  next()
}

/* DELETE todo. */
singleRouter.delete('/', async (req, res) => {
  await req.todo.delete()  
  res.sendStatus(200);
});

/* GET todo. */
singleRouter.get('/', async (req, res) => {
  res.send(req.todo)
});

/* PUT todo. */
singleRouter.put('/', async (req, res) => {
  const updatedTodo = req.body

  console.log(updatedTodo)

  if (!updatedTodo) {
    return res.sendStatus(400)
  }

  if (updatedTodo.text) {
    req.todo.text = updatedTodo.text
  }

  if (updatedTodo.done !== undefined) {
    req.todo.done = updatedTodo.done
  }

  await req.todo.save()

  res.send(req.todo)
});

router.use('/:id', findByIdMiddleware, singleRouter)


module.exports = router;
