   /**
    * @param {string[]} strs
    * @return {string}
    */
   var longestCommonPrefix = function (strs) {
      let samePrefix = [];
      if (strs.length < 1) {
         return '';
      }

      for (let i = 0; i < strs.length; i++) {
         let shorterWord = strs[i].length;
         if (i === strs.length - 1) {
            break;
         } else {
            if (strs[i].length >= strs[i + 1].length) {
               shorterWord = strs[i + 1].length;
            }
         }

         for (let j = 0; j < shorterWord; j++) {
            if (strs[i][j] === strs[i + 1][j]) {
               samePrefix.push(strs[i][j]);
            }
         }

      }

      if (samePrefix.length === 0) {
         return '';
      }
      return samePrefix.join('');
   };