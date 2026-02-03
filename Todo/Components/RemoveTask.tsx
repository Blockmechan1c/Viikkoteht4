import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'tasks';

export const removeTask = async (index: number) => {
  try {
    const stored = await AsyncStorage.getItem(TASKS_KEY);
    const tasks: string[] = stored ? JSON.parse(stored) : [];

    tasks.splice(index, 1);

    await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Error removing task:', error);
  }
};