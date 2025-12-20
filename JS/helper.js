/**
 * Checks if condition is true and throws and error if it is not.
 * @param {Boolean} condition 
 * @param {String} message 
 */
function assert(condition, message) {
    if(!condition) {
        throw new Error(message || "Assertion failed")
    }
}

/**
 * Searches a dictionary of one level to find a certain thing. Probably not the most efficient way of doing this but I'll fix that later.
 * TODO: make this better
 * @param {Map} map 
 * @param {number} index
 * @param {any} value
 */
function searchSimpleMap(map, index, value) {
    for(let element in map) {
        if(element[index] == value) return element;
    }

    return undefined;
}