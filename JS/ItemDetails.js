/**
 * A singleton meant to contain all of the data on limiteds that Rolimons provides.
 * 
 * @var itemsData The data for limiteds
 * @var timestamp How long ago the instance was created
 */
class ItemDetails {
    static #isInternalConstructing = false;
    static #instance = null;
    static #TIME_TO_RESET = 60; // How long until a timestamp is outdated in minutes.
    items;
    itemCount;
    timestamp;

    constructor(items, itemCount) {
        assert(!ItemDetails.#isInternalConstructing, "ItemDetails is not constructable. Use ItemDetails.getInstance()");
        ItemDetails.#isInternalConstructing = false;

        this.items = items;
        this.itemCount = itemCount;
        timestamp = new Date().getMinutes;
    }

    /**
     * Get the ItemDetails singleton
     * 
     * @param {runtime.Port} port 
     * @returns 
     */
     static async getInstance(port) {
        ItemDetails.#isInternalConstructing = true;

        // Check if instance has been created or if instance is outdated
        if(ItemDetails.#instance != null || new Date().getMinutes - timestamp <= ItemsDetails.#TIME_TO_RESET) {
            return ItemDetails.#instance;
        }

        let details = await port.sendMessage(RequestTypes.ITEMS);
        assert(details, "failed to retrieve item details.");
        assert(details["item_count"] && details["items"], "malformed data. Schema may have been changed.");

        const instance = new ItemDetails(details["item_count"], details["items"]);
        return instance;
    }

    /**
     * Get the item by its ID.
     * 
     * @param {number} itemID the ID of the item requested.
     * @returns all the data Rolimon gives on the item.
     */
    getItemByID(itemID) {
        return ItemDetails.#instance.items[itemID];
    }

    /**
     * Get the item by its name.
     * 
     * @param {String} name the name of the item requested.
     * @returns all the data Rolimon gives on the item.
     */
    getItemByName(name) {
        return searchSimpleMap(ItemDetails.#instance.items, 0, name);
    }

    /**
     * Get the item by its acronym.
     * 
     * @param {String} acronym the acronym of the item requested.
     * @returns all the data Rolimon gives on the item.
     */
    getNameByAcronym(acronym) {
        return searchSimpleMap(ItemDetails.#instance.items, 1, acronym);
    }
}