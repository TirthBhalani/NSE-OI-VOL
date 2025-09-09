function fetchData(symbol) {
  fetch(`https://www.nseindia.com/api/option-chain-indices?symbol=${symbol}`)
    .then(response => response.json())
    .then(data => {
      console.log(`API Response for ${symbol}:`, data);

      const optionChainData = {
        filtered: {
          CE: {
            totOI: data.filtered.CE.totOI,
            totVol: data.filtered.CE.totVol
          },
          PE: {
            totOI: data.filtered.PE.totOI,
            totVol: data.filtered.PE.totVol
          }
        }
      };

      chrome.runtime.sendMessage({ action: `updateData-${symbol}`, data: optionChainData });
    })
    .catch(error => console.error(`Error fetching data for ${symbol}:`, error));
}

// Fetch data for NIFTY and BANKNIFTY
setInterval(function () {
  fetchData("NIFTY");
  fetchData("BANKNIFTY");
}, 5000);
