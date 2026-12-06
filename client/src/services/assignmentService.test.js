import { describe, test, expect, beforeEach, afterEach, vi } from 'vitest';

import {
  getAssignments,
  createAssignment,
  updateAssignment,
  deleteAssignment
} from './assignmentService';

describe('Assignment Service Tests', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  test('getAssignments should return all assignments', async () => {
    const assignments = [
      { id: 1, title: 'Programming Homework' }
    ];

    fetch.mockResolvedValue({
      ok: true,
      json: async () => assignments
    });

    const result = await getAssignments();

    expect(result).toEqual(assignments);
  });

  test('getAssignments should handle errors', async () => {
    fetch.mockResolvedValue({ ok: false });

    await expect(getAssignments()).rejects.toThrow(
      'Unable to load assignments.'
    );
  });

  test('createAssignment should create an assignment', async () => {
    const assignment = {
      id: 1,
      title: 'Math Homework',
      priority: 'High'
    };

    fetch.mockResolvedValue({
      ok: true,
      json: async () => assignment
    });

    const result = await createAssignment(
      'Math Homework',
      '2026-12-10',
      'High'
    );

    expect(result).toEqual(assignment);
  });

  test('createAssignment should handle errors', async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Please select a valid priority.' })
    });

    await expect(
      createAssignment('Math Homework', '2026-12-10', 'Urgent')
    ).rejects.toThrow('Please select a valid priority.');
  });

  test('updateAssignment should update completion status', async () => {
    const assignment = { id: 1, completed: true };

    fetch.mockResolvedValue({
      ok: true,
      json: async () => assignment
    });

    const result = await updateAssignment(1, true);

    expect(result).toEqual(assignment);
  });

  test('updateAssignment should handle errors', async () => {
    fetch.mockResolvedValue({
      ok: false,
      json: async () => ({ message: 'Assignment not found.' })
    });

    await expect(updateAssignment(999, true)).rejects.toThrow(
      'Assignment not found.'
    );
  });

  test('deleteAssignment should delete an assignment', async () => {
    const resultData = {
      message: 'Assignment deleted successfully.'
    };

    fetch.mockResolvedValue({
      ok: true,
      json: async () => resultData
    });

    const result = await deleteAssignment(1);

    expect(result).toEqual(resultData);
  });

  test('deleteAssignment should handle errors', async () => {
    fetch.mockResolvedValue({ ok: false });

    await expect(deleteAssignment(1)).rejects.toThrow(
      'Unable to delete assignment.'
    );
  });
});