import React, { useEffect, useState } from 'react';
import { View, TextInput, Button, FlatList, Text } from 'react-native';
import { addTask } from '../Components/SaveTask';
import { getTasks } from '../Components/ReadTask';
import { removeTask } from '../Components/RemoveTask';
import { clearTasks } from '../Components/ClearTask';
import AsyncStorage from '@react-native-async-storage/async-storage';

console.log("Todo screen mounted");

export default function Todo() {

    const [tasks, setTasks] = useState<string[]>([]);
    const [input, setInput] = useState('');

    const loadTasks = async () => {
        const stored = await getTasks();
        setTasks(stored);
    };

    const handleAdd = async () => {
        if (!input.trim()) return;

        await addTask(input);  // saves to AsyncStorage
        setInput('');
        loadTasks();           // updates FlatList
    };

    const handleRemove = async (index: number) => {
        await removeTask(index);
        loadTasks();
    };

    useEffect(() => {
        loadTasks();
    }, []);

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ fontSize: 24, fontWeight: 'bold' }}>Todo list</Text>
            <TextInput
                value={input}
                onChangeText={setInput}
                placeholder="Enter task"
                style={{ borderWidth: 1, padding: 10, marginBottom: 10 }}
            />

            <Button title="Add Task" onPress={handleAdd} />

            <FlatList
                data={tasks}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item, index }) => (
                    <Text
                        onPress={() => handleRemove(index)}
                        style={{ padding: 10, fontSize: 18 }}
                    >
                        {item}
                    </Text>
                )}
            />
            <Button
                title="Clear All"
                onPress={async () => {
                    await clearTasks();
                    loadTasks();
                }}
            />

        </View>
    );
}
