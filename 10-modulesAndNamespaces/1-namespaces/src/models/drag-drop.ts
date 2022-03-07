namespace App {
  // We can put whatever code we want in here
  export interface Draggable {
    dragStartHandler(event: DragEvent): void; // DragEvent is a TypeScript Type
    dragEndHandler(event: DragEvent): void;
  }

  export interface DragTarget {
    dragOverHandler(event: DragEvent): void;
    dropHandler(event: DragEvent): void;
    dragLeaveHandler(event: DragEvent): void;
  }
}
