/// <reference path="components/project-list.ts" />
/// <reference path="components/project-input.ts" />
// In config file do this: ("outFile": "./dist/bundle.js"), so to tell typescript to compile and bundle all this code into one file "bundle.js", so that when it is compiled to JS, there would be no problems. We also need to set ("module": "amd") or another type that works with this bundling. Namespaces only tell TS where the code is, it has nothing to do with JS, that's why we need to bundle them into one file. We should also go to the dist folder and delete all older js compiled files, so that with the next compile only the bundle.js will remain. We also neet to point html to the bundle.js file.

namespace App {
  new ProjectInput();
  new ProjectList('active');
  new ProjectList('finished');
}
