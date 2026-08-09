/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function (x) {
   stringX = x.toString();
   for (let i = 0; i < stringX.length; i++) {
      if (stringX.length % 2 === 0) {
         if (stringX[i] !== stringX[stringX.length - i - 1]) {
            return false;
         }
      } else {
         if (i !== Math.floor(stringX.length / 2)) {
            if (stringX[i] !== stringX[stringX.length - i - 1]) {
               return false;
            }
         }
      }

      return true;
   }
};
