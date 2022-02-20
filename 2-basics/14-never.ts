// never
function generateError(message: string, code: number): never {
  throw { message, errorCode: code };
} // This function returns nothing, not even undefined

generateError('An error occured', 500);
