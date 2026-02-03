import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'tasks';

export const addTask = async (task: string) => {
  try {
    const stored = await AsyncStorage.getItem(TASKS_KEY);

    let tasks: string[] = [];

    try {
      tasks = stored ? JSON.parse(stored) : [];
    } catch {
      console.log("Corrupted JSON detected in addTask, resetting");
      tasks = [];
    }

    tasks.push(task);

    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error adding task:', error);
  }
};
