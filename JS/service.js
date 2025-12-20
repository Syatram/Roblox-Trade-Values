/**
 * Gets the item detils for all items
 * @param {runtime.Port} port // port to send from
 * @param {String} message // recieved message 
 */
async function sendItemData(port, message) {
    // Item data has already been recieved
    if(message != RequestTypes.ITEMS) {
        port.postMessage();
    }
    
    // Item data has not been recieved
    try {
        const response = await fetch(SiteURLS.ITEM_DETAILS);
        assert(response.ok, "Couldn't fetch item data.")

        const result = await response.json();
        port.postMessage(result);
    } catch(error) {
        console.log(error);
    }
}

/**
 * Find the type of request asked for and respond back with that information
 * @param {runtime.Port} port // port to send from
 * @param {String} message // recieved message 
 */
function findRequest(port, message) {
    switch(message) {
        case RequestTypes.ITEMS:
            sendItemData(port, message);
        default:
            // Keep the service worker alive
            port.postMessage("");
    }
}

chrome.runtime.onConnect.addListener((port) => {
    port.onMessage.addListener((message) => {
        findRequest(port, message);
    });
});



