# First to create our config file that can be used for a lot of things, one of which is to help us compile multiple files, we run the below command, which will create tsconfig.json
tsc --init
# Now all we need to do is run the below code and it will comile all files
tsc
# And for watch mode
tsc -w