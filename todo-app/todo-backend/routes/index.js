const express = require('express');
const router = express.Router();
const { get } = require('../redis')
const configs = require('../util/config')

const ADDED_TODOS_REDIS_KEY = "added_todos"

let visits = 0

/* GET index data. */
router.get('/', async (req, res) => {
  visits++

  res.send({
    ...configs,
    visits
  });
});

/* GET statistics. */
router.get('/statistics', async (_, res) => {
  const addedTodos = Number(await get(ADDED_TODOS_REDIS_KEY)) ?? 0 // 0 if no ADDED_TODOS_REDIS_KEY value exist in Redis yet

  res.send({
    [ADDED_TODOS_REDIS_KEY]: addedTodos
  });
});

module.exports = router;
