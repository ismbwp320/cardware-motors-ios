import { clickVisibleElement } from "./../../helpers/helper.js";

/**
 * 🧪 Test Suite: iOS App Launch & Logout
 * ------------------------------------------------
 * ✅ Purpose:
 * Verifies that the iOS app:
 *  - Launches successfully
 *  - Navigates to the Home tab
 *  - Signs out the user
 *  - Confirms the logout action
 *
 * 🏷️ Tags: @Smoke @Regression
 */

describe("App Launch & Logout", () => {
    before(async () => {
        console.log("\n🚀 Starting iOS Logout Test Suite...");
    });

    it("should logout user", async () => {
        await driver.pause(4000);

        // Navigate to Home
        await clickVisibleElement(
            "~Home, tab, 1 of 3",
            "Home Tab",
            5000
        );

        await driver.pause(1000);

        // Click Sign Out
        await clickVisibleElement(
            "~home-signout",
            "Sign Out Button",
            5000
        );

        await driver.pause(800);

        // Confirm Sign Out
        //
        // Android:
        // android:id/button1
        //
        // iOS:
        // Verify the actual accessibility ID/label
        // in Appium Inspector. "Confirm" is commonly used.
        await clickVisibleElement(
            "~Sign out",
            "Confirm Button",
            5000
        );

        await driver.pause(6000);
    });

    after(async () => {
        console.log(
            "🧹 Completed iOS Logout Flow Test Suite.\n"
        );

        await driver.pause(500);
    });
});