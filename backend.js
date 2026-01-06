

document.getElementById(`searchButton`).addEventListener('click', function(){

    let crypto = document.getElementById('searchCrypto').value;

    fetch(`https://api.alternative.me/v2/ticker/${crypto}/`)
        .then(res => res.json())
        .then(data => {

            const coin = Object.values(data.data)[0];

            let html =
            `
            <tr>
                <td>${coin.name}</td>
                <td>$${coin.quotes.USD.price}</td>
                <td>${(coin.quotes.USD.percent_change_1h).toFixed(4)}%</td>
                <td>${(coin.quotes.USD.percent_change_24h).toFixed(4)}%</td>
                <td>${(coin.quotes.USD.percent_change_7d).toFixed(4)}%</td>
                <td>$${coin.quotes.USD.market_cap}</td>
                <td>$${coin.quotes.USD.volume_24h}</td>
                <td>${coin.circulating_supply} ${coin.symbol}</td>
            </tr>
            `;

            document.getElementById('cryptoCharts').innerHTML += html;
        });

    document.getElementById('searchCrypto').value = "";

});