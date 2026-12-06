import { describe, test, expect, beforeEach, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

import {
  getAssignments,
  createAssignment,
  updateAssignment,
  deleteAssignment
} from './services/assignmentService';

vi.mock('./services/assignmentService', () => ({
  getAssignments: vi.fn(),
  createAssignment: vi.fn(),
  updateAssignment: vi.fn(),
  deleteAssignment: vi.fn()
}));

describe('College Productivity Manager Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    getAssignments.mockResolvedValue([]);
  });

  test('should display the application title', async () => {
    render(<App />);

    expect(
      screen.getByText('College Productivity Manager')
    ).toBeInTheDocument();

    await waitFor(() => {
      expect(getAssignments).toHaveBeenCalled();
    });
  });

  test('should display assignments loaded from the backend', async () => {
    getAssignments.mockResolvedValue([
      {
        id: 1,
        title: 'Programming Homework',
        due_date: '2026-12-10T00:00:00.000Z',
        completed: false,
        priority: 'High'
      }
    ]);

    render(<App />);

    expect(
      await screen.findAllByText('Programming Homework')
    ).toHaveLength(2);

    expect(
      screen.getAllByText('Priority: High')
    ).toHaveLength(2);
  });

  test('should create a new assignment', async () => {
    const user = userEvent.setup();

    createAssignment.mockResolvedValue({
      id: 2,
      title: 'Math Homework',
      due_date: '2026-12-10T00:00:00.000Z',
      completed: false,
      priority: 'High'
    });

    render(<App />);

    await user.type(
      screen.getByPlaceholderText('Assignment name'),
      'Math Homework'
    );

    await user.type(
      document.querySelector('input[type="date"]'),
      '2026-12-10'
    );

    await user.selectOptions(
      screen.getByRole('combobox'),
      'High'
    );

    await user.click(
      screen.getByRole('button', { name: 'Add Assignment' })
    );

    await waitFor(() => {
      expect(createAssignment).toHaveBeenCalledWith(
        'Math Homework',
        '2026-12-10',
        'High'
      );
    });

    expect(
      await screen.findAllByText('Math Homework')
    ).toHaveLength(2);
  });

  test('should complete an assignment', async () => {
    const user = userEvent.setup();

    getAssignments.mockResolvedValue([
      {
        id: 1,
        title: 'Programming Homework',
        due_date: '2026-12-10T00:00:00.000Z',
        completed: false,
        priority: 'Medium'
      }
    ]);

    updateAssignment.mockResolvedValue({
      id: 1,
      completed: true
    });

    render(<App />);

    await screen.findAllByText('Programming Homework');

    await user.click(
      screen.getAllByRole('button', { name: 'Complete' }).at(-1)
    );

    await waitFor(() => {
      expect(updateAssignment).toHaveBeenCalledWith(1, true);
    });
  });

  test('should delete an assignment', async () => {
    const user = userEvent.setup();

    getAssignments.mockResolvedValue([
      {
        id: 1,
        title: 'Programming Homework',
        due_date: '2026-12-10T00:00:00.000Z',
        completed: false,
        priority: 'Medium'
      }
    ]);

    deleteAssignment.mockResolvedValue({
      message: 'Assignment deleted successfully.'
    });

    render(<App />);

    await screen.findAllByText('Programming Homework');

    await user.click(
      screen.getByRole('button', { name: 'Delete' })
    );

    await waitFor(() => {
      expect(deleteAssignment).toHaveBeenCalledWith(1);
    });

    await waitFor(() => {
      expect(
        screen.queryAllByText('Programming Homework')
      ).toHaveLength(0);
    });
  });

  test('should display an error when assignments fail to load', async () => {
    getAssignments.mockRejectedValue(
      new Error('Unable to load assignments.')
    );

    render(<App />);

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('Unable to load assignments.');
  });

  test('should display an error when assignment creation fails', async () => {
    const user = userEvent.setup();

    createAssignment.mockRejectedValue(
      new Error('Unable to create assignment.')
    );

    render(<App />);

    await user.type(
      screen.getByPlaceholderText('Assignment name'),
      'Math Homework'
    );

    await user.type(
      document.querySelector('input[type="date"]'),
      '2026-12-10'
    );

    await user.click(
      screen.getByRole('button', { name: 'Add Assignment' })
    );

    expect(
      await screen.findByRole('alert')
    ).toHaveTextContent('Unable to create assignment.');
  });
});