const creditCardIssuers = {
	visa: /^(4[0-9]{12}(?:[0-9]{3})?)$/,
	mastercard: /^(5[1-5][0-9]{14}|2[2-7][0-9]{14})$/,
	amex: /^3[47][0-9]{13}$/,
	discover: /^6(?:011|5[0-9]{2})[0-9]{12}$/,
	diners: /^3(?:0[0-5]|[68][0-9])[0-9]{11}$/,
	jcb: /^(?:2131|1800|35\d{3})\d{11}$/,
	unionpay: /^(62[0-9]{14,17})$/,
	maestro: /^(5[06789]|6)[0-9]{0,}$/,
	elo: /^((4011(78|79))|(4312(74|75))|(438935)|(451416)|(457393)|(4576(31|32))|(504175)|(5067(0[0-9]|1[0-9]|20))|(5090(0[0-9]|1[0-9]|20))|(627780)|(636297)|(636368))[0-9]{10,12}$/,
	hipercard: /^(606282|3841)[0-9]{5,}$/,
};

function getCardIssuer(cardNumber) {
	for (const [issuer, pattern] of Object.entries(creditCardIssuers)) {
		if (pattern.test(cardNumber)) {
			return issuer;
		}
	}
	return null;
}

function LuhnAlgorithm(cardNumber) {
    let sum = 0;
    let shouldDouble = false;
    for (let i = cardNumber.length - 1; i >= 0; i--) {
        let digit = parseInt(cardNumber[i], 10);
        if (shouldDouble) {
            digit *= 2;
            if (digit > 9) digit -= 9;
        }
        sum += digit;
        shouldDouble = !shouldDouble;
    }
    return sum % 10 === 0;
}

function validateCreditCard(cardNumber) {
	const sanitizedNumber = cardNumber.replace(/\D/g, "");
	const issuer = getCardIssuer(sanitizedNumber);
	const isValid = LuhnAlgorithm(sanitizedNumber);
	return {
		issuer: issuer,
		isValid: isValid,
	};
}
