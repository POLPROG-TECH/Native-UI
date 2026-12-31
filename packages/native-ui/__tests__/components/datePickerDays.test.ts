import { formatValue, parseValue } from '../../src/components/datePicker/datePickerUtils';

const LEAP_YEAR = 2028;
const COMMON_YEAR = 2027;
const HOURS_PER_DAY = 24;

function pad(part: number): string {
  return String(part).padStart(2, '0');
}

function daysOf(year: number): string[] {
  const days: string[] = [];

  for (let day = new Date(Date.UTC(year, 0, 1)); day.getUTCFullYear() === year;) {
    days.push(`${year}-${pad(day.getUTCMonth() + 1)}-${pad(day.getUTCDate())}`);
    day.setUTCDate(day.getUTCDate() + 1);
  }

  return days;
}

/* `npm run test:timezones` runs this file in zones that change clocks on different days. */
describe('date values across a year', () => {
  describe.each([LEAP_YEAR, COMMON_YEAR])('GIVEN every day of %i', (year) => {
    describe('WHEN the value goes into the picker and back unchanged', () => {
      it('THEN no day shifts, leap day and clock changes included', () => {
        const days = daysOf(year);

        const roundTrip = days.map((day) => formatValue(parseValue(day, 'date'), 'date'));

        expect(roundTrip).toEqual(days);
        expect(days.includes(`${year}-02-29`)).toBe(year === LEAP_YEAR);
      });
    });

    describe('WHEN the value carries a time in the middle of the day', () => {
      it('THEN the day and the time both survive', () => {
        const values = daysOf(year).map((day) => `${day}T12:30`);

        const roundTrip = values.map((value) =>
          formatValue(parseValue(value, 'datetime'), 'datetime'),
        );

        expect(roundTrip).toEqual(values);
      });
    });
  });

  describe('GIVEN today is a day on which clocks move forward', () => {
    /* Warsaw, New York and Santiago. */
    describe.each(['2027-03-28', '2027-03-14', '2027-09-05'])('WHEN it is %s', (today) => {
      it('THEN a time field still shows each hour the user chose', () => {
        jest.useFakeTimers({ now: new Date(`${today}T12:00:00`) });
        const times = Array.from({ length: HOURS_PER_DAY }, (_, hour) => `${pad(hour)}:30`);

        const roundTrip = times.map((time) => formatValue(parseValue(time, 'time'), 'time'));
        jest.useRealTimers();

        expect(roundTrip).toEqual(times);
      });
    });
  });
});
