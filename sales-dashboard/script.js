async function loadData() {
    const response = await fetch("data/sales_data.json");
    const data = await response.json();
    return data;
}

function fillYearFilter(data) {
    const years = [...new Set(data.map(x => x.year))];
    const dropdown = document.getElementById("yearFilter");
    years.forEach(year => {
        const option = document.createElement("option");
        option.value = year;
        option.textContent = year;
        dropdown.appendChild(option);
    });
}

function calculateKPIs(data) {
    let totalSales = data.reduce((sum, x) => sum + x.sales, 0);
    let totalProfit = data.reduce((sum, x) => sum + x.profit, 0);
    let growth = ((totalSales - 100000) / 100000) * 100;

    document.getElementById("totalSales").innerText = "₹" + totalSales.toLocaleString();
    document.getElementById("totalProfit").innerText = "₹" + totalProfit.toLocaleString();
    document.getElementById("growthRate").innerText = growth.toFixed(2) + "%";
}

function drawChart(data) {
    const ctx = document.getElementById('salesChart');

    new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(x => x.month),
            datasets: [{
                label: 'Monthly Sales',
                data: data.map(x => x.sales),
                borderWidth: 2
            }]
        }
    });
}

async function init() {
    const data = await loadData();

    fillYearFilter(data);

    calculateKPIs(data);

    drawChart(data.filter(x => x.year === 2023));
}

init();
