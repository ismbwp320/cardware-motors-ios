import { driver } from "@wdio/globals";
import { clickVisibleElement } from "./../../helpers/helper.js";

/**
 * 🧪 Test Suite: iOS App Launch & Home Flow
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Handles splash/loading screens properly
 *  - Opens the menu
 *  - Verifies Quick Actions
 *  - Verifies Featured Inventory
 *  - Navigates to Featured Inventory
 *
 * 🏷️ Tags: @Smoke @Regression
 */

describe("App Launch & Home Flow - iOS", () => {
    before(async () => {
        console.log("\n🚀 Starting iOS Test Suite...");
    });

    it("should open the menu", async () => {
        await driver.pause(4000);

        const greetings = await $("~home-hero-greeting");

        await greetings.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Greetings not visible after 10000ms",
        });

        await clickVisibleElement(
            "~home-menu",
            "Menu Icon",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~drawer-ai-search",
            "AI Search",
            5000
        );

        await driver.pause(4000);

        await clickVisibleElement(
            '~Home, tab, 1 of 3',
            // '~Home',
            "Home Tab",
            5000
        );
        await driver.pause(2000);

        await clickVisibleElement(
            "~home-menu",
            "Menu Icon",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~drawer-inventory",
            "Inventory Tab",
            5000
        );
        await driver.pause(2000);

        await clickVisibleElement(
            '~Home, tab, 1 of 3',
            // '~Home',
            "Home Tab",
            5000
        );

        await clickVisibleElement(
            "~home-menu",
            "Menu Icon",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~drawer-recalls",
            "Recalls Tab",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );
        
        await driver.pause(2000);

        await clickVisibleElement(
            "~home-menu",
            "Menu Icon",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~drawer-notifications",
            "Notifications",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );
    });

    it("should verify quick actions", async () => {
        await driver.pause(5000);

        const title = await $("~quick-actions-title");

        await title.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Quick Actions not visible after 10000ms",
        });

        // Notifications
        await clickVisibleElement(
            "~home-action-title-notifications",
            "Notifications Action",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~notification-ntf_001",
            "First Notification",
            5000
        );

        await driver.pause(3000);

        await clickVisibleElement(
            "~Notifications",
            // "~Navigate up",
            "Back Button",
            5000
        );

        await driver.pause(3000);

        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );

        await driver.pause(2000);

        // Curate / Search
        await clickVisibleElement(
            "~home-action-title-curate",
            "Search Action",
            5000
        );

        await driver.pause(1000);

        await clickVisibleElement(
            "~Home, tab, 1 of 3",
            "Home Tab",
            5000
        );

        await driver.pause(1000);

        // Recalls
        await clickVisibleElement(
            "~home-action-title-recalls",
            "Recalls Action",
            5000
        );

        await driver.pause(1000);

        const vinInput = await $("~recall-vin-input");

        await vinInput.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "VIN input not visible after 10000ms",
        });

        await vinInput.setValue("5GAEVBKW6MJ206087");

        await driver.pause(1000);

        await clickVisibleElement(
            "~recall-submit",
            "Submit Button",
            5000
        );

        await driver.pause(5000);

        // iOS equivalent of Android UiScrollable().scrollIntoView()
        const freefixTag = await scrollToElement(
            "~Free fix",
            "Free fix"
        );

        await freefixTag.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Free fix tag not visible after 10000ms",
        });

        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );

        await driver.pause(1000);

        // Reports / Performance
        await clickVisibleElement(
            "~home-action-title-reports",
            "Performance Action",
            5000
        );

        await driver.pause(1000);

        // const rainmakerCard = await scrollToElement(
        //     "~Rainmaker",
        //     "Rainmaker Card"
        // );
        const achievementsTitle = await scrollToElement(
            "~Achievements",
            "Achievements Title"
        );

        await driver.pause(1000);

        await achievementsTitle.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Achievements Title not visible after 10000ms",
        });

        await driver.pause(4000);

        // My Dealership
        const dealershipTab = await scrollToElement(
            "~My Dealership",
            "My Dealership Tab",
            "down"
        );

        await dealershipTab.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Dealership Tab not visible after 10000ms",
        });

        await driver.pause(3000);
        await dealershipTab.click();

        await driver.pause(1000);

        // Aging Inventory
        const agingInventoryGraph = await scrollToElement(
            "~Aging Inventory Burn-Down",
            "Aging Inventory Burn-Down"
        );

        await driver.pause(3000);

        await agingInventoryGraph.waitForDisplayed({
            timeout: 10000,
            timeoutMsg:
                "Aging Inventory Graph not visible after 10000ms",
        });

        await driver.pause(1000);
        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );

        await driver.pause(3000);
    });

    it("should see all featured", async () => {

        const seeAllButton = await scrollToElement(
            "~featured-inventory-see-all",
            "See All Button"
        );

        await seeAllButton.click();

        await driver.pause(2000);

        await clickVisibleElement(
            "~Home, tab, 1 of 3",
            "Home Tab",
            5000
        );

        await driver.pause(2000);
    });

    it("should navigate to featured inventory", async () => {
        await driver.pause(3000);


        const inventoryItem = await scrollToElement(
            '~vehicle-card-6a562dba4f94050ebaf6a67b',
            "Featured Inventory Item"
        );


        await inventoryItem.waitForDisplayed({
            timeout: 10000,
            timeoutMsg:
                "Featured Inventory Item not visible after 10000ms",
        });

        await inventoryItem.click();

        await driver.pause(2000);

        // Share button
        // const vehicleShareBtn = await $("~vehicle-share");

        const vehicleShareBtn = await scrollToElement(
            '~vehicle-share',
            'Vehicle Share Button'
        );

        await vehicleShareBtn.waitForDisplayed({
            timeout: 10000,
            timeoutMsg: "Vehicle Share button not visible",
        });

        await vehicleShareBtn.click();

        await driver.pause(1000);

        // iOS Share Sheet
        // Replace this locator with the actual accessibility ID
        // exposed by your iOS share sheet.
        const copyLink = await $('-ios predicate string:name == "activityImageView"');
        // const copyLink = await $('~Copy');

        // await copyLink.waitForDisplayed({
        //     timeout: 10000,
        //     timeoutMsg: "Copy option not visible in iOS share sheet",
        // });

        // await copyLink.click();

        await clickVisibleElement(
            '~header.closeButton',
            "Close Button",
            5000
        );

        await driver.pause(2000);

        // Details tab
        const detailsTab = await scrollToElement(
            '~tab-details',
            'Details Tab',
            'down'
        );

        await detailsTab.click();

        await driver.pause(800);

        await vehicleShareBtn.click();

        await driver.pause(1000);

        // await clickVisibleElement(
        //     '-ios predicate string:name == "activityImageView"',
        //     "Copy Link",
        //     5000
        // );

        await clickVisibleElement(
            '~header.closeButton',
            "Close Button",
            5000
        );

        await driver.pause(1000);

        // Ask AI tab

        const askTab = await scrollToElement(
            '~tab-ask',
            'Ask AI Tab',
            'down'
        );

        


        await clickVisibleElement(
            askTab,
            "Ask AI Tab",
            5000
        );

        await driver.pause(500);

        await vehicleShareBtn.click();

        await driver.pause(500);

        // await clickVisibleElement(
        //     '-ios predicate string:name == "activityImageView"',
        //     "Copy Link",
        //     5000
        // );

        await clickVisibleElement(
            '~header.closeButton',
            "Close Button",
            5000
        );

        await driver.pause(500);

        await clickVisibleElement(
            "~Tabs",
            "Back Button",
            5000
        );

        await driver.pause(1000);
    });

    after(async () => {
        console.log(
            "🧹 Completed iOS Home Flow Test Suite.\n"
        );

        await driver.pause(500);
    });
});


/**
 * iOS replacement for Android UiScrollable().scrollIntoView()
 */
async function scrollToElement(
    selector,
    description,
    direction = "up",
    maxScrolls = 12,
) {
    const element = await $(selector);

    for (let i = 0; i < maxScrolls; i++) {
        if (await element.isDisplayed().catch(() => false)) {
            console.log(`✅ ${description} found`);
            return element;
        }

        console.log(
            `📜 Scrolling ${direction} to ${description} - attempt ${i + 1}`
        );

        await driver.execute("mobile: swipe", {
            direction,
        });

        await driver.pause(500);
    }

    throw new Error(
        `${description} not visible after ${maxScrolls} scroll attempts`
    );
}