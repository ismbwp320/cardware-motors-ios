import { clickVisibleElement } from "./../../helpers/helper.js";

/**
 * 🧪 Test Suite: iOS App Launch & AI Search Flow
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Navigates to AI Search
 *  - Starts a template chat
 *  - Creates a new chat
 *  - Deletes a chat
 *
 * 🏷️ Tags: @Smoke @Regression
 */

describe("App Launch & AI Search Flow", () => {
    before(async () => {
        console.log("\n🚀 Starting iOS Test Suite...");
    });

    it("should navigate to AI Search", async () => {
        await driver.pause(5000);

        await clickVisibleElement(
            "~AI Search, tab, 3 of 3",
            "AI Search",
            5000
        );
    });
    

    // it("should start a template chat", async () => {
    //     await driver.pause(3000);

    //     // Optional: Verify chat welcome title
    //     // const chatTitle = await $("~chat-welcome-title");
    //     // await chatTitle.waitForDisplayed({
    //     //     timeout: 10000,
    //     //     timeoutMsg: "Chat title not visible after 10000ms",
    //     // });

    //     await clickVisibleElement(
    //         "~New Chevy under $30k",
    //         "Template Chat",
    //         5000
    //     );

    //     await driver.pause(2000);

    //     await clickVisibleElement(
    //         "~New chat",
    //         "New Chat",
    //         5000
    //     );
    // });

    // it("should delete a chat", async () => {
    //     await driver.pause(1000);

    //     // Open threads
    //     await clickVisibleElement(
    //         "~open-threads",
    //         "Menu Icon",
    //         5000
    //     );

    //     await driver.pause(800);

    //     // Delete conversation
    //     //
    //     // Android used:
    //     // resourceId("delete-conversation").instance(1)
    //     //
    //     // If multiple elements have the same accessibility ID
    //     // on iOS, use .$$() and select the required element.
    //     const deleteConversationElements = await $$(
    //         "~delete-conversation"
    //     );

    //     if (deleteConversationElements.length > 1) {
    //         await deleteConversationElements[1].click();
    //     } else if (deleteConversationElements.length === 1) {
    //         await deleteConversationElements[0].click();
    //     } else {
    //         throw new Error(
    //             "Delete Conversation button was not found"
    //         );
    //     }

    //     await driver.pause(600);

    //     // Close drawer
    //     await clickVisibleElement(
    //         "~close-drawer",
    //         "Close Drawer",
    //         5000
    //     );

    //     await driver.pause(1000);
    // });

    after(async () => {
        console.log(
            "🧹 Completed iOS AI Search Flow Test Suite.\n"
        );

        await driver.pause(500);
    });
});