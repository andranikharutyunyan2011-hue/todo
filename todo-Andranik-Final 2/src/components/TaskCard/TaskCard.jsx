import React from 'react';
import styles from './TaskCard.module.css';

const formatDate = (dateStr) => {
  if (!dateStr) return "N/A";
  const date = new Date(dateStr);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}.${month}.${year}`;
};

const TaskCard = ({ task, onDelete, onEdit }) => {
  return (
    <div className={styles.card}>
      <h3>{task.title}</h3>
      <p>{task.description}</p>
      <p><strong>Start:</strong> {formatDate(task.startDate)}</p>
      <p><strong>Finish:</strong> {formatDate(task.finishDate)}</p>
      <div className={styles.buttonGroup}>
        <button className={styles.edit} onClick={() => onEdit(task.id)}>
          Edit
        </button>
        <button className={styles.delete} onClick={() => onDelete(task.id)}>
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;
