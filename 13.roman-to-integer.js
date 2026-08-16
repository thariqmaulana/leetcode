
/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (s) {
   /**
    * M = 1000 * D = 500 * C = 100
    * L = 50 * X = 10 * V = 5
    * I = 1
    */
   let value = 0;
   const sValuePerWordFromSecondSymbol = [];
   const symbolValue = {
      M: 1000,
      D: 500,
      C: 100,
      L: 50,
      X: 10,
      V: 5,
      I: 1,
   }


   for (let i = 0; i < s.length; i++) {
      if (i === 0) {
         switch (s[0]) {
            case 'M':
               value += symbolValue.M;
               break;
            case 'D':
               value += symbolValue.D;
               break;
            case 'C':
               value += symbolValue.C;
               break;
            case 'L':
               value += symbolValue.L;
               break;
            case 'X':
               value += symbolValue.X;
               break;
            case 'V':
               value += symbolValue.V;
               break;
            case 'I':
               value += symbolValue.I;
               break;
            default:
               break;
         }
      } else {
         sValuePerWordFromSecondSymbol.push(symbolValue[s[i]])
      }
   }

   for (let i = 0; i < sValuePerWordFromSecondSymbol.length; i++) {
      if (sValuePerWordFromSecondSymbol[i] > sValuePerWordFromSecondSymbol[i + 1] ||
         sValuePerWordFromSecondSymbol[i] === sValuePerWordFromSecondSymbol[i + 1] ||
         i === sValuePerWordFromSecondSymbol.length - 1
      ) {
         value += sValuePerWordFromSecondSymbol[i];
      } else {
         value -= sValuePerWordFromSecondSymbol[i];
      }

   }
   return value;
};
