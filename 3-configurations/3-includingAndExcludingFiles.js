// To create the tsconfig.json file use this command "tsc --init"
// In the config file under the "compilerOptions" object we can add some of the following options:


// exclude array
// include array
// files arrar



const config = {
  "compilerOptions": {
    /*...*/
  },
  "exclude": [
    "node_modules", // This is the default if we don't add the exclude prop, but we have to include it if we do add it
    "test.ts",      // Excludes this file
    "test2.ts",     // Excludes this file
    "*.dev.ts",     // Exclude and files that contains ".dev.ts" like "test.dev.ts"
    "**/*.dev.ts",  // Any file that in any folder that contain ".dev.ts"
  ],
  "include": [
    "test3.ts",  // If we do add the include prop, only what's included in here will compile
    "folderName" // Include anything in the folder
  ],
  "files": [
    "test4.ts"   // Same as include but doesn't accept folders
  ]
};
