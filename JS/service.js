const ITEM_DETAILS_URL = "https://api.rolimons.com/items/v2/itemdetails"

async function sendItemData(port, message) {
    // Item data has already been recieved
    if(message != "Recieved") {
        port.postMessage("");
    }
    
    // Item data has not been recieved
    try {
        const response = await fetch(ITEM_DETAILS_URL);
        assert(response.ok, "Couldn't fetch item data.")

        const result = await response.json();
        port.postMessage(result);
    } catch(error) {
        console.log(error);
    }
}

chrome.runtime.onConnect.addListener((port) => {
    port.onMessage.addListener((message) => {
        sendItemData(port, message);
    });
});



