
import React, { Component } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity
} from 'react-native';

import Heading from './Heading';
import Input from './Input';

class App extends Component {

  constructor() {
    super();

    this.state = {
      inputValue: '',
      todos: [],
      type: 'All',
      nextTodoIndex: 0
    };
  }

  // Update input value
  inputChange(inputValue) {
    this.setState({ inputValue });
  }

  // Add a new todo
  addTodo() {
    const { inputValue, nextTodoIndex } = this.state;

    if (!inputValue.trim()) {
      return;
    }

    const newTodo = {
      title: inputValue.trim(),
      todoIndex: nextTodoIndex,
      complete: false
    };

    this.setState(
      (prevState) => ({
        todos: [...prevState.todos, newTodo],
        inputValue: '',
        nextTodoIndex: prevState.nextTodoIndex + 1
      }),
      () => {
        console.log('State:', this.state);
      }
    );
  }

  // Mark todo as completed or incomplete
  toggleTodo(index) {
    this.setState(
      (prevState) => ({
        todos: prevState.todos.map((todo) =>
          todo.todoIndex === index
            ? { ...todo, complete: !todo.complete }
            : todo
        )
      }),
      () => {
        console.log('Updated Todos:', this.state.todos);
      }
    );
  }

  // Delete a todo
  deleteTodo(index) {
    this.setState(
      (prevState) => ({
        todos: prevState.todos.filter(
          (todo) => todo.todoIndex !== index
        )
      }),
      () => {
        console.log('After Delete:', this.state.todos);
      }
    );
  }

  // Change the current filter
  changeFilter(type) {
    this.setState(
      { type },
      () => {
        console.log('Selected Filter:', this.state.type);
      }
    );
  }

  render() {
    const { inputValue, todos, type } = this.state;

    // Filter todos
    const filteredTodos = todos.filter((todo) => {
      if (type === 'Active') {
        return !todo.complete;
      }

      if (type === 'Complete') {
        return todo.complete;
      }

      return true;
    });

    return (
      <View style={styles.container}>

        <ScrollView
          keyboardShouldPersistTaps="always"
          style={styles.content}
        >

          <Heading />

          <Input
            inputValue={inputValue}
            inputChange={(text) =>
              this.inputChange(text)
            }
          />

          {/* Todo List */}
          {filteredTodos.map((todo) => (
            <View
              key={todo.todoIndex}
              style={styles.todoItem}
            >

              <Text style={[
                styles.todoText,
                todo.complete && styles.completed
              ]}>
                {todo.title}
              </Text>

              <TouchableOpacity
                onPress={() =>
                  this.toggleTodo(todo.todoIndex)
                }
              >
                <Text style={styles.doneText}>
                  {todo.complete ? 'Undo' : 'Done'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  this.deleteTodo(todo.todoIndex)
                }
              >
                <Text style={styles.deleteText}>
                  Delete
                </Text>
              </TouchableOpacity>

            </View>
          ))}

          {/* Submit Button */}
          <TouchableOpacity
            style={styles.submitButton}
            onPress={() => this.addTodo()}
          >
            <Text style={styles.submitText}>
              Submit
            </Text>
          </TouchableOpacity>

        </ScrollView>

        {/* Bottom Filter Tab Bar */}
        <View style={styles.tabBar}>

          {['All', 'Active', 'Complete'].map((tab) => (
            <TouchableOpacity
              key={tab}
              style={styles.tabButton}
              onPress={() => this.changeFilter(tab)}
            >
              <Text style={[
                styles.tabText,
                type === tab && styles.activeTab
              ]}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}

        </View>

      </View>
    );
  }
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  content: {
    flex: 1,
    paddingTop: 60,
  },

  // Todo list
  todoItem: {
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eeeeee',
    flexDirection: 'row',
    alignItems: 'center',
  },

  todoText: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
  },

  completed: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },

  doneText: {
    color: 'green',
    marginHorizontal: 10,
    fontSize: 13,
  },

  deleteText: {
    color: 'red',
    marginRight: 5,
    fontSize: 13,
  },

  // Submit button
  submitButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 12,
    paddingHorizontal: 30,
    alignSelf: 'flex-end',
    marginTop: 10,
    marginRight: 20,
    borderRadius: 3,
  },

  submitText: {
    color: '#333333',
    fontSize: 14,
    textAlign: 'center',
  },

  // Bottom tabs
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#dddddd',
  },

  tabButton: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderRightWidth: 1,
    borderRightColor: '#eeeeee',
  },

  tabText: {
    color: '#888888',
    fontSize: 13,
  },

  activeTab: {
    color: '#333333',
    fontWeight: 'bold',
  },

});

export default App;
