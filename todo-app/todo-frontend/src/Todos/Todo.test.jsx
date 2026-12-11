import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import Todo from './Todo'

afterEach(cleanup)

test('shows an unfinished todo and requests completion when clicked', () => {
  const todo = { _id: '1', text: 'Buy milk', done: false }
  const completeTodo = vi.fn()

  render(<Todo todo={todo} completeTodo={completeTodo} deleteTodo={vi.fn()} />)

  expect(screen.getByText('Buy milk')).toBeTruthy()
  expect(screen.getByText('This todo is not done')).toBeTruthy()

  fireEvent.click(screen.getByRole('button', { name: 'Set as done' }))

  expect(completeTodo).toHaveBeenCalledExactlyOnceWith(todo)
})

test('shows a completed todo without a completion button', () => {
  const todo = { _id: '1', text: 'Buy milk', done: true }

  render(<Todo todo={todo} completeTodo={vi.fn()} deleteTodo={vi.fn()} />)

  expect(screen.getByText('Buy milk')).toBeTruthy()
  expect(screen.getByText('This todo is done')).toBeTruthy()
  expect(screen.queryByRole('button', { name: 'Set as done' })).toBeNull()
})
