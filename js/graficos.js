const receita = document.getElementById("graficoReceita");

new Chart(receita, {
    type: "bar",
    data: {
        labels: ["Jan", "Fev", "Mar", "Abr", "Mai"],
        datasets: [{
            label: "Receita Líquida",
            data: [10000, 15351, 21560, 14035, 10654],
            backgroundColor: "#00245D"
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});

const distribuicao = document.getElementById("graficoDistribuicao");

new Chart(distribuicao, {
    type: "doughnut",
    data: {
        labels: [
            "Contas",
            "Investimentos",
            "Cartão Crédito",
            "Saldo Conta"
        ],
        datasets: [{
            data: [26, 45, 18, 11],
            backgroundColor: [
                "#0F766E",
                "#F97316",
                "#15803D",
                "#38BDF8"
            ]
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false
    }
});