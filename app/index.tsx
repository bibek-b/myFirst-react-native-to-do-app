import {
  Alert,
  Button,
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { Feather, EvilIcons, AntDesign } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Task = {
  title: String;
  completed: boolean;
};

export default function Home() {
  // const [taskList, setTaskList] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    loadTasksFromStorage();
  },[]);

  useEffect(() => {
    saveTasksToStorage(tasks);
  },[tasks])

  const handleToggleTask = (idx: number) => {
    setTasks((prev) =>
      prev.map((task, i) =>
        i === idx ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleAdd = () => {
    setModalOpen(true);
  };
  const handleAddTask = () => {
    const trimmedInput = input.trim();
    if (!trimmedInput) {
      Alert.alert("Please enter valid task!");
      return;
    }
    if (tasks.some((task) => task.title === trimmedInput)) {
      Alert.alert("Task already exists!");
      return;
    }
    setTasks((prev) => [...prev, { title: trimmedInput, completed: false }]);
    setInput("");
    setModalOpen(false);
  };
  const handleDeleteTask = (idx: number) => {
    setTasks((prev) => prev.filter((_, i) => i !== idx));
  };

  const today = new Date();
  const options = { year: "numeric", month: "long", day: "numeric"};
  const formattedDate = today.toLocaleDateString("en-us", options);

  const saveTasksToStorage = async (tasks: Task[]) => {
    try {
        await AsyncStorage.setItem("tasks",JSON.stringify(tasks));
    } catch (error) {
      console.log("Error saving tasks: ", error);
    }
  }

  const loadTasksFromStorage = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem("tasks");
      if(storedTasks){
        setTasks(JSON.parse(storedTasks));
      }
    } catch (error) {
      console.log("Error loading tasks: ",error);
    }
  }

  return (
    <View style={styles.bodyContainer}>
      <View style={styles.todayContainer}>
        <Text style={styles.todayText}>Today</Text>
        <Text style={styles.DateText}>{formattedDate}</Text>
      </View>
      <View>
        <TouchableOpacity style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.taskContainer}>
        {tasks.length > 0 ? (
          tasks.map((task, idx) => (
            <View key={idx} style={styles.taskItem}>
             <View style={styles.taskText}>
               {task.completed ? (
                <AntDesign
                  name="checksquare"
                  size={20}
                  onPress={() => handleToggleTask(idx)}
                  color="white"
                />
              ) : (
                <Feather
                  name="square"
                  size={20}
                  onPress={() => handleToggleTask(idx)}
                  color="white"
                />
              )}
               <Text style={[styles.taskText, task.completed && styles.taskItemCompleted]}>{task.title}</Text> 
             </View>
              <EvilIcons
                name="trash"
                size={24}
                color="red"
                onPress={() => handleDeleteTask(idx)}
              />
            </View>
          ))
        ) : (
          <View style={styles.emptyTaskContainer}>
            <Text style={styles.emptyTaskText}>No Tasks Yet!</Text>
            <Text style={styles.emptyTaskText}> Common man! What the Man would you.</Text>
            <Text style={styles.emptyTaskText}>Add Your Task Right now.</Text>
          </View>
        )}
      </View>
      <Modal visible={modalOpen} animationType="fade" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalView}>
            <Text style={styles.modalHeaderText}>Add Your Task</Text>
            <TouchableOpacity
              style={styles.modalCloseBtn}
              onPress={() => setModalOpen(false)}
            >
              <Feather name="x" size={30} />
            </TouchableOpacity>
            <TextInput
              value={input}
              onChangeText={setInput}
              placeholder="Enter Your Task Here....."
              style={styles.modalInputBox}
            />
            <TouchableOpacity onPress={handleAddTask} style={styles.saveBtn}>
              <Text style={styles.saveBtnText}>Save</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  todayContainer: {
    // paddingLeft: 10
  },
  todayText: {
    color: "white",
    fontWeight: 600,
    fontSize:30,
  },
  DateText: {
    color: "white",
    opacity: 0.7
  },
  bodyContainer : {
    flex: 1,
    backgroundColor: "#1a1a1a",
    padding: 10,
  },
  button: {
    width: 70,
    height: 70,
    borderRadius: 50,
    backgroundColor: "#2172f3ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    top: 540,
    right: 20,
  },
  buttonText: {
    fontSize: 40,
    color: "white",
  },
  taskContainer: {
    width: 350,
    paddingTop: 20,
    paddingBottom: 20,
    gap: 10,
  },
  taskItem: {
    width: 335,
    borderRadius: 10,
    padding: 10,
    // marginLeft: 10,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#2d2d2dff",

    //ios shadow
    shadowColor: "#fff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,

    //android shadow
    // elevation: 1,
    // borderWidth: 1,
    // borderColor: "gray"
    
  },
  taskText : {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    fontSize: 20,
    color: "white"
  },
  taskItemCompleted : {
    textDecorationLine: "line-through",
    color: 'gray',
  },
  emptyTaskContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
  },
  emptyTaskText: {
    fontSize: 25,
    color: "white",
    textAlign: "center"
  },
  modalContainer: {
    // width: 400,
    // height: 800,
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
 
  modalView: {
    width: 300,
    height: 200,
    display: "flex",
    // flex: 1,
    justifyContent: "center",
    backgroundColor: "white",
    borderRadius: 5,
    elevation: 4,
    padding: 15,
    gap: 10,
  },
   modalHeaderText: {
      fontSize: 30,
      fontWeight: 500
  },
  modalInputBox: {
    borderWidth: 1,
    borderRadius: 5,
    width: 280,
    padding: 10,
    fontSize: 18,
    marginTop: 30,
  },
  modalCloseBtn: {
    position: "absolute",
    top: 15,
    right: 5,
  },
  saveBtn: {
    backgroundColor: "#2172f3ff",
    width: 70,
    paddingLeft: 10,
    paddingRight: 10,
    paddingTop: 5,
    paddingBottom: 5,
    borderRadius: 5,
  },
  saveBtnText: {
    fontSize: 20,
    color: "white",
  },
});
