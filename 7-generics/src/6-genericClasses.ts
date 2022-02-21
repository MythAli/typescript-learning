class DataStorage<T extends string | number | boolean> {
  private data: T[] = [];

  addItem(item: T) {
    this.data.push(item);
  }

  removeItem(item: T) {
    this.data.splice(this.data.indexOf(item), 1);
  }
  // For an object, indexOf will always return '-1', because we are working with non primitive values, like objects or arrays. When we pass in the object we want to remove into the "removeItem" function, that object is treated as a new object, with a different address that is not actually pointing to the address of the object we are trying to remove, and since the address won't be found in our data array, indexOf will return "-1", and "-1" starts counting from the end of the array, therefor always removing the last object. We can in certain ways work our way around that, but for now we will just specify "T" as of either of these 3 types (string, number, boolean)

  getItems() {
    return [...this.data];
  }
}

const textStorage = new DataStorage<string>();
// Here we specified that our generic type will be string, so will only be allowed to store strings
textStorage.addItem('Ali');
textStorage.addItem('Max');
textStorage.removeItem('Max');
console.log(textStorage.getItems());

const numberStorage = new DataStorage<number>();
// Here we specified that our generic type will be number, so will only be allowed to store numbers
numberStorage.addItem(1);
numberStorage.addItem(2);
numberStorage.removeItem(2);
console.log(numberStorage.getItems());


// We can also add more than one generic type, and if needed add generic types to the methods, it is really flexible.