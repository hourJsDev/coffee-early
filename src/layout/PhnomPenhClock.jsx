import { useEffect, useState } from 'react';

export default function PhnomPenhClock({ prefix = '', fallback = '06:30:00' }) {
  const [time, setTime] = useState('');

  useEffect(() => {
    let formatter;
    try {
      formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Phnom_Penh',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } catch {
      return;
    }

    const update = () => setTime(formatter.format(new Date()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return <span>{time ? prefix + time : fallback}</span>;
}
