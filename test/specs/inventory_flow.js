import { clickVisibleElement } from "./../../helpers/helper.js";

/**
 * 🧪 Test Suite: iOS App Launch & Inventory Flow
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Navigates to Inventory
 *  - Searches inventory items
 *  - Applies inventory filters
 *  - Adds inventory items to favourites
 *  - Opens inventory item details
 *  - Selects inventory items for comparison
 *  - Compares inventory items
 *  - Shares inventory items
 *  - Prints inventory items
 *  - Books a test drive
 *  - Clears all inventory items
 *
 * 🏷️ Tags: @Smoke @Regression
 */

describe("App Launch & Inventory Flow - iOS", () => {
    before(async () => {
        console.log("\n🚀 Starting iOS Test Suite...");
    });

    it("should navigate to inventory tab", async () => {
        await driver.pause(3000);

        await clickVisibleElement(
            "~Inventory, tab, 2 of 3",
            "Inventory Tab",
            5000
        );
    });

    it("should search for inventory items", async () => {
        await driver.pause(3000);

        const searchInput = await $("~inventory-search");

        await searchInput.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Search input not visible after 10000ms",
        });

        await searchInput.click();
        await searchInput.setValue("test");

        await driver.pause(2000);

        await searchInput.clearValue();
    });

    it("should apply filters for inventory items", async () => {
        await driver.pause(3000);

        // Model Filter
        await clickVisibleElement(
            "~inventory-filter-model",
            "Model Filter",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~filter-model-bolt",
            "Bolt Model",
            5000
        );

        await driver.pause(1000);

        // Price Filter
        await clickVisibleElement(
            "~inventory-filter-price",
            "Price Filter",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~filter-price-$25k-–-$35k",
            "Price",
            5000
        );

        await driver.pause(1000);

        // Body Style Filter
        await clickVisibleElement(
            "~inventory-filter-body-style",
            "Body Style Filter",
            5000
        );
        await driver.pause(1000);

        await clickVisibleElement(
            "~filter-bodyType-suv",
            "SUV Body Style",
            5000
        );
        await driver.pause(1000);

        // Sort
        await clickVisibleElement(
            "~inventory-sort",
            "Sort Filter",
            5000
        );

        await clickVisibleElement(
            "~filter-sort-price:-high-to-low",
            "Price: High to Low",
            5000
        );

        await driver.pause(1000);
    });

    it("should add inventory items to favourite", async () => {
        await driver.pause(2000);

        await clickVisibleElement(
            "~Save vehicle",
            "Add to Favourites",
            5000
        );

        await driver.pause(1000);
    });

    it("should open inventory item details", async () => {
        await driver.pause(3000);

        await clickVisibleElement(
            "~2027 Chevrolet Bolt",
            "Chevrolet Bolt",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );
    });

    it("should select inventory items", async () => {
        await driver.pause(5000);

        await clickVisibleElement(
            "~vehicle-card-compare-6a564c154f94050ebaf6a702",
            "Select Inventory Item",
            5000
        );

        await driver.pause(600);

        await clickVisibleElement(
            "~inventory-compare-view",
            "Compare Button",
            5000
        );

        await driver.pause(2000);
    });

    it("should compare inventory items", async () => {
        await clickVisibleElement(
            "~compare-toggle-diffs",
            "Toggle Differences",
            5000
        );

        await driver.pause(500);

        await clickVisibleElement(
            "~compare-tab-visuals",
            "Visuals Tab",
            5000
        );

        await driver.pause(500);

        await clickVisibleElement(
            "~compare-tab-differences",
            "Differences Tab",
            5000
        );

        await driver.pause(500);

        await clickVisibleElement(
            "~compare-tab-insights",
            "Insights Tab",
            5000
        );

        await driver.pause(500);

        // await clickVisibleElement(
        //     "~compare-tab-pricing",
        //     "Pricing Tab",
        //     5000
        // );

        await driver.pause(500);
    });

    it("should share inventory items", async () => {
        await clickVisibleElement(
            "~compare-footer-share",
            "Share Button",
            5000
        );

        await driver.pause(1000);

        /**
         * iOS Share Sheet
         *
         * Android:
         * com.android.intentresolver:id/copy
         *
         * iOS:
         * Usually exposed as "Copy"
         *
         * Verify the exact accessibility label in Appium Inspector.
         */
        // await clickVisibleElement(
        //     "~Copy",
        //     "Copy Button",
        //     5000
        // );

        await clickVisibleElement(
            '~header.closeButton',
            "Close Button",
            5000
        );

        await driver.pause(3000);

        await clickVisibleElement(
            "~compare-tab-specs",
            "Specs Tab",
            5000
        );
    });

    it("should print inventory items", async () => {
        await clickVisibleElement(
            "~compare-footer-print",
            "PDF Button",
            5000
        );

        await driver.pause(1000);

        /**
         * Android:
         * android:id/button1
         *
         * iOS equivalent depends on the application's
         * confirmation dialog.
         *
         * Common accessibility labels:
         * "Open"
         * "Continue"
         * "Done"
         *
         * Verify the actual label in Appium Inspector.
         */
        await clickVisibleElement(
            "~Open PDF",
            "Open PDF Button",
            5000
        );

        await driver.pause(500);
    });

    it("should book test drive", async () => {
        await clickVisibleElement(
            "~compare-footer-book",
            "Book Test Drive Button",
            5000
        );

        await driver.pause(500);

        /**
         * iOS confirmation dialog.
         *
         * Replace "Confirm" with the actual accessibility
         * identifier/label exposed by your iOS application.
         */
        await clickVisibleElement(
            "~Great",
            "Confirm Button",
            5000
        );

        await driver.pause(3000);
    });

    it("should clear all inventory items", async () => {
        await clickVisibleElement(
            "~compare-clear-all",
            "Clear All Button",
            5000
        );

        await driver.pause(1000);
    });

    after(async () => {
        console.log(
            "🧹 Completed iOS Inventory Flow Test Suite.\n"
        );

        await driver.pause(500);
    });
});