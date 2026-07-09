function printMax(arr, n, k) {
  let i, j, max;

  for (i = 0; i <= n - k; i++) {
    max = arr[i];

    for (j = 1; j < k; j++) {
      if (arr[i + j] > max) {
        max = arr[i + j];
      }
    }

    console.log('The MAX is: ', max);
  }
}

function twoSum(nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const currentSum = nums[left] + nums[right];

    if (target === currentSum) {
      return [left, right];
    } else if (currentSum < target) {
      left++;
    } else {
      right--;
    }
  }
  return [];
}

function binarySearch(arr, target) {
  let low = 0;
  let high = arr.length - 1;

  while (low <= high) {
    let mid = Math.floor((low + high) / 2);

    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  return -1;
}

function reverseString(str) {
  let ans = '';

  for (let i = str.length - 1; i >= 0; i--) {
    ans += str[i];
  }

  return ans;
}

function palindrome(str) {
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    if (str[left] !== str[right]) {
      return false;
    }
    left++;
    right--;
  }

  return true;
}

function palindromx(str) {
  const z = str.split('').reverse().join('');
  return z === str;
}

function findNum(arr) {
  let ans = [];

  for (let i = 0; i < arr.length; i++) {
    // if (!arr[i].contains(arr[i])) {
    //   ans.add(arr[i]);
    // }

    if (arr.includes(i) && !ans.includes(arr[i])) {
      ans.push(arr[i]);
    }
  }

  return ans;
}

function findNum2(arr) {
  let stack = [];
  let pop;
  let ans = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr.length) {
      stack.push(arr[i]);
    }
    // for (let j = 0; j < arr.length; j++) {

    //   if () {

    //   }

    // }

    pop = stack.pop();

    if (!ans.includes(pop)) {
      ans.push(pop);
    }
  }

  return ans;
}

function isValid(str) {
  const stack = [];
  const map = {
    ')': '(',
    ']': '[',
    '}': '{',
  };

  for (let ch of str) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else {
      if (stack.pop() !== map[ch]) {
        return false;
      }
    }
  }

  return stack.length === 0;
}

function isAangram(s, t) {
  if (s.length !== t.length) {
    return false;
  }

  //   for (let i = 0; i < s.length; i++) {
  //     for (let j = t.length - 1; j >= 0; j--) {
  //       // const element = array[j];
  //       if (s[i] !== t[j]) {
  //         return false;
  //       }
  //       return true;
  //     }
  //   }

  //   return true;

  const sortedS = s.split('').sort().join('');
  const sortedT = t.split('').sort().join('');

  return sortedS === sortedT;
}

function secondLargest(arr) {
  let first = -Infinity;
  let second = -Infinity;

  for (let num of arr) {
    if (num > first) {
      second = first;
      first = num;
    } else if (num > second && num !== first) {
      second = num;
    }
  }

  return second;
}

function missingNumber(nums) {
  let n = nums.length + 1;
  let sum = (n * (n + 1)) / 2;

  for (let i = 0; i < nums.length; i++) {
    sum -= nums[i];
  }

  return sum;
}

function fibonacci(n) {
  if (n === 0 || n === 1) {
    return n;
  }

  return fibonacci(n - 1) + fibonacci(n - 2);
}

function maxProfit(prices) {
  if (prices.length === 0) return 0;

  let min = prices[0];
  let profit = 0;

  for (let i = 1; i < prices.length; i++) {
    min = Math.min(min, prices[i]);
    profit = Math.max(profit, prices[i] - min);
  }

  return profit;
}

function main() {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  console.log(maxProfit(arr));

  //   let k = 3;
  //   printMax(arr, arr.length, k);

  //   console.log(twoSum(arr, 9));
  //   const arr = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
  //   const target = 23;

  //   console.log(binarySearch(arr, target));

  //   const str = 'Hello this is dwaipayan';
  //   console.log(palindrome(str));

  //   const arr = [2, 2, 2, 2, 4, 4, 6, 9];

  //   console.log(findNum2(arr));

  //   console.log(isAangram('client', 'silent'));

  //   const str = '({[]})';
  //   console.log(isValid(str));

  //   console.log(fibonacci(10));
  //   console.log(missingNumber([1, 3, 4, 5]));
}

main();
