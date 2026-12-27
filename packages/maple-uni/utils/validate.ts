export function isPhone(val: string): boolean {
  return /^1[3-9]\d{9}$/.test(val.trim());
}

export function isEmail(val: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim());
}

export function isUrl(val: string): boolean {
  return /^https?:\/\/[^\s/$.?#].[^\s]*$/i.test(val.trim());
}

/** 18 位中国大陆身份证号校验（含出生日期与 ISO 7064:1983.MOD 11-2 校验码） */
export function isIdCard(val: string): boolean {
  const id = val.trim().toUpperCase();
  if (!/^\d{17}[\dX]$/.test(id)) return false;

  const year = Number(id.slice(6, 10));
  const month = Number(id.slice(10, 12));
  const day = Number(id.slice(12, 14));
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() + 1 !== month || date.getDate() !== day) {
    return false;
  }

  const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2];
  const checkChars = ['1', '0', 'X', '9', '8', '7', '6', '5', '4', '3', '2'];
  let sum = 0;
  for (let i = 0; i < 17; i += 1) {
    sum += Number(id[i]) * weights[i];
  }
  return checkChars[sum % 11] === id[17];
}

/** 覆盖 7 位普通燃油车牌与 8 位新能源车牌 */
export function isPlateNumber(val: string): boolean {
  const plate = val.trim().toUpperCase();
  const fuelReg =
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4}[A-HJ-NP-Z0-9挂学警港澳]$/;
  const evReg =
    /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-HJ-NP-Z](?:[DF][A-HJ-NP-Z0-9]\d{4}|\d{5}[DF])$/;
  return fuelReg.test(plate) || evReg.test(plate);
}
