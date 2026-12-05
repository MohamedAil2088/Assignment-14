"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    password;
    phone;
    age;
    notebooks = [];
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.phone = phone;
        this.age = age;
        if (!Number.isFinite(age) || age < 18 || age > 60) {
            throw new Error("Age must be between 18 and 60.");
        }
    }
    displayInfo() {
        console.log({
            id: this.id,
            name: this.name,
            email: this.email,
            phone: this.phone,
            age: this.age,
        });
    }
    addNotebook(notebook) {
        this.notebooks.push(notebook);
    }
    removeNotebook(notebook) {
        const index = this.notebooks.indexOf(notebook);
        if (index !== -1) {
            this.notebooks.splice(index, 1);
        }
    }
}
const user = new User(1, "mohamed", "ali@gmail.com", "123456", "01111111111", 22);
user.displayInfo();
class Admin extends User {
    manageNotes(notebook, noteId) {
        return notebook.removeNote(noteId);
    }
}
class Note {
    id;
    title;
    content;
    userId;
    constructor(id, title, content, userId) {
        this.id = id;
        this.title = title;
        this.content = content;
        this.userId = userId;
    }
    preview() {
        if (this.content.length <= 30) {
            return this.content;
        }
        return this.content.slice(0, 30) + "...";
    }
}
class NoteBook {
    notes = [];
    addNote(id, title, content, author) {
        const note = new Note(id, title, content, author);
        this.notes.push(note);
    }
    removeNote(noteId) {
        const index = this.notes.findIndex((note) => note.id === noteId);
        if (index === -1) {
            return false;
        }
        this.notes.splice(index, 1);
        return true;
    }
}
const firstNotebook = new NoteBook();
const secondNotebook = new NoteBook();
user.addNotebook(firstNotebook);
user.addNotebook(secondNotebook);
user.removeNotebook(secondNotebook);
secondNotebook.addNote(201, "note", "content", user);
console.log(secondNotebook.removeNote(201));
const authorNote = new Note(301, "note", "content", user);
console.log(authorNote.userId.id);
console.log(authorNote.userId === user);
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index === -1) {
            return false;
        }
        this.items.splice(index, 1);
        return true;
    }
    getAllItems() {
        return [...this.items];
    }
}
