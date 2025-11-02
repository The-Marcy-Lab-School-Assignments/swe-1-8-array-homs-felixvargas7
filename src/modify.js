const filterVipUsers = (users, vipUserIdsSet) => {
  const checkForVip = (user) => {
    return vipUserIdsSet.has(user.id);
  }
  const realVips = users.filter(checkForVip);
  return realVips;
};

const multiplicativeAverage = (nums) => {
  const totalAverage = nums.reduce((accumulator, currentVal) => {
    return accumulator * currentVal;
  }, 1)
  return totalAverage / nums.length;
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
