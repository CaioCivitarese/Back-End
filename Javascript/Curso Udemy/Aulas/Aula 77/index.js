// 705.484.450-52 / 070.987.720-03

function ValidaCPF(cpfEnviado) {
    Object.defineProperty(this, 'cpfLimpo', {
        enumerable: true,
        get: function () {
            if (typeof cpfEnviado !== 'string') return undefined;
            return cpfEnviado.replace(/\D+/g, '');
        }
    });
}

ValidaCPF.prototype.valida = function () {
    if (typeof this.cpfLimpo === 'undefined') return false;
    if (this.cpfLimpo.length !== 11) return false;
    if (this.isSequencia()) return false;

    const cpfParcial = this.cpfLimpo.slice(0, -2);
    const digito1 = this.criaDigito(cpfParcial);
    const digito2 = this.criaDigito(cpfParcial + digito1);

    const novoCpf = cpfParcial + digito1 + digito2;

    return novoCpf === this.cpfLimpo;
};

ValidaCPF.prototype.criaDigito = function (cpfParcial) {
    const cpfArray = Array.from(cpfParcial);
    let regressivo = cpfArray.length + 1;

    const total = cpfArray.reduce((ac, val) => {
        ac += regressivo * Number(val);
        regressivo--;
        return ac;
    }, 0);

    const digito = 11 - (total % 11);
    return digito > 9 ? '0' : String(digito);
};

ValidaCPF.prototype.isSequencia = function () {
    return this.cpfLimpo.charAt(0).repeat(this.cpfLimpo.length) === this.cpfLimpo;
};

// Testes
console.log(new ValidaCPF('705.484.450-52').valida()); // true
console.log(new ValidaCPF('070.987.720-03').valida()); // true
console.log(new ValidaCPF('705.484.450-53').valida()); // false (dígito errado)
console.log(new ValidaCPF('111.111.111-11').valida()); // false (sequência)
console.log(new ValidaCPF('123').valida());            // false (tamanho)
console.log(new ValidaCPF(12345678909).valida());      // false (não é string)