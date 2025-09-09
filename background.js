function fetchData(symbol, callback) {
  const apiUrl = `https://www.nseindia.com/api/option-chain-indices?symbol=${symbol}`;

  fetch(apiUrl)
    .then(response => response.json())
    .then(data => {
      console.log(`API Response for ${symbol}:`, data);

      const optionChainData = {
        symbol: symbol,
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

      callback(optionChainData);
    })
    .catch(error => console.error(`Error fetching data for ${symbol}:`, error));
}

function fetchAllData() {
  fetchData("NIFTY", function (data) {
    chrome.runtime.sendMessage({ action: "updateData", data: data });
  });

  fetchData("BANKNIFTY", function (data) {
    chrome.runtime.sendMessage({ action: "updateData", data: data });
  });
}

// Fetch all data every 5 seconds
setInterval(fetchAllData, 10000);
