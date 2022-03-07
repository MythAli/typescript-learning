import ProjectInput from './components/project-input.js';
import ProjectList from './components/project-list.js';

// We should fix config : ("module": "es2015") & comment out ("outFile": "./dist/bundle.js")
// We should also fix index.html to reference app.js, and add type="module"

new ProjectInput();
new ProjectList('active');
new ProjectList('finished');
