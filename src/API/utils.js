// utils.js

// Tour chỉ mở đặt chỗ khi có ít nhất một ngày lịch trình có nội dung.
export const hasTourItinerary = (tour) => {
  const schedules = tour?.schedules;
  if (!Array.isArray(schedules) || schedules.length === 0) return false;

  return schedules.some((item) => {
    if (!item) return false;
    if (typeof item === 'string') return item.trim().length > 0;
    const activity = item.activity || item.title || item.description || '';
    return String(activity).trim().length > 0;
  });
};

const vietnamDay = (date) =>
  new Date(date).toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });

// Giá do máy chủ tính cho từng lịch khởi hành. Ngày không có lịch thì hiển thị giá thường.
export const getPriceForDate = (date, tour) => {
  const slot = date
    && (tour?.availabilities || []).find((item) => item.date && vietnamDay(item.date) === vietnamDay(date));
  if (slot?.adultPrice) {
    return { adultPrice: slot.adultPrice, childPrice: slot.childPrice, isSpecial: slot.isSpecialPrice };
  }
  const adultPrice = tour?.price || 0;
  const childPrice = tour?.childPrice || Math.round((adultPrice * (tour?.childPercent ?? 75)) / 100);
  return { adultPrice, childPrice, isSpecial: false };
};
