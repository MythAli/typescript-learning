// never
function generateError(message, code) {
    throw { message: message, errorCode: code };
} // This function returns nothing, not even undefined
generateError('An error occured', 500);
