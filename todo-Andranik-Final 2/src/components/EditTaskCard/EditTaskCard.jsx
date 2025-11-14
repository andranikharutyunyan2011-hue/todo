import { useState } from "react";
import styles from "./EditTaskCard.module.css"

function EditTaskCard({ task, handleShowInfo, onSave }) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [startDate, setStartDate] = useState(task.startDate);
    const [finishDate, setFinishDate] = useState(task.finishDate);

    const handleTitleChange = (event) => {
        setTitle(event.target.value);

    }

    const handleDescripChage = (event) => {
        setDescription(event.target.value);
    }

    const handleStartDate = (event) => {
        setStartDate(event.target.value);
    }

    const handleFinishDate = (event) => {
        setFinishDate(event.target.value);
    }

    const handleSaveTask = () => {
        if (!title.trim() || !description.trim()) {
            alert("Title or description can not be empty !!!");
            return
        }


        onSave(
            {
                id: task.id,
                title, description,
                startDate,
                finishDate
            }
        )
    }

    return (
        <div className={styles.section} onClick={handleShowInfo}>
            <div className={styles.card}
                onClick={(e) => e.stopPropagation()}
            >
                <h1 className={styles.cardTitle}>Task</h1>
                <input
                    onChange={handleTitleChange}
                    value={title}
                    name="title"
                    type="text"
                    className={styles.title}
                    placeholder="Title"
                />
                <textarea
                    onChange={handleDescripChage}
                    value={description}
                    name="Description"
                    rows={3}
                    className={styles.description}
                    placeholder="Description"
                />
                <div className={styles.dateContainer}>
                    <label className={styles.label}>
                        Start date:
                        <input
                            type="date"
                            value={startDate}
                            onChange={handleStartDate}
                        />
                    </label>
                    <label className={styles.label}>
                        Finish  date:
                        <input
                            type="date"
                            value={finishDate}
                            onChange={handleFinishDate}
                        />
                    </label>
                </div>
                <button
                    className={styles.add}
                    onClick={handleSaveTask}
                >
                    Save changes
                </button>
            </div>
        </div>

    )
}

export default EditTaskCard;