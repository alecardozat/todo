export default class Task {
  static ID = 0;
  constructor(title, description) {
    Task.ID++;
    this.id = Task.ID;
    this.title = title;
    this.description = description;
  }
}
