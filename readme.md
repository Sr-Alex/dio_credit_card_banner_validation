# Validador de Cartão de Crédito

Um módulo JavaScript para validar números de cartão de crédito e identificar a bandeira do cartão utilizando o algoritmo de Luhn.

## 📋 Descrição

Este projeto implementa validação de cartões de crédito verificando:
- **Autenticidade** do número através do Algoritmo de Luhn
- **Identificação da bandeira** do cartão (Visa, Mastercard, American Express, etc.)

## 🚀 Funcionalidades

- ✅ Valida cartões de crédito usando o Algoritmo de Luhn
- ✅ Identifica 10 bandeiras diferentes de cartão
- ✅ Remove caracteres especiais automaticamente
- ✅ Retorna informações estruturadas sobre a validade e bandeira

## 🏦 Bandeiras Suportadas

| Bandeira | Identificação |
|----------|--------------|
| Visa | Começa com 4, 13-16 dígitos |
| Mastercard | Começa com 51-55 ou 22-27, 16 dígitos |
| American Express (Amex) | Começa com 34 ou 37, 15 dígitos |
| Discover | Começa com 6011 ou 65, 16 dígitos |
| Diners Club | Começa com 30-35, 36 ou 38, 14 dígitos |
| JCB | Começa com 2131, 1800 ou 35, 15-19 dígitos |
| UnionPay | Começa com 62, 16-19 dígitos |
| Maestro | Começa com 50-69, 12-19 dígitos |
| Elo | Padrões específicos brasileiros, 16 dígitos |
| Hipercard | Começa com 606282 ou 3841, 14+ dígitos |

## 📦 Estrutura do Código

### 1. `creditCardIssuers` (Objeto)

Objeto contendo expressões regulares para identificar cada bandeira de cartão.

```javascript
const creditCardIssuers = {
	visa: /^(4[0-9]{12}(?:[0-9]{3})?)$/,
	mastercard: /^(5[1-5][0-9]{14}|2[2-7][0-9]{14})$/,
	// ... outras bandeiras
};
```

### 2. `getCardIssuer(cardNumber)` - Função

Identifica a bandeira do cartão baseado no número.

**Parâmetros:**
- `cardNumber` (string): Número do cartão de crédito

**Retorno:**
- (string): Nome da bandeira (ex: "visa", "mastercard", "amex")
- (null): Quando a bandeira não é identificada

**Exemplo:**
```javascript
getCardIssuer("4532015112830366"); // Retorna: "visa"
getCardIssuer("5425233010103442"); // Retorna: "mastercard"
```

### 3. `LuhnAlgorithm(cardNumber)` - Função

Implementa o Algoritmo de Luhn para validar números de cartão.

**Parâmetros:**
- `cardNumber` (string): Número do cartão (apenas dígitos)

**Retorno:**
- (boolean): `true` se o número passar na validação, `false` caso contrário

**Funcionamento:**
1. Processa os dígitos de trás para frente
2. A cada segundo dígito (da direita para esquerda), dobra o valor
3. Se o dobro for maior que 9, subtrai 9
4. Soma todos os dígitos processados
5. Valida se a soma é divisível por 10

**Exemplo:**
```javascript
LuhnAlgorithm("4532015112830366"); // Retorna: true (válido)
LuhnAlgorithm("4532015112830367"); // Retorna: false (inválido)
```

### 4. `validateCreditCard(cardNumber)` - Função Principal

Função principal que valida um cartão de crédito e retorna sua validade e bandeira.

**Parâmetros:**
- `cardNumber` (string): Número do cartão (pode incluir espaços, hífens ou outros caracteres)

**Retorno:**
- (object): Objeto com as propriedades:
  - `issuer` (string|null): Nome da bandeira ou null se não identificada
  - `isValid` (boolean): true se o número passa na validação de Luhn

**Exemplo de Uso:**

```javascript
// Visa válido
validateCreditCard("4532 0151 1283 0366");
// Retorna: { issuer: "visa", isValid: true }

// Mastercard válido
validateCreditCard("5425-2330-1010-3442");
// Retorna: { issuer: "mastercard", isValid: true }

// American Express válido
validateCreditCard("378282246310005");
// Retorna: { issuer: "amex", isValid: true }

// Número inválido
validateCreditCard("4532015112830367");
// Retorna: { issuer: "visa", isValid: false }

// Bandeira desconhecida
validateCreditCard("1234567890123456");
// Retorna: { issuer: null, isValid: false }
```

## 🔧 Como Usar

### Importar o módulo

```javascript
const { validateCreditCard } = require('./index.js');
```

### Validar um cartão

```javascript
const resultado = validateCreditCard("4532015112830366");

if (resultado.isValid) {
    console.log(`Cartão ${resultado.issuer} é válido!`);
} else {
    console.log("Cartão inválido!");
}
```

## 🧮 Algoritmo de Luhn - Passo a Passo

O Algoritmo de Luhn é utilizado pela indústria de cartões de crédito para validar números. Aqui está um exemplo prático:

**Número: 4532015112830366**

1. Começar da direita para esquerda:
   - 6, 6, 3, 0, 8, 2, 1, 1, 1, 2, 1, 0, 5, 3, 2, 4

2. Dobrar cada segundo dígito (posições pares da direita):
   - 6, **12**, 3, **0**, 8, **4**, 1, **2**, 1, **4**, 5, **0**, 2, **6**, 2, **8**

3. Se o resultado for maior que 9, subtrair 9:
   - 6, **3**, 3, **0**, 8, **4**, 1, **2**, 1, **4**, 5, **0**, 2, **6**, 2, **8**

4. Somar todos os dígitos:
   - 6+3+3+0+8+4+1+2+1+4+5+0+2+6+2+8 = 55

5. Verificar se é divisível por 10:
   - 55 % 10 = 5 (Não é divisível, **inválido**)

## 📝 Exemplos de Cartões Válidos (Teste)

> ⚠️ **AVISO**: Estes são números de teste. Nunca use cartões reais para teste.

- **Visa**: 4532015112830366
- **Mastercard**: 5425233010103442
- **American Express**: 378282246310005
- **Discover**: 6011111111111117

## 🛡️ Segurança

- Este módulo **não armazena** informações de cartão
- Valida apenas o formato e checksum
- Não se conecta a nenhum servidor
- Use apenas para fins de validação básica

## 📄 Licença

Este projeto é fornecido como está para fins educacionais.

## 🤝 Contribuições

Para contribuir, faça um fork e envie um pull request com suas melhorias.

---

**Criado para fins educacionais - Validação de Cartão de Crédito**
