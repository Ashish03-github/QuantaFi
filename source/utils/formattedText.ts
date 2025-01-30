import {Address} from '../redux/reducers/user/index.types';

export const formatAddress = (address: Address) => {
  const addressWoZip = [
    address.addressLine1,
    address.addressLine2,
    address.city,
    address.state,
  ]
    .filter(Boolean)
    .join(', ');

  const addressWZip = [addressWoZip, address.zip].filter(Boolean).join(' - ');
  return addressWZip;

  // if (address.addressLine2) {
  //   return (
  //     (address.addressLine1 ?? address.addressLine1) +
  //     ', #' +
  //     address.addressLine2 +
  //     ', ' +
  //     address.city +
  //     ', ' +
  //     address.state +
  //     ', ' +
  //     address.country +
  //     ' - ' +
  //     address.zip
  //   );
  // }
  // return (
  //   address.addressLine1 +
  //   ', ' +
  //   address.city +
  //   ', ' +
  //   address.state +
  //   ', ' +
  //   address.country +
  //   ' - ' +
  //   address.zip
  // );
};
export const formatName = (name: {
  firstName: string;
  middleName: string;
  lastName: string;
}) => {
  const fullName = [name.firstName, name.middleName, name.lastName]
    .filter(Boolean)
    .join(' ');

  return fullName;
};

export const toHHMMSS = (secs: string) => {
  const sec_num = parseInt(secs, 10);
  const hours = Math.floor(sec_num / 3600);
  const minutes = Math.floor(sec_num / 60) % 60;
  const seconds = sec_num % 60;

  return [hours, minutes, seconds]
    .map(v => (v < 10 ? '0' + v : v))
    .filter((v, i) => v !== '00' || i > 0)
    .join(':');
};

export const formatNumber = (num: number) => {
  // const formatter = Intl.NumberFormat('en', {notation: 'compact'});
  // return formatter.format(num);

  if (num < 1e3) return num;
  if (num >= 1e3 && num < 1e6) return +(num / 1e3).toFixed(2) + 'K';
  if (num >= 1e6 && num < 1e9) return +(num / 1e6).toFixed(2) + 'M';
  if (num >= 1e9 && num < 1e12) return +(num / 1e9).toFixed(2) + 'B';
  if (num >= 1e12) return +(num / 1e12).toFixed(2) + 'T';
};
export function removeDups(names: string[]) {
  let unique_array = [];
  for (let i = 0; i < names.length; i++) {
    if (unique_array.indexOf(names[i]) == -1) {
      unique_array.push(names[i]);
    }
  }
  return unique_array;
}
