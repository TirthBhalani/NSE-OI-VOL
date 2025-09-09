// popup.js
function updateData(data) {
  const symbol = data.symbol;
  const ceData = document.getElementById(`${symbol}CeData`);
  const peData = document.getElementById(`${symbol}PeData`);

  if (ceData && peData) {
    // Set content and styles for NIFTY CE
   var a = symbol
    if(a == 'BANKNIFTY'){
      a = 'BANK';
    }
    ceData.innerHTML = `${a} CE: <span class="${data.filtered.CE.totOI > 0 ? 'ce-green' : 'ce-red'}">${data.filtered.CE.totOI}, Vol: ${data.filtered.CE.totVol}</span>`;
  
    // Set content and styles for NIFTY PE
    peData.innerHTML = `${a} PE: <span class="${data.filtered.PE.totOI > 0 ? 'pe-green' : 'pe-red'}">${data.filtered.PE.totOI}, Vol: ${data.filtered.PE.totVol}</span>`;
  } else {
    console.error("Error updating data: Invalid element IDs");
  }
}

chrome.runtime.onMessage.addListener(function (request, sender, sendResponse) {
  if (request.action === "updateData") {
    updateData(request.data);
  }
});
