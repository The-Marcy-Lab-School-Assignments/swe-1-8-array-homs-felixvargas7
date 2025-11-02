// find
const getUserById = (arrObj, id) => {
  return arrObj.find((user) => { return user.id === id })
};

// findIndex
const getIndexOfApple = (arrFoodObj) => {
  return arrFoodObj.findIndex((fruit) => { return fruit.name === "apple" })
};

// reduce
const getSquaredTotal = (arrNumbs) => {
  const totalNumbs = arrNumbs.reduce((accumulator, currentVal) => {
    return accumulator + (currentVal * currentVal);
  }, 0);
  return totalNumbs
};

// every
const hasOnlyEvenNumbers = (arrNumbs) => {
  if (arrNumbs.length === 0) return false;
  return arrNumbs.every((num) => num % 2 === 0);
};

// some
const anyGreaterThan10 = (arrayNumbs) => {
  // Given that the question asks to return 'true' if ANY numbers > 10,
  // this means only 1 number needs to be > 10, if none are > 10, 
  // return false. Because of this, .some() would be best method
  if (arrayNumbs.length === 0) return false;
  return arrayNumbs.some((number) => number > 10);
};

// Use your judgement to decide which array method to use!
const roundAll = (array) => {
  // So this question wants use to return a NEW ARRAY, with EVERY NUMBER
  // (or same amount of elements) returned rounded to the nearest number
  return array.map((number) => Math.round(number));
};


const onlyStrings = (arrayValues) => {
  // This question asks us to return a NEW ARRAY, with only STRINGS being kept 
  // as data types. This means they would have pass a condition to be returned (filter)
  const isAString = (arrayValue) => {
    return typeof arrayValue == "string";
  }
  const arrayString = arrayValues.filter(isAString);
  return arrayString;
};

const stringsToLength = (arrayOfNumbs) => {
  // This question wants us to return a NEW ARRAY, where EACH string is replaced by
  // its length. This means map() could be used 
  return arrayOfNumbs.map((numbs) => numbs.length);
};

const totalGreaterThanGiven = (arrayNums, nums) => {
  // This question wants us to return true or false, and wants us to check a 
  // given number against an array of numbers, checking if the sum of the array of 
  // numbers is greater than the given number. I feel like I must use two methods
  // reduce(), AND every()? 
  const compareTotalNum = arrayNums.reduce((accumulator, currentVal) => {
    return accumulator + currentVal;
  }, 0)
  return compareTotalNum > nums;
};

const numberOfLongWords = (arrayOfWords) => {
  // Questions asks use to return the num of words, with each word length and 
  // seeing if num of words is longer than 4 characters, if none, return 0
  return arrayOfWords.filter((words) => words.length > 4).length;
};

const numberOfCharacters = (string) => {
  // frequency object? but i cant loop
  const arrayString = string.split('');
  const stringCount = arrayString.reduce((accumulator, el) => {
    if (accumulator[el]) {
      accumulator[el]++
    } else {
      accumulator[el] = 1
    }
    return accumulator;
  }, {});
  return stringCount;
};

const removeJerkFromCompany = (peopleObjs) => {
  peopleObjs.slice().forEach((person) => {
    if (person.personality === "jerk") {
      const index = peopleObjs.indexOf(person);
      if (index !== -1) {
        peopleObjs.splice(index, 1)
      }
    }
  });
};

const chosenCoordinates = (array, number) => {
  // find() since we are checking for FIRST pair in array adding up to given number
  const findPerfectSum = array.find((nums) => nums[0] + nums[1] === number);
  return findPerfectSum;
};

// Sorting Functions
const sortWords = (names) => {
  const sorted = [...names].sort();
  return sorted;
};

const sortNumbers = (numbers) => {
  const sortedNums = [...numbers].sort((a, b) => a - b);
  return sortedNums;
};

const sortNumbersBetter = (numbers, boolean) => {
  const sorted = [...numbers].sort((a, b) => b - a);
  if (boolean) {
    return sorted;
  } else {
    const sorted2 = [...numbers].sort((a, b) => a - b);
    return sorted2;
  }
};

const sortUsersByOrder = (users) => {
  const sortOrder = [...users].sort((a, b) => a.order - b.order);
  return sortOrder;
};

const sortUsersByName = (users) => {
  const sortedUsers = [...users].sort((a, b) => {
    const nameA = a.name.toLowerCase();
    const nameB = b.name.toLowerCase();
    if (nameA === nameB) {
      return a.name > b.name ? 1 : -1
    }
    return nameA > nameB ? 1 : -1
  });
  return sortedUsers;
};

module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
