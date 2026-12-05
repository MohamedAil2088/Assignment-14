// part A
// 1
class User {
  private notebooks: NoteBook[] = [];
  constructor(
    public id: number,
    protected name: string,
    public email: string,
    private password: string,
    private phone: string,
    private readonly age: number,
  ) {
    if (!Number.isFinite(age) || age < 18 || age > 60) {
      throw new Error("Age must be between 18 and 60.");
    }
  }

  displayInfo(): void {
    console.log({
      id: this.id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      age: this.age,
    });
  }
  addNotebook(notebook: NoteBook): void {
    this.notebooks.push(notebook);
  }

  removeNotebook(notebook: NoteBook): void {
    const index = this.notebooks.indexOf(notebook);

    if (index !== -1) {
      this.notebooks.splice(index, 1);
    }
  }
}

const user = new User(
  1,
  "mohamed",
  "ali@gmail.com",
  "123456",
  "01111111111",
  22,
);
user.displayInfo();
// /////////////////////////////////////////////////////////

//  2

class Admin extends User {
  manageNotes(
    notebook: { removeNote(noteId: number): boolean },
    noteId: number,
  ): boolean {
    return notebook.removeNote(noteId);
  }
}
// ////////////////////////////////////////////////////

//  3

class Note {
  constructor(
    public id: number,
    public title: string,
    public content: string,
    public userId: User,
  ) {}
  preview(): string {
    if (this.content.length <= 30) {
      return this.content;
    }
    return this.content.slice(0, 30) + "...";
  }
}
// ////////////////////////////////////////////////

//  4

class NoteBook {
  private readonly notes: Note[] = [];

  addNote(id: number, title: string, content: string, author: User): void {
    const note = new Note(id, title, content, author);
    this.notes.push(note);
  }

  removeNote(noteId: number): boolean {
    const index = this.notes.findIndex((note) => note.id === noteId);

    if (index === -1) {
      return false;
    }

    this.notes.splice(index, 1);
    return true;
  }
}
// ///////////////////////////////////////////////////////

// 5
const firstNotebook = new NoteBook();
const secondNotebook = new NoteBook();

user.addNotebook(firstNotebook);
user.addNotebook(secondNotebook);

user.removeNotebook(secondNotebook);

secondNotebook.addNote(201, "note", "content", user);
console.log(secondNotebook.removeNote(201));

// //////////////////////////////////////////////

// 6

const authorNote = new Note(301, "note", "content", user);

console.log(authorNote.userId.id);
console.log(authorNote.userId === user);

// //////////////////////////////////////////////////////

// 7

class Storage<T> {
  private readonly items: T[] = [];

  addItem(item: T): void {
    this.items.push(item);
  }

  removeItem(item: T): boolean {
    const index = this.items.indexOf(item);

    if (index === -1) {
      return false;
    }

    this.items.splice(index, 1);
    return true;
  }

  getAllItems(): T[] {
    return [...this.items];
  }
}

// ///////////////////////////////////////////////

// part B


//  2

// Inheritance      ===> (Admin  -> User)  ====>  Admin extends User and inherits its behavior.
// Aggregation      ===> (User -> NoteBook)  ====>  A user can have multiple notebooks. A notebook can still exist after it is removed from the user's collection.
// Composition      ===> (NoteBook  -> Note)  ====>  	A notebook creates and manages the notes in its own collection.
// Association      ===> (Note  -> User)  ====>  	Each note references the user who wrote it. A user can write multiple notes.

