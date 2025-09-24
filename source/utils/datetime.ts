const monthNames = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const weekDayName = ['Mon', 'Tue', 'Web', 'Thur', 'Fri', 'Sat', 'Sun'];

const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
const unixTime = Date.now();

const getShortWeekDayWeek = (day: string) => {
  switch (day) {
    case 'Monday':
      return 'Mon';
    case 'Tuesday':
      return 'Tue';
    case 'Wednesday':
      return 'Wed';
    case 'Thursday':
      return 'Thur';
    case 'Friday':
      return 'Fri';
    case 'Saturday':
      return 'Sat';
    case 'Sunday':
      return 'Sun';
  }
};

const getMonthName = (month: number) => {
  return monthNames[month];
};
export const getMonthIndex = (month: string) => {
  return monthNames.indexOf(month);
};

const matchMonthAndDate = ({
  date,
  fullDate,
}: {
  date: string;
  fullDate: string;
}) => {
  const d1Month = monthNames.indexOf(date.split(' ')[0]);
  const d1Day = date.split(' ')[1];
  const d2Month = new Date(fullDate).getMonth();
  const d2Day = new Date(fullDate).getDate();

  return d1Month + '-' + d1Day === d2Month + '-' + d2Day;
};
const returnMonthAndDate = (date: string) => {
  const d1Month = monthNames.indexOf(date.split(' ')[0]);
  const d1Day = date.split(' ')[1];

  return {month: d1Month, day: Number(d1Day)};
};

// Dec 31 2023
const convertDateTimeToMonthDDYYYY = (date: Date): string => {
  const day = date.getDate();
  const month = date.toLocaleString('default', {month: 'short'});
  const year = date.getFullYear();
  return `${month} ${day} ${year}`;
};

// 12/31/2023
const convertDateTimeToMMSlashDDSlashYYYY = (date: Date): string => {
  const day = date.toLocaleString('default', {day: '2-digit'});
  const month = date.toLocaleString('default', {month: '2-digit'});
  const year = date.getFullYear();
  return `${month}/${day}/${year}`;
};

// 12-31-2023
const convertDateTimeToMMDashDDDashYYYY = (date: Date): string => {
  const day = date.toLocaleString('default', {day: '2-digit'});
  const month = date.toLocaleString('default', {month: '2-digit'});
  const year = date.getFullYear();
  return `${month}-${day}-${year}`;
};

// Dec 31 2023 4:30 PM
const convertDateTimeToMonthDDYYYYHHMM = (date: Date): string => {
  const day = date.getDate();
  const month = date.toLocaleString('default', {month: 'short'});
  const year = date.getFullYear();
  const time = date.toLocaleTimeString('default', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${month} ${day} ${year} ${time}`;
};

// 4:30 PM
const convertDateTimeToHHMM = (date: Date): string => {
  const time = date.toLocaleTimeString('default', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${time}`;
};

const convertDateStringAndTimeStringToDate = (
  dateString: string,
  timeString: string,
): Date => {
  const [month, day, year] = dateString.split('-').map(Number);
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date(year, month - 1, day, hours, minutes);
  return date;
};

// Current Timestamp in Unix String
const getCurrentTimestamp = () => {
  return Date.now().toString();
};

// Format Unix String Time to Dec 31 2023 4:30 PM
const convertUnixTimestampToMonthDDYYYYHHMM = (unixtime: string) => {
  var date = new Date(Number(unixtime));
  const day = date.getDate();
  const month = date.toLocaleString('default', {month: 'short'});
  const year = date.getFullYear();
  const time = date.toLocaleTimeString('default', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${month} ${day} ${year} ${time}`;
};

const convertUnixTimestampToWeekMonthDDYYYYHHMM = (unixtime: string) => {
  var date = new Date(Number(unixtime));
  const day = date.getDate();
  const week = weekDayName[date.getDay()];
  const month = date.toLocaleString('default', {month: 'short'});
  const year = date.getFullYear();
  const time = date.toLocaleTimeString('default', {
    hour: '2-digit',
    minute: '2-digit',
  });
  return `${week} ${month} ${day} ${year} ${time}`;
};

function convertStringMMDashDDDashYYYYToMonthDDYYYY(dateStr: string) {
  const splittedDate = dateStr.split('-');
  const date = new Date(
    `${splittedDate[2]}-${splittedDate[0]}-${splittedDate[1]}`,
  );
  const month = monthNames[date.getMonth()];
  const day = date.getDate();
  const year = date.getFullYear();
  return `${month} ${day} ${year}`;
}

function convertString24HHMMTo12HHMMA(timeStr: string) {
  const time = new Date(`2022-01-01T${timeStr}:00`);
  const hour = time.getHours() % 12 || 12;
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const meridiem = time.getHours() >= 12 ? 'PM' : 'AM';
  return `${hour}:${minutes} ${meridiem}`;
}

const convertStringMMDDYYYYtoDateFormat = (dateString: string) => {
  // Split the input string into month, day, and year
  var parts = dateString.split('/');
  // Note that JavaScript counts months from 0 to 11
  var dateObject = new Date(+parts[2], +parts[0] - 1, +parts[1]);
  return dateObject;
};

const dateFormatter = (date: Date, options: {}[], separator: string) => {
  function format(m: object) {
    let f = new Intl.DateTimeFormat('en', m);
    return f.format(date);
  }
  return options.map(format).join(separator);
};

const formattedDate = (date: Date, separator: string = '-') => {
  return dateFormatter(
    date,
    [{month: '2-digit'}, {day: '2-digit'}, {year: 'numeric'}],
    separator,
  );
};

const formattedTime = (dateTime: Date, hour12?: boolean) => {
  return new Date(dateTime).toLocaleTimeString('en-US', {
    hour12: hour12,
    hour: 'numeric',
    minute: 'numeric',
  });
};

function jsDateToEpoch(date: Date) {
  return String((date.getTime() - date.getMilliseconds()) / 1000);
}

const formattedDateTime = (date: Date, hour12?: boolean) => {
  return formattedDate(date) + ' ' + formattedTime(date, hour12);
};

const convertDateTimeToDate = (date?: Date | null) => {
  date = date || new Date();
  const day = date.toLocaleString('default', {day: '2-digit'});
  const month = date.toLocaleString('default', {month: '2-digit'});
  const year = date.toLocaleString('default', {year: 'numeric'});
  return `${year}-${month}-${day}`;
};

const formatJSONdateTimeToReadableDate = (dateTime: string) => {
  return convertDateTimeToMonthDDYYYYHHMM(
    convertDateStringAndTimeStringToDate(
      JSON.parse(dateTime).date,
      JSON.parse(dateTime).time,
    ),
  );
};

const formatTime = (time: string) => {
  const hrNumber = Number(time.substring(0, 2));

  const hour =
    hrNumber === 0
      ? '12'
      : hrNumber < 12
      ? time.substring(0, 2)
      : String(hrNumber - 12).padStart(2, '0');
  const ampm = hrNumber <= 12 ? ' am' : ' pm';
  const newTime = hour + ':' + time.split(':')[1];
  return newTime + ampm;
};
function daysInMonth(month: string, year: string) {
  return new Date(Number(year), Number(month), 0).getDate();
}

export const monthToIndex: Record<string, number> = {
  January: 0,
  February: 1,
  March: 2,
  April: 3,
  May: 4,
  June: 5,
  July: 6,
  August: 7,
  September: 8,
  October: 9,
  November: 10,
  December: 11,
};

export {
  timeZone,
  unixTime,
  daysInMonth,
  returnMonthAndDate,
  matchMonthAndDate,
  getMonthName,
  formatTime,
  convertDateTimeToMonthDDYYYY,
  convertDateTimeToMMSlashDDSlashYYYY,
  convertDateTimeToMonthDDYYYYHHMM,
  convertDateTimeToHHMM,
  dateFormatter,
  convertStringMMDDYYYYtoDateFormat,
  formattedDate,
  formattedTime,
  jsDateToEpoch,
  formattedDateTime,
  convertDateTimeToDate,
  getCurrentTimestamp,
  convertUnixTimestampToMonthDDYYYYHHMM,
  convertStringMMDashDDDashYYYYToMonthDDYYYY,
  convertString24HHMMTo12HHMMA,
  convertUnixTimestampToWeekMonthDDYYYYHHMM,
  convertDateTimeToMMDashDDDashYYYY,
  convertDateStringAndTimeStringToDate,
  getShortWeekDayWeek,
  formatJSONdateTimeToReadableDate,
};
