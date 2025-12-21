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
 * Checks if two lists are the same.
 * @param {*} list1 
 * @param {*} list2 
 * @returns Whether or not the strings are the same length.
 */
function areSameLists(list1, list2) {
    for(let i = 0; i < list1.length; i++) {
        if(list1[i].isSameNode(list2[i])) return false;
    }

    return items.length == newItems.length;
}

/**
 * Adds commas to a number.
 * @param {number} num 
 * @returns the formatted number as a String.
 */
function addCommasToNumber(num) {
    let strNum = num.toString();

    if(strNum.length > 3) {
        for(let i = strNum.length-3; i >= 1; i -= 3) {
            strNum = strNum.substring(0, i) + ',' + strNum.substring(i);
        }
    }

    return strNum;
}

/**
 * Rolimons uses -1 for false and 1 for true in its schema. This function checks if the number is 1 (True) or -1 (False)
 * @param {number} num 
 * @returns Whether or not the number represent true or false.
 */
function isTrue(num) { return num == 1; } // FOr checking if the num is -1 or 1.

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