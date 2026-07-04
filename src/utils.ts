export const sendZaloNotification = (orderId: string, status: string, total: number) => {
  // In a real application, this would call a backend API that integrates with Zalo ZNS.
  // For this prototype, we simulate the notification.
  const znsPhone = '0983221911';
  console.log(`[Zalo ZNS - ${znsPhone}] Gửi thông báo đơn hàng ${orderId}: Trạng thái ${status}. Tổng tiền: ${new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(total)}`);
};
