const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/simular", (req, res) => {
    const { amount, rate, months, system } = req.body;

    let balance = amount;
    let table = [];
    let totalPaid = 0;
    let installment;

    if (system === "PRICE") {
        installment =
            amount * (rate / (1 - Math.pow(1 + rate, -months)));

        for (let i = 1; i <= months; i++) {
            const interest = balance * rate;
            const amortization = installment - interest;
            balance -= amortization;
            table.push({ i, installment, interest, amortization, balance });
            totalPaid += installment;
        }
    } else {
        const amortization = amount / months;

        for (let i = 1; i <= months; i++) {
            const interest = balance * rate;
            installment = amortization + interest;
            balance -= amortization;
            table.push({ i, installment, interest, amortization, balance });
            totalPaid += installment;
        }
    }

    res.json({
        system,
        installment,
        totalPaid,
        totalInterest: totalPaid - amount,
        table
    });
});
app.get("/api/simular", (req, res) => {
    res.send("API de Simulação de Financiamento");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () =>
    console.log(`🚀 API rodando em ${PORT}`)
);
