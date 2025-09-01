function convertBase(value, base) {
    let result = 0n; // use BigInt for very large roots
    const chars = "0123456789abcdefghijklmnopqrstuvwxyz";

    for (let i = 0; i < value.length; i++) {
        const digit = BigInt(chars.indexOf(value[i].toLowerCase()));
        result = result * BigInt(base) + digit;
    }
    return result;
}

function polynomialFromRoots(roots) {
    let coeff = [1n]; // start with polynomial = 1

    for (const r of roots) {
        const newCoeff = new Array(coeff.length + 1).fill(0n);
        for (let i = 0; i < coeff.length; i++) {
            newCoeff[i] += coeff[i] * (-r);
            newCoeff[i + 1] += coeff[i];
        }
        coeff = newCoeff;
    }
    return coeff;
}

function processInput(data) {
    const n = data.keys.n;
    const k = data.keys.k;

    const roots = [];

    for (let i = 1; i <= n; i++) {
        if (data[i.toString()]) {
            const base = parseInt(data[i.toString()].base);
            const val = data[i.toString()].value;
            const decimal = convertBase(val, base);
            roots.push(decimal);
        }
    }

    const selected = roots.slice(0, k); // take first k roots
    return polynomialFromRoots(selected);
}

// ----------------- TEST CASES -----------------

const test1 = {
    "keys": { "n": 4, "k": 3 },
    "1": { "base": "10", "value": "4" },
    "2": { "base": "2", "value": "111" },
    "3": { "base": "10", "value": "12" },
    "6": { "base": "4", "value": "213" }
};

const test2 = {
    "keys": { "n": 10, "k": 7 },
    "1": { "base": "6", "value": "13444211440455345511" },
    "2": { "base": "15", "value": "aed7015a346d635" },
    "3": { "base": "15", "value": "6aeeb69631c227c" },
    "4": { "base": "16", "value": "e1b5e05623d881f" },
    "5": { "base": "8", "value": "316034514573652620673" },
    "6": { "base": "3", "value": "2122212201122002221120200210011020220200" },
    "7": { "base": "3", "value": "20120221122211000100210021102001201112121" },
    "8": { "base": "6", "value": "20220554335330240002224253" },
    "9": { "base": "12", "value": "45153788322a1255483" },
    "10": { "base": "7", "value": "1101613130313526312514143" }
};

console.log("Test 1 Coefficients:");
console.log(processInput(test1).map(String)); // convert BigInt to string

console.log("\nTest 2 Coefficients:");
console.log(processInput(test2).map(String));
