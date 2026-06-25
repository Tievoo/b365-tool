type Message = {
    type: string;
}
type MessageFunction = (message: Message, sender: chrome.runtime.MessageSender, sendResponse: (response?: any) => void) => void;

function readActiveBets(message: Message, sender: chrome.runtime.MessageSender, sendResponse: (response?: any) => void) {
    const activeBets = document.querySelectorAll('.myb-OpenBetItem');
    const betsData: { betAmount?: string; betPossibleWin?: string; currentPossible?: string }[] = [];
    
    for (const bet of activeBets) {
        const betAmount = bet.querySelector('.myb-StakeDisplay_StakeWrapper')?.textContent?.trim() ;
        const betPossibleWin = bet.querySelector('.myb-OpenBetItemInnerView_BetInformationText')?.textContent?.trim();
        const currentPossible = bet.querySelector('.myb-CloseBetButtonBase_Return')?.textContent?.trim();

        console.log(`Bet Amount: ${betAmount}, Possible Win: ${betPossibleWin}, Current Possible: ${currentPossible}`);
        betsData.push({ betAmount, betPossibleWin, currentPossible });
    }
    
    sendResponse({
        success: true,
        bets: betsData
    });
}

const messageFunctionMap: Record<string, MessageFunction> = {
    "read-active-bets": readActiveBets
}

chrome.runtime.onMessage.addListener((message: Message, sender, sendResponse) => {
    const messageFunction = messageFunctionMap[message.type];
    if (messageFunction) {
        messageFunction(message, sender, sendResponse);
    } else {
        sendResponse({ success: false, error: "Unknown message type" });
    }
});