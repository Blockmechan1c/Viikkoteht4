import AsyncStorage from '@react-native-async-storage/async-storage';

const TASKS_KEY = 'tasks';

export const getTasks = async () => {
  try {
    const stored = await AsyncStorage.getItem(TASKS_KEY);

    try {
      return stored ? JSON.parse(stored) : [];
    } catch {
      console.log("Corrupted JSON detected in getTasks, resetting");
      await AsyncStorage.removeItem(TASKS_KEY);
      return [];
    }
  } catch (error) {
    console.error('Error reading tasks:', error);
    return [];
  }
};
