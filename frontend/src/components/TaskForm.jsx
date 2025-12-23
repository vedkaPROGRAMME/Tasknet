import React from 'react';

export default function TaskForm({ onTaskCreated }) {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        setIsSubmitting(true);
        try {
            await onTaskCreated({ title, description });
            setTitle('');
            setDescription('');
        } catch (error) {
            console.error('Error creating task:', error);
            alert('Failed to create task');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <div className="form-group">
                <input
                    type="text"
                    placeholder="Task title *"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={isSubmitting}
                    required
                />
            </div>
            <div className="form-group">
                <textarea
                    placeholder="Description (optional)"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    disabled={isSubmitting}
                    rows="3"
                />
            </div>
            <button type="submit" disabled={isSubmitting || !title.trim()}>
                {isSubmitting ? 'Adding...' : 'Add Task'}
            </button>
        </form>
    );
}
