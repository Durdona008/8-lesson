//1-masala
// function isPalindrome(word) {
//   const reversed = word.split('').reverse().join('');
//   return word === reversed;
// }

// console.log(isPalindrome("level")); 
// console.log(isPalindrome("apple")); 

// 2-msala
// function toBinary(num) {
//   return num.toString(2);
// }

// console.log(toBinary(10));

// 3-masala
// function swapElements(arr, a , b ) {
//   let temp = arr[a];
//   arr[a] = arr[b];
//   arr[b] = temp;
//   retur
// }

// console.log(swapElements([1, 22, 13, 4], 1, 2));

// 4-masala
// function letterFrequency(str) {
//   let freq = {};

//   for (let char of str) {
//     freq[char] = (freq[char] || 0) + 1;
//   }

//   return freq;
// }

// console.log(letterFrequency("javascript"));

// 5-masala
// function isAnagram(a, b) {
//   return a.split('').sort().join('') ===
//          b.split('').sort().join('');
// }

// console.log(isAnagram("listen", "silent"));  
// console.log(isAnagram("hello", "world"));   

//7-masala
// function maxSubArraySum(nums) {
//   let maxSum = nums[0];
//   let current = nums[0];

//   for (let i = 1; i < nums.length; i++) {
//     current = Math.max(nums[i], current + nums[i]);
//     maxSum = Math.max(maxSum, current);
//   }

//   return maxSum;
// }

// console.log(maxSubArraySum([-2,1,-3,4,-1,2,1,-5,4])); 

// 8-masala
// function findTwoSum(arr, target) {
//   let set = new Set();

//   for (let num of arr) {
//     let need = target - num;
//     if (set.has(need)) {
//       return [need, num];
//     }
//     set.add(num);
//   }
// }

// console.log(findTwoSum([2, 7, 11, 15], 9));

// 9-masala
// function longestConsecutive(nums) {
//   let set = new Set(nums);
//   let longest = 0;

//   for (let num of set) {
//     if (!set.has(num - 1)) {
//       let current = num;
//       let length = 1;

//       while (set.has(current + 1)) {
//         current++;
//         length++;
//       }
//       longest = Math.max(longest, length);
//     }
//   }

//   return longest;
// }

// console.log(longestConsecutive([1, 4, 200, 2, 3])); 

// 10-masala
// function sumPositivesAndNegatives(arr) {
//   let positiveSum = 0;
//   let negativeSum = 0;

//   for (let num of arr) {
//     if (num > 0) positiveSum += num;
//     else negativeSum += num;
//   }

//   return { positiveSum, negativeSum };
// }

// console.log(sumPositivesAndNegatives([1, -2, 3, -4, 5]));



