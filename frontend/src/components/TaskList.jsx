import React from 'react';

export default function TaskList({ tasks, onTaskUpdate, onTaskDelete }) {
    const handleToggleComplete = async (task) => {
        try {
            await onTaskUpdate(task.id, { completed: !task.completed });
        } catch (error) {
            console.error('Error updating task:', error);
            alert('Failed to update task');
        }
    };

    const handleDelete = async (taskId) => {
        if (!confirm('Are you sure you want to delete this task?')) return;

        try {
            await onTaskDelete(taskId);
        } catch (error) {
            console.error('Error deleting task:', error);
            alert('Failed to delete task');
        }
    };

    if (tasks.length === 0) {
        return (
            <div className="empty-state">
                <p>No tasks yet. Create your first task above!</p>
            </div>
        );
    }

    return (
        <div className="task-list">
            {tasks.map((task) => (
                <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                    <div className="task-content">
                        <div className="task-header">
                            <input
                                type="checkbox"
                                checked={task.completed}
                                onChange={() => handleToggleComplete(task)}
                                className="task-checkbox"
                            />
                            <h3 className="task-title">{task.title}</h3>
                        </div>
                        {task.description && (
                            <p className="task-description">{task.description}</p>
                        )}
                        <div className="task-meta">
                            <span className="task-date">
                                {new Date(task.created_at).toLocaleDateString()}
                            </span>
                        </div>
                    </div>
                    <button
                        onClick={() => handleDelete(task.id)}
                        className="delete-btn"
                        title="Delete task"
                    >
                        ×
                    </button>
                </div>
            ))}
        </div>
    );
}
