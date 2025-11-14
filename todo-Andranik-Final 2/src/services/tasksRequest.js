const BASE_URL = "http://localhost:3000/tasks";

export async function fetchTasks() {
try {
const res = await fetch(BASE_URL);
if (!res.ok) {
throw new Error("Fieled to reload tasks", error.message);
}

return res.json()
} catch (error) {
console.error(error);
return [];
}
}
export const createTask = async (task) => {
try {
const res = await fetch(BASE_URL, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(task),

});

if (!res.ok) {
throw new Error("Fieled to reload tasks", error.message);
}

return await res.json()
} catch (error) {
console.error(error);
return null;
}

}
// API call to delete a task
export const deleteTask = async (taskId) => {
    try {
      const res = await fetch(`${BASE_URL}/${taskId}`, {
        method: "DELETE"
      });
  
      if (!res.ok) {
        throw new Error(`Failed to delete task with id ${taskId}`);
      }
  
      return true;
    } catch (error) {
      console.error("Error deleting task:", error);
      return false;
    }
  };
  export const updateTask = async (taskId, data) => {
    try {
    const res = await fetch(`${BASE_URL}/${taskId}`, {
    method: "PUT",
    headers: {
    "Content-Type": "application/json"
    },
    body: JSON.stringify(data),
    
    }
    
    );
    
    if (!res.ok) {
    throw new Error("Fialed update task !!!");
    
    }
    
    return await res.json();
    } catch (error) {
    console.error(error.message);
    return null;
    }
    }