const betDataButton = document.getElementById("betDataButton") as HTMLButtonElement;

betDataButton.addEventListener("click", async () => {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) return;

    if (tab.url?.startsWith('chrome://') || tab.url?.startsWith('edge://')) {
        console.warn("Cannot extract data on internal browser pages.");
        return;
    }

    const sendMessage = () => {
        chrome.tabs.sendMessage(tab.id!, { type: "read-active-bets" }, {}, (response) => {
            console.log("Active Bets Data:", response);
        });
    };

    sendMessage();
});

async function injectAndMessage(tabId: number) {
    try {
        await chrome.scripting.executeScript({
            target: { tabId },
            files: ["dist/content.js"]
        });
        chrome.tabs.sendMessage(tabId, { type: "read-active-bets" }, {}, (response) => {

        });
    } catch (err) {
        console.error("Failed to inject content script programmatically:", err);
    }
}