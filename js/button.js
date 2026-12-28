// Traffic chart buttons: swap the line chart between time ranges

// Sample data for each view
const trafficData = {
    hourly: {
        labels: ['9am', '10am', '11am', '12pm', '1pm', '2pm', '3pm', '4pm'],
        data: [40, 65, 90, 125, 110, 85, 95, 70]
    },
    daily: {
        labels: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
        data: [150, 220, 260, 310, 280, 240, 170]
    },
    weekly: {
        labels: ['16-22', '23-29', '30-5', '6-12', '13-19'],
        data: [750, 1250, 1000, 1500, 2000]
    },
    monthly: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        data: [4200, 4800, 5100, 4700, 5900, 6500]
    }
};

const chartButtons = document.querySelectorAll('#chartOptions button');

function showTraffic(range) {
    line.data.labels = trafficData[range].labels;
    line.data.datasets[0].data = trafficData[range].data;
    line.update();

    chartButtons.forEach((button) => {
        const selected = button.id === range;
        button.classList.toggle('select', selected);
        button.setAttribute('aria-pressed', selected);
    });
}

chartButtons.forEach((button) => {
    button.addEventListener('click', () => showTraffic(button.id));
});
